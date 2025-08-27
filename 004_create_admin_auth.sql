-- Create the admin user with proper authentication
-- First, we need to insert into auth.users (this is handled by Supabase Auth)
-- Then create the admin_users record

-- Insert admin user into auth.users if not exists
DO $$
DECLARE
    admin_user_id UUID;
BEGIN
    -- Check if admin user already exists
    SELECT id INTO admin_user_id FROM auth.users WHERE email = 'admin@fomo8.com';
    
    -- If user doesn't exist, we need to create it through the application
    -- This script will create the admin_users record once the auth user exists
    IF admin_user_id IS NOT NULL THEN
        -- Insert admin user profile
        INSERT INTO public.admin_users (id, username, email, employee_name, permissions)
        VALUES (
            admin_user_id,
            'sarim',
            'admin@fomo8.com',
            'Sarim Admin',
            '{"shipments": true, "users": true, "settings": true}'::jsonb
        )
        ON CONFLICT (username) DO UPDATE SET
            email = EXCLUDED.email,
            employee_name = EXCLUDED.employee_name,
            permissions = EXCLUDED.permissions,
            updated_at = NOW();
    END IF;
END $$;
