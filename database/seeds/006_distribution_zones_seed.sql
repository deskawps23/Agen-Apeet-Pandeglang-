INSERT INTO distribution_zones (zone_number, name, regency, districts, lat, lng, google_maps_url, is_active)
VALUES
  (1, 'Zona 1', 'Kabupaten Pandeglang, Banten', '["Koroncong","Cadasari","Kaduhejo","Karangtanjung","Majasari","Pandeglang"]'::jsonb, -6.308700, 106.106900, 'https://www.google.com/maps/search/?api=1&query=-6.308700,106.106900', TRUE),
  (2, 'Zona 2', 'Kabupaten Pandeglang, Banten', '["Banjar","Cimanuk","Cipeucang","Mandalawangi","Mekarjaya"]'::jsonb, -6.364200, 106.063100, 'https://www.google.com/maps/search/?api=1&query=-6.364200,106.063100', TRUE),
  (3, 'Zona 3', 'Kabupaten Pandeglang, Banten', '["Angsana","Bojong","Picung","Sindangresmi","Munjul","Cikeusik"]'::jsonb, -6.663100, 105.847500, 'https://www.google.com/maps/search/?api=1&query=-6.663100,105.847500', TRUE),
  (4, 'Zona 4', 'Kabupaten Pandeglang, Banten', '["Panimbang","Sobang","Cigeulis","Cimanggu","Cibaliung","Cibitung","Sumur"]'::jsonb, -6.687500, 105.595600, 'https://www.google.com/maps/search/?api=1&query=-6.687500,105.595600', TRUE),
  (5, 'Zona 5', 'Kabupaten Pandeglang, Banten', '["Carita","Labuan","Pagelaran","Patia","Sukaresmi"]'::jsonb, -6.378900, 105.833600, 'https://www.google.com/maps/search/?api=1&query=-6.378900,105.833600', TRUE),
  (6, 'Zona 6', 'Kabupaten Pandeglang, Banten', '["Cikedal","Cisata","Jiput","Menes","Pulosari","Saketi"]'::jsonb, -6.382200, 105.925000, 'https://www.google.com/maps/search/?api=1&query=-6.382200,105.925000', TRUE)
ON CONFLICT (zone_number) DO UPDATE SET name=EXCLUDED.name, regency=EXCLUDED.regency, districts=EXCLUDED.districts, lat=EXCLUDED.lat, lng=EXCLUDED.lng, google_maps_url=EXCLUDED.google_maps_url, is_active=EXCLUDED.is_active, updated_at=NOW();
