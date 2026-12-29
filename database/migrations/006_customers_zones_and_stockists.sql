CREATE TABLE IF NOT EXISTS distribution_zones (
  zone_number SMALLINT PRIMARY KEY CHECK (zone_number BETWEEN 1 AND 6),
  name VARCHAR(50) NOT NULL UNIQUE,
  regency VARCHAR(100) NOT NULL DEFAULT 'Kabupaten Pandeglang, Banten',
  districts JSONB NOT NULL DEFAULT '[]'::jsonb,
  lat NUMERIC(10, 6) NOT NULL,
  lng NUMERIC(10, 6) NOT NULL,
  google_maps_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS customer_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  customer_type VARCHAR(25) NOT NULL DEFAULT 'rumah_tangga',
  zone_number SMALLINT REFERENCES distribution_zones(zone_number),
  default_address_id UUID REFERENCES addresses(id) ON DELETE SET NULL,
  deposit_mode VARCHAR(25) NOT NULL DEFAULT 'pinjam_galon',
  borrowed_empty_gallons INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stockists (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  stockist_code VARCHAR(32) NOT NULL UNIQUE,
  stockist_name VARCHAR(120) NOT NULL,
  owner_name VARCHAR(120) NOT NULL,
  phone_number VARCHAR(25) NOT NULL,
  zone_number SMALLINT NOT NULL REFERENCES distribution_zones(zone_number),
  depot_id UUID REFERENCES depots(id) ON DELETE SET NULL,
  district VARCHAR(100),
  address_text TEXT NOT NULL,
  landmark TEXT,
  lat NUMERIC(10, 6) NOT NULL,
  lng NUMERIC(10, 6) NOT NULL,
  status VARCHAR(25) NOT NULL DEFAULT 'pending_verification',
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stockist_stocks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  stockist_id UUID NOT NULL REFERENCES stockists(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  variant_sku VARCHAR(50),
  stock_quantity INTEGER NOT NULL DEFAULT 0,
  empty_gallons_on_hand INTEGER NOT NULL DEFAULT 0,
  reorder_level INTEGER NOT NULL DEFAULT 5,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (stockist_id, product_id)
);

CREATE TABLE IF NOT EXISTS stockist_stock_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  stockist_id UUID NOT NULL REFERENCES stockists(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  mutation_type VARCHAR(25) NOT NULL,
  qty_delta INTEGER NOT NULL,
  empty_gallon_delta INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
