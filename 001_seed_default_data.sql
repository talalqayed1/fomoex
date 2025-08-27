-- Adding seed data for shipping companies and system settings
INSERT INTO shipping_companies (name, code, is_active) VALUES
('DHL', 'DHL', true),
('FedEx', 'FEDEX', true),
('UPS', 'UPS', true),
('Aramex', 'ARAMEX', true),
('البريد السعودي', 'SAUDI_POST', true),
('EMS', 'EMS', true),
('TNT', 'TNT', true),
('SMSA Express', 'SMSA', true),
('البريد المصري', 'EGYPT_POST', true),
('البريد الأردني', 'JORDAN_POST', true)
ON CONFLICT (code) DO NOTHING;

-- Insert default system settings
INSERT INTO system_settings (setting_key, setting_value) VALUES
('site_title', '"fomo8 - تتبع الشحنات"'),
('primary_color', '"#f97316"'),
('secondary_color', '"#3b82f6"'),
('contact_email', '"8foo.moo@gmail.com"'),
('contact_whatsapp', '"967713006222"'),
('footer_links', '[
  {"id": "1", "title": "حول", "url": "/about", "order": 1},
  {"id": "2", "title": "معلومات عنا", "url": "/about-us", "order": 2},
  {"id": "3", "title": "خصوصية", "url": "/privacy", "order": 3},
  {"id": "4", "title": "شروط", "url": "/terms", "order": 4},
  {"id": "5", "title": "التطبيقات", "url": "/apps", "order": 5},
  {"id": "6", "title": "مساعدة", "url": "/help", "order": 6},
  {"id": "7", "title": "أسئلة شائعة", "url": "/faq", "order": 7},
  {"id": "8", "title": "اتصل بنا", "url": "/contact", "order": 8},
  {"id": "9", "title": "انضم إلينا", "url": "/join", "order": 9}
]')
ON CONFLICT (setting_key) DO NOTHING;

-- Insert default admin user (sarim)
INSERT INTO admin_users (username, employee_name, email, permissions) VALUES
('sarim', 'Sarim Admin', 'admin@fomo8.com', '{"shipments": true, "users": true, "settings": true}')
ON CONFLICT (username) DO NOTHING;
