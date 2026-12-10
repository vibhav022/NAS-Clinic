-- Initial D1 schema for NAS Clinic

CREATE TABLE IF NOT EXISTS admins (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'clinic_admin',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  booking_reference TEXT NOT NULL UNIQUE,
  service TEXT NOT NULL,
  mode TEXT NOT NULL,
  patient_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  preferred_date TEXT NOT NULL,
  preferred_time TEXT NOT NULL,
  reminder_opt_in INTEGER NOT NULL DEFAULT 0,
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(preferred_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL DEFAULT 'general',
  message TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'website',
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);

CREATE TABLE IF NOT EXISTS gallery (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  label TEXT NOT NULL DEFAULT 'Clinic',
  image_url TEXT NOT NULL,
  filename TEXT NOT NULL DEFAULT '',
  imagekit_file_id TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS services_and_info (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL DEFAULT '',
  entry_type TEXT NOT NULL DEFAULT 'service',
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_details TEXT NOT NULL DEFAULT '',
  destination TEXT NOT NULL,
  image_url TEXT NOT NULL DEFAULT '',
  image_filename TEXT NOT NULL DEFAULT '',
  imagekit_file_id TEXT NOT NULL DEFAULT '',
  image_alt TEXT NOT NULL DEFAULT '',
  price_type TEXT NOT NULL DEFAULT 'none',
  price_amount INTEGER,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_services_dest_status ON services_and_info(destination, status, sort_order);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  collection TEXT NOT NULL,
  badge TEXT NOT NULL DEFAULT '',
  size_label TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  full_description TEXT NOT NULL DEFAULT '',
  usage_text TEXT NOT NULL DEFAULT '',
  key_focus_json TEXT NOT NULL DEFAULT '[]',
  price_amount INTEGER,
  image_url TEXT NOT NULL DEFAULT '',
  image_filename TEXT NOT NULL DEFAULT '',
  imagekit_file_id TEXT NOT NULL DEFAULT '',
  image_alt TEXT NOT NULL DEFAULT '',
  secondary_image_url TEXT NOT NULL DEFAULT '',
  secondary_image_alt TEXT NOT NULL DEFAULT '',
  featured_on_home INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_status ON products(status, sort_order);

CREATE TABLE IF NOT EXISTS clinic_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  mode TEXT NOT NULL DEFAULT 'follow_hours',
  hours_confirmed INTEGER NOT NULL DEFAULT 0,
  closure_message TEXT NOT NULL DEFAULT '',
  override_expires_at TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS catalog_seed_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  services_v1 INTEGER NOT NULL DEFAULT 0,
  products_v1 INTEGER NOT NULL DEFAULT 0
);

