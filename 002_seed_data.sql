-- Insert default shipping companies (similar to 4tracking.net)
INSERT INTO public.shipping_companies (name, code, logo_url) VALUES
('DHL Express', 'DHL', '/logos/dhl.png'),
('FedEx', 'FEDEX', '/logos/fedex.png'),
('UPS', 'UPS', '/logos/ups.png'),
('Aramex', 'ARAMEX', '/logos/aramex.png'),
('TNT Express', 'TNT', '/logos/tnt.png'),
('SMSA Express', 'SMSA', '/logos/smsa.png'),
('Saudi Post', 'SAUDIPOST', '/logos/saudipost.png'),
('Emirates Post', 'EMIRATESPOST', '/logos/emiratespost.png'),
('Qatar Post', 'QATARPOST', '/logos/qatarpost.png'),
('Kuwait Post', 'KUWAITPOST', '/logos/kuwaitpost.png'),
('Bahrain Post', 'BAHRAINPOST', '/logos/bahrainpost.png'),
('Oman Post', 'OMANPOST', '/logos/omanpost.png'),
('Jordan Post', 'JORDANPOST', '/logos/jordanpost.png'),
('Lebanon Post', 'LEBANONPOST', '/logos/lebanonpost.png'),
('Egypt Post', 'EGYPTPOST', '/logos/egyptpost.png'),
('Morocco Post', 'MOROCCOPOST', '/logos/moroccopost.png'),
('Tunisia Post', 'TUNISIAPOST', '/logos/tunisiapost.png'),
('Algeria Post', 'ALGERIAPOST', '/logos/algeriapost.png'),
('Iraq Post', 'IRAQPOST', '/logos/iraqpost.png'),
('Yemen Post', 'YEMENPOST', '/logos/yemenpost.png')
ON CONFLICT (code) DO NOTHING;

-- Insert default admin user
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_user_meta_data)
VALUES (
  gen_random_uuid(),
  'admin@fomo8.com',
  crypt('12580Sarim', gen_salt('bf')),
  NOW(),
  NOW(),
  NOW(),
  '{"username": "sarim"}'::jsonb
) ON CONFLICT (email) DO NOTHING;

-- Insert admin user profile
INSERT INTO public.admin_users (id, username, email, employee_name, permissions)
SELECT 
  id,
  'sarim',
  'admin@fomo8.com',
  'Sarim Admin',
  '{"shipments": true, "users": true, "settings": true}'::jsonb
FROM auth.users 
WHERE email = 'admin@fomo8.com'
ON CONFLICT (username) DO NOTHING;

-- Insert default system settings
INSERT INTO public.system_settings (setting_key, setting_value) VALUES
('site_title', '"fomo8 - تتبع الشحنات"'),
('site_logo', '"/logos/fomo8-logo.png"'),
('primary_color', '"#FF6B35"'),
('secondary_color', '"#004E89"'),
('contact_email', '"8foo.moo@gmail.com"'),
('contact_whatsapp', '"+967713006222"'),
('whatsapp_message', '"تواصل مع مسؤول الشحنة في اليمن"')
ON CONFLICT (setting_key) DO UPDATE SET 
  setting_value = EXCLUDED.setting_value,
  updated_at = NOW();
