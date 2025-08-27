-- Create shipping_companies table
CREATE TABLE IF NOT EXISTS public.shipping_companies (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    logo_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.shipping_companies ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access on shipping_companies" ON public.shipping_companies
    FOR SELECT USING (true);

-- Create policy to allow authenticated users to manage companies
CREATE POLICY "Allow authenticated users to manage shipping_companies" ON public.shipping_companies
    FOR ALL USING (auth.role() = 'authenticated');

-- Insert popular shipping companies
INSERT INTO public.shipping_companies (name, code, logo_url) VALUES
('DHL Express', 'DHL', '/placeholder.svg?height=60&width=60'),
('FedEx', 'FEDEX', '/placeholder.svg?height=60&width=60'),
('UPS', 'UPS', '/placeholder.svg?height=60&width=60'),
('Aramex', 'ARAMEX', '/placeholder.svg?height=60&width=60'),
('TNT Express', 'TNT', '/placeholder.svg?height=60&width=60'),
('EMS', 'EMS', '/placeholder.svg?height=60&width=60'),
('SMSA Express', 'SMSA', '/placeholder.svg?height=60&width=60'),
('Saudi Post', 'SAUDIPOST', '/placeholder.svg?height=60&width=60'),
('Zajil Express', 'ZAJIL', '/placeholder.svg?height=60&width=60'),
('Naqel Express', 'NAQEL', '/placeholder.svg?height=60&width=60'),
('Yemen Post', 'YEMENPOST', '/placeholder.svg?height=60&width=60'),
('J&T Express', 'JNT', '/placeholder.svg?height=60&width=60&T+Express+logo=')
ON CONFLICT (code) DO NOTHING;
