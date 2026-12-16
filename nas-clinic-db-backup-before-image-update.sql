PRAGMA defer_foreign_keys=TRUE;
CREATE TABLE IF NOT EXISTS "d1_migrations"(
		id         INTEGER PRIMARY KEY AUTOINCREMENT,
		name       TEXT UNIQUE,
		applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);
INSERT INTO "d1_migrations" ("id","name","applied_at") VALUES(1,'0001_initial.sql','2026-12-10 10:38:36');
CREATE TABLE admins (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'clinic_admin',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
INSERT INTO "admins" ("id","name","email","password_hash","role","is_active","created_at","updated_at") VALUES('61630269-e98a-457f-945d-63e6d1ce9fd6','Dr Alfia N','nasclinic.cbe@gmail.com','scrypt:27bc57bed462d0c258ab585cf4d7a8f3:d87f52305d91e8b6a56dbb59e4314fa83052841e5cda21db429e1b4f58b5e8fef96833ffe3164659eb7f2049e9058732de401d7e05efcfb16f676413989e313f','super_admin',1,'2026-12-10T12:40:25.094Z','2026-12-10T13:00:32.398Z');
CREATE TABLE appointments (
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
INSERT INTO "appointments" ("id","booking_reference","service","mode","patient_name","phone","email","preferred_date","preferred_time","reminder_opt_in","notes","status","created_at","updated_at") VALUES('7268872c-ffb9-4b8d-b8eb-6c0b4de59730','NAS-20261210-2567','homoeopathy','in-clinic','Katyayinee Shrivastava','9685685208','katyayineeshrivastava@gmail.com','2026-12-13','01:00 PM',1,'','completed','2026-12-10T11:23:02.295Z','2026-12-10T12:41:35.148Z');
INSERT INTO "appointments" ("id","booking_reference","service","mode","patient_name","phone","email","preferred_date","preferred_time","reminder_opt_in","notes","status","created_at","updated_at") VALUES('99e5571b-41de-4bb8-a7f8-480f5abeffaa','NAS-20261210-DA41','homoeopathy','in-clinic','vibhav','9625789542','vibhav@123gmail.com','2026-12-12','08:00 PM',1,'','cancelled','2026-12-10T12:44:04.222Z','2026-12-10T12:44:16.232Z');
INSERT INTO "appointments" ("id","booking_reference","service","mode","patient_name","phone","email","preferred_date","preferred_time","reminder_opt_in","notes","status","created_at","updated_at") VALUES('baed8f21-6cea-4cd8-a6de-29ef1e1012dd','NAS-20261210-3CFE','homoeopathy','in-clinic','Kibriya','9944596786','shaikgolamkibriya@gmail.com','2026-12-11','10:30 AM',1,'','pending','2026-12-10T17:06:18.086Z','2026-12-10T17:06:18.086Z');
CREATE TABLE enquiries (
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
CREATE TABLE gallery (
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
CREATE TABLE services_and_info (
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
INSERT INTO "services_and_info" ("id","slug","entry_type","title","short_description","full_details","destination","image_url","image_filename","imagekit_file_id","image_alt","price_type","price_amount","sort_order","status","created_at","updated_at") VALUES('seed-skin-chemical-peels','chemical-peels','service','Chemical peels','Controlled clinical exfoliation tailored to your skin type to refine texture, dullness, and superficial marks.','Doctor-assessed clinical exfoliation protocols tailored to your skin sensitivity and pigmentation depth.','skin-aesthetics','/images/skin/chemical-peels-card.jpg','','','Illustration of a brush-applied chemical peel, with skin assessment, peel selection, and aftercare guidance.','starts_from',999,0,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "services_and_info" ("id","slug","entry_type","title","short_description","full_details","destination","image_url","image_filename","imagekit_file_id","image_alt","price_type","price_amount","sort_order","status","created_at","updated_at") VALUES('seed-skin-acne-care','acne-care','service','Acne care','Targeted clinical protocols to calm active breakouts, unclog congested pores, and support clearer skin.','','skin-aesthetics','','','','','none',NULL,1,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "services_and_info" ("id","slug","entry_type","title","short_description","full_details","destination","image_url","image_filename","imagekit_file_id","image_alt","price_type","price_amount","sort_order","status","created_at","updated_at") VALUES('seed-skin-pigmentation-melasma','pigmentation-and-melasma-care','service','Pigmentation and melasma care','Doctor-guided care addressing uneven skin tone, sun-induced dark patches, and stubborn melasma.','','skin-aesthetics','','','','','none',NULL,2,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "services_and_info" ("id","slug","entry_type","title","short_description","full_details","destination","image_url","image_filename","imagekit_file_id","image_alt","price_type","price_amount","sort_order","status","created_at","updated_at") VALUES('seed-skin-rejuvenation','skin-rejuvenation','service','Skin rejuvenation','Restorative aesthetic care designed to refresh tired, uneven skin and improve overall radiance.','','skin-aesthetics','','','','','none',NULL,3,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "services_and_info" ("id","slug","entry_type","title","short_description","full_details","destination","image_url","image_filename","imagekit_file_id","image_alt","price_type","price_amount","sort_order","status","created_at","updated_at") VALUES('seed-skin-hydration','skin-hydration','service','Skin hydration','Barrier-supportive hydration protocols that replenish moisture for soft, supple, comfortable skin.','','skin-aesthetics','','','','','none',NULL,4,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "services_and_info" ("id","slug","entry_type","title","short_description","full_details","destination","image_url","image_filename","imagekit_file_id","image_alt","price_type","price_amount","sort_order","status","created_at","updated_at") VALUES('seed-skin-bb-bridal-glow','bb-bridal-glow-facial','service','BB Bridal Glow Facial','Illuminating pre-event facial designed for smooth, radiant-looking skin ahead of special occasions.','','skin-aesthetics','','','','','fixed',2500,5,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "services_and_info" ("id","slug","entry_type","title","short_description","full_details","destination","image_url","image_filename","imagekit_file_id","image_alt","price_type","price_amount","sort_order","status","created_at","updated_at") VALUES('seed-hair-olt','olt-oxygen-laser-therapy','service','OLT (Oxygen Laser Therapy)','Targeted low-level laser and oxygen therapy designed to stimulate sluggish hair follicles, improve scalp microcirculation, and support stronger hair roots.','','hair-care','/images/hair/olt-therapy.jpg','','','OLT (Oxygen Laser Therapy) helmet device at NAS Clinic','none',NULL,0,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "services_and_info" ("id","slug","entry_type","title","short_description","full_details","destination","image_url","image_filename","imagekit_file_id","image_alt","price_type","price_amount","sort_order","status","created_at","updated_at") VALUES('seed-hair-mesotherapy','hair-mesotherapy','service','Hair Mesotherapy','Micro-targeted delivery of follicle-nourishing nutrients into the scalp to address thinning hair, weak roots, and reduced hair density.','','hair-care','/images/hair/hair-mesotherapy.jpg','','','Hair Mesotherapy scalp nourishment procedure at NAS Clinic','none',NULL,1,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "services_and_info" ("id","slug","entry_type","title","short_description","full_details","destination","image_url","image_filename","imagekit_file_id","image_alt","price_type","price_amount","sort_order","status","created_at","updated_at") VALUES('seed-hair-high-frequency','high-frequency-scalp-comb','service','High Frequency Scalp Comb','Gentle thermal high-frequency stimulation that invigorates the scalp, supports dandruff control, and enhances nutrient absorption.','','hair-care','/images/hair/high-frequency-scalp-comb.jpg','','','High Frequency Scalp Comb therapy at NAS Clinic','none',NULL,2,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
CREATE TABLE products (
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
INSERT INTO "products" ("id","slug","name","category","collection","badge","size_label","description","full_description","usage_text","key_focus_json","price_amount","image_url","image_filename","imagekit_file_id","image_alt","secondary_image_url","secondary_image_alt","featured_on_home","sort_order","status","created_at","updated_at") VALUES('seed-product-rose-lip-balm','rose-lip-balm','Rose Lip Balm','Lip Care','lip-care','SPF 20','SPF 20 · Net Wt. 10 g','Nourishing daily lip care with SPF 20 protection, deep hydration, and lip-brightening botanical care.','Nourishing daily lip care with SPF 20 protection, deep hydration, and lip-brightening botanical care.','Apply evenly onto clean lips during the day for moisture and SPF 20 sun protection.','["SPF 20 daily lip protection","Deep hydration & lip brightening","Suitable for everyday wear"]',NULL,'/images/products/rose-lip-balm.jpg','','','AL Beauty Skincare Rose Lip Balm SPF 20 pink jar and rose box','','',1,0,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "products" ("id","slug","name","category","collection","badge","size_label","description","full_description","usage_text","key_focus_json","price_amount","image_url","image_filename","imagekit_file_id","image_alt","secondary_image_url","secondary_image_alt","featured_on_home","sort_order","status","created_at","updated_at") VALUES('seed-product-honey-lip-balm','honey-lip-balm','Honey Lip Balm','Lip Care','lip-care','Nourishing','Net Wt. 8 g','Rich moisturising lip balm formulated for soft, smooth, and deeply nourished lips every day.','Rich moisturising lip balm formulated for soft, smooth, and deeply nourished lips every day.','Smooth a small amount over dry or chapped lips morning and night, or as needed.','["Nourishing & moisturising care","Softens & smooths dry lips","Gentle everyday lip ritual"]',NULL,'/images/products/honey-lip-balm.webp','','','AL Beauty Skincare Honey Lip Balm yellow jar and honey packaging','','',1,1,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "products" ("id","slug","name","category","collection","badge","size_label","description","full_description","usage_text","key_focus_json","price_amount","image_url","image_filename","imagekit_file_id","image_alt","secondary_image_url","secondary_image_alt","featured_on_home","sort_order","status","created_at","updated_at") VALUES('seed-product-anti-dandruff-shampoo','anti-dandruff-shampoo','Anti-Dandruff Shampoo, 200 ml','Hair & Scalp Care','hair-scalp-care','200 ml','Net Vol. 200 ml','Targeted scalp-cleansing shampoo formulated with tea tree, witch hazel, and rosemary to help reduce flakes and soothe an itchy scalp.','Targeted scalp-cleansing shampoo formulated with tea tree, witch hazel, and rosemary to help reduce flakes and soothe an itchy scalp.','Apply to wet scalp after Pre-Wash Scalp Oil, massage gently into a lather, leave for 2–3 minutes, and rinse thoroughly.','["Tea tree, witch hazel & rosemary","Helps reduce flakes & relieve itchy scalp","Controls dandruff for daily care"]',NULL,'/images/products/anti-dandruff-shampoo.jpg','','','AL Beauty Anti-Dandruff Shampoo 200 ml bottle on dark stone with tea tree, witch hazel, and rosemary','/images/products/anti-dandruff-shampoo-purify.jpg','AL Beauty Anti-Dandruff Shampoo 200 ml PURIFY bottle presentation',1,2,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "products" ("id","slug","name","category","collection","badge","size_label","description","full_description","usage_text","key_focus_json","price_amount","image_url","image_filename","imagekit_file_id","image_alt","secondary_image_url","secondary_image_alt","featured_on_home","sort_order","status","created_at","updated_at") VALUES('seed-product-pre-wash-scalp-oil','pre-wash-scalp-oil','Pre-Wash Anti-Dandruff Scalp Oil, 200 ml','Hair & Scalp Care','hair-scalp-care','200 ml','Net Vol. 200 ml','Lightweight pre-wash scalp oil with comb applicator, enriched with tea tree oil, argan oil, and black seed oil to soothe and nourish the scalp.','Lightweight pre-wash scalp oil with comb applicator, enriched with tea tree oil, argan oil, and black seed oil to soothe and nourish the scalp.','Use the comb applicator to apply directly along scalp partings before washing, massage gently, and follow with Anti-Dandruff Shampoo.','["Tea tree oil, argan oil & black seed oil","Lightweight pre-wash scalp nourishment","Comb applicator for even root distribution"]',NULL,'/images/products/pre-wash-scalp-oil.jpg','','','AL Beauty Pre-Wash Anti-Dandruff Scalp Oil 200 ml amber bottle with comb applicator','','',0,3,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "products" ("id","slug","name","category","collection","badge","size_label","description","full_description","usage_text","key_focus_json","price_amount","image_url","image_filename","imagekit_file_id","image_alt","secondary_image_url","secondary_image_alt","featured_on_home","sort_order","status","created_at","updated_at") VALUES('seed-product-clarifying-botanical-serum','clarifying-botanical-serum','Clarifying Botanical Serum','Acne & Clarity','skincare','Clarifying','','Gentle balancing actives for blemish-prone, oily, and congested skin types without over-drying.','Gentle balancing actives for blemish-prone, oily, and congested skin types without over-drying.','Use 2–3 drops in the evening after gentle cleansing, followed by a non-comedogenic moisturiser.','["Targets congestion and excess sebum","Botanical-first, barrier-respecting profile","Pairs with clinical acne protocols"]',NULL,'/images/products/clarifying-botanical-serum.jpg','','','AL Beauty Clarifying Botanical Serum','','',1,4,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "products" ("id","slug","name","category","collection","badge","size_label","description","full_description","usage_text","key_focus_json","price_amount","image_url","image_filename","imagekit_file_id","image_alt","secondary_image_url","secondary_image_alt","featured_on_home","sort_order","status","created_at","updated_at") VALUES('seed-product-radiance-antioxidant-essence','radiance-antioxidant-essence','Radiance Antioxidant Essence','Daily Protection','skincare','Illuminating','','Daily illuminating shield combating environmental stressors and supporting even-toned skin clarity.','Daily illuminating shield combating environmental stressors and supporting even-toned skin clarity.','Apply every morning after cleansing and before broad-spectrum sunscreen.','["Antioxidant environmental defence","Supports dullness and uneven tone","Lightweight layering under SPF"]',NULL,'/images/products/radiance-antioxidant-essence.webp','','','AL Beauty Skincare Moisturizing Cream — Radiance Antioxidant Essence','','',0,5,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
INSERT INTO "products" ("id","slug","name","category","collection","badge","size_label","description","full_description","usage_text","key_focus_json","price_amount","image_url","image_filename","imagekit_file_id","image_alt","secondary_image_url","secondary_image_alt","featured_on_home","sort_order","status","created_at","updated_at") VALUES('seed-product-restorative-barrier-cream','restorative-barrier-cream','Restorative Barrier Cream','Barrier Care','skincare','Skin Barrier','','Calming ceramide complex and botanical extracts formulated for sensitised and compromised skin barriers.','Calming ceramide complex and botanical extracts formulated for sensitised and compromised skin barriers.','Apply a pea-sized amount morning and evening onto clean, slightly damp skin as recommended during your consultation.','["Supports moisture retention","Calms reactive, post-procedure skin","Suitable for sensitive skin types"]',NULL,'/images/products/restorative-barrier-cream.webp','','','Restorative Barrier Cream','','',0,6,'published','2026-12-10T11:18:33.994Z','2026-12-10T11:18:33.994Z');
CREATE TABLE clinic_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  mode TEXT NOT NULL DEFAULT 'follow_hours',
  hours_confirmed INTEGER NOT NULL DEFAULT 0,
  closure_message TEXT NOT NULL DEFAULT '',
  override_expires_at TEXT,
  updated_at TEXT NOT NULL
);
CREATE TABLE catalog_seed_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  services_v1 INTEGER NOT NULL DEFAULT 0,
  products_v1 INTEGER NOT NULL DEFAULT 0
);
INSERT INTO "catalog_seed_state" ("id","services_v1","products_v1") VALUES(1,1,1);
DELETE FROM sqlite_sequence;
INSERT INTO "sqlite_sequence" ("name","seq") VALUES('d1_migrations',1);
CREATE INDEX idx_appointments_date ON appointments(preferred_date);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_enquiries_status ON enquiries(status);
CREATE INDEX idx_services_dest_status ON services_and_info(destination, status, sort_order);
CREATE INDEX idx_products_status ON products(status, sort_order);
