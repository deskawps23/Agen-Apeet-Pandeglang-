ALTER TABLE orders
ADD COLUMN IF NOT EXISTS assigned_at TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_orders_courier_assigned_at
    ON orders (courier_id, assigned_at DESC);
