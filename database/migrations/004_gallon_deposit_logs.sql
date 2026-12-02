CREATE TABLE IF NOT EXISTS gallon_deposit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    depot_id UUID NOT NULL REFERENCES depots(id) ON DELETE CASCADE,
    order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
    mutation_type VARCHAR(25) NOT NULL CHECK (
        mutation_type IN ('topup', 'order_usage', 'order_refund', 'admin_adjustment')
    ),
    coupon_delta INTEGER NOT NULL,
    balance_before INTEGER NOT NULL CHECK (balance_before >= 0),
    balance_after INTEGER NOT NULL CHECK (balance_after >= 0),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_gallon_deposit_logs_user_depot_created
    ON gallon_deposit_logs (user_id, depot_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_gallon_deposit_logs_order_id
    ON gallon_deposit_logs (order_id);

CREATE OR REPLACE FUNCTION fn_deduct_coupon_on_order_item_inserted()
RETURNS TRIGGER AS $$
DECLARE
    ord_record RECORD;
    prod_category VARCHAR(30);
    before_balance INTEGER;
    after_balance INTEGER;
BEGIN
    SELECT id, user_id, depot_id, order_number, payment_method, payment_status
    INTO ord_record
    FROM orders
    WHERE id = NEW.order_id;

    SELECT category INTO prod_category
    FROM products
    WHERE id = NEW.product_id;

    IF ord_record.payment_method = 'gallon_deposit' AND prod_category = 'refill' THEN
        SELECT gallon_balance INTO before_balance
        FROM gallon_deposits
        WHERE user_id = ord_record.user_id AND depot_id = ord_record.depot_id
        FOR UPDATE;

        IF before_balance IS NULL OR before_balance < NEW.quantity THEN
            RAISE EXCEPTION 'Saldo kupon galon tidak mencukupi (tersedia: %, diminta: %)',
                COALESCE(before_balance, 0), NEW.quantity;
        END IF;

        after_balance := before_balance - NEW.quantity;

        UPDATE gallon_deposits
        SET gallon_balance = after_balance, updated_at = NOW()
        WHERE user_id = ord_record.user_id AND depot_id = ord_record.depot_id;

        INSERT INTO gallon_deposit_logs (
            user_id, depot_id, order_id, mutation_type,
            coupon_delta, balance_before, balance_after, notes
        ) VALUES (
            ord_record.user_id, ord_record.depot_id, ord_record.id, 'order_usage',
            -NEW.quantity, before_balance, after_balance,
            'Pemakaian ' || NEW.quantity || ' kupon untuk pesanan ' || ord_record.order_number
        );

        IF ord_record.payment_status <> 'paid' THEN
            UPDATE orders SET payment_status = 'paid' WHERE id = ord_record.id;
        END IF;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_order_items_deduct_coupon ON order_items;
CREATE TRIGGER trg_order_items_deduct_coupon
AFTER INSERT ON order_items
FOR EACH ROW
EXECUTE FUNCTION fn_deduct_coupon_on_order_item_inserted();

CREATE OR REPLACE FUNCTION fn_refund_balance_on_order_cancelled()
RETURNS TRIGGER AS $$
DECLARE
    refund_gallons INTEGER;
    before_balance INTEGER;
    after_balance INTEGER;
BEGIN
    IF NEW.status = 'cancelled' AND (OLD.status IS DISTINCT FROM 'cancelled') THEN
        IF OLD.payment_method = 'wallet' AND OLD.payment_status = 'paid' THEN
            UPDATE users
            SET wallet_balance = wallet_balance + OLD.total_amount, updated_at = NOW()
            WHERE id = OLD.user_id;
            NEW.payment_status := 'refunded';
        ELSIF OLD.payment_method = 'gallon_deposit' AND OLD.payment_status = 'paid' THEN
            SELECT COALESCE(SUM(oi.quantity), 0) INTO refund_gallons
            FROM order_items oi
            JOIN products p ON oi.product_id = p.id
            WHERE oi.order_id = OLD.id AND p.category = 'refill';

            IF refund_gallons > 0 THEN
                SELECT COALESCE(gallon_balance, 0) INTO before_balance
                FROM gallon_deposits
                WHERE user_id = OLD.user_id AND depot_id = OLD.depot_id
                FOR UPDATE;

                after_balance := before_balance + refund_gallons;

                UPDATE gallon_deposits
                SET gallon_balance = after_balance, updated_at = NOW()
                WHERE user_id = OLD.user_id AND depot_id = OLD.depot_id;

                INSERT INTO gallon_deposit_logs (
                    user_id, depot_id, order_id, mutation_type,
                    coupon_delta, balance_before, balance_after, notes
                ) VALUES (
                    OLD.user_id, OLD.depot_id, OLD.id, 'order_refund',
                    refund_gallons, before_balance, after_balance,
                    'Pengembalian ' || refund_gallons || ' kupon karena pesanan ' || OLD.order_number || ' dibatalkan'
                );
            END IF;
            NEW.payment_status := 'refunded';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_orders_refund_balance ON orders;
CREATE TRIGGER trg_orders_refund_balance
BEFORE UPDATE OF status ON orders
FOR EACH ROW
EXECUTE FUNCTION fn_refund_balance_on_order_cancelled();

CREATE OR REPLACE FUNCTION fn_log_deposit_topup_or_adjustment()
RETURNS TRIGGER AS $$
DECLARE
    delta INTEGER;
    before_bal INTEGER;
BEGIN
    IF TG_OP = 'INSERT' THEN
        IF NEW.gallon_balance > 0 THEN
            INSERT INTO gallon_deposit_logs (
                user_id, depot_id, order_id, mutation_type,
                coupon_delta, balance_before, balance_after, notes
            ) VALUES (
                NEW.user_id, NEW.depot_id, NULL, 'topup',
                NEW.gallon_balance, 0, NEW.gallon_balance, 'Pembelian paket kupon galon awal'
            );
        END IF;
        RETURN NEW;
    ELSIF TG_OP = 'UPDATE' THEN
        IF NEW.gallon_balance > OLD.gallon_balance THEN
            IF NOT EXISTS (
                SELECT 1 FROM gallon_deposit_logs
                WHERE user_id = NEW.user_id AND depot_id = NEW.depot_id
                  AND balance_after = NEW.gallon_balance
                  AND created_at >= NOW() - INTERVAL '2 seconds'
            ) THEN
                before_bal := OLD.gallon_balance;
                delta := NEW.gallon_balance - OLD.gallon_balance;
                INSERT INTO gallon_deposit_logs (
                    user_id, depot_id, order_id, mutation_type,
                    coupon_delta, balance_before, balance_after, notes
                ) VALUES (
                    NEW.user_id, NEW.depot_id, NULL, 'topup',
                    delta, before_bal, NEW.gallon_balance,
                    'Top-up / penambahan ' || delta || ' kupon galon'
                );
            END IF;
        END IF;
        RETURN NEW;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_gallon_deposits_log ON gallon_deposits;
CREATE TRIGGER trg_gallon_deposits_log
AFTER INSERT OR UPDATE OF gallon_balance ON gallon_deposits
FOR EACH ROW
EXECUTE FUNCTION fn_log_deposit_topup_or_adjustment();
