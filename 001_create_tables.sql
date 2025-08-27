-- Create shipping companies table
CREATE TABLE IF NOT EXISTS public.shipping_companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL,
  logo_url TEXT,
  website TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create shipments table
CREATE TABLE IF NOT EXISTS public.shipments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking_number TEXT UNIQUE NOT NULL,
  shipping_company_id UUID REFERENCES public.shipping_companies(id),
  owner_name TEXT NOT NULL,
  export_country TEXT NOT NULL,
  import_country TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('waiting_shipment', 'processing', 'in_transit', 'waiting_delivery', 'delivered', 'delayed', 'cancelled')),
  delay_reason TEXT,
  cancellation_reason TEXT,
  current_location TEXT,
  shipment_date DATE,
  departure_date DATE,
  arrival_date DATE,
  expected_delivery_date DATE,
  actual_delivery_date DATE,
  contact_whatsapp TEXT,
  contact_email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create shipment details table for cars/electronics
CREATE TABLE IF NOT EXISTS public.shipment_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id UUID REFERENCES public.shipments(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('car', 'electronics', 'other')),
  brand TEXT,
  model TEXT,
  year INTEGER,
  color TEXT,
  specifications JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create admin users table
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  employee_name TEXT NOT NULL,
  permissions JSONB DEFAULT '{"shipments": true, "users": false, "settings": false}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create system settings table
CREATE TABLE IF NOT EXISTS public.system_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT UNIQUE NOT NULL,
  setting_value JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.shipping_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipment_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for shipping_companies (public read, admin write)
CREATE POLICY "Allow public read access to shipping companies" ON public.shipping_companies FOR SELECT USING (true);
CREATE POLICY "Allow admin write access to shipping companies" ON public.shipping_companies FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid())
);

-- RLS Policies for shipments (public read by tracking number, admin full access)
CREATE POLICY "Allow public read access to shipments" ON public.shipments FOR SELECT USING (true);
CREATE POLICY "Allow admin full access to shipments" ON public.shipments FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid())
);

-- RLS Policies for shipment_details (public read, admin write)
CREATE POLICY "Allow public read access to shipment details" ON public.shipment_details FOR SELECT USING (true);
CREATE POLICY "Allow admin write access to shipment details" ON public.shipment_details FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid())
);

-- RLS Policies for admin_users (admin only)
CREATE POLICY "Allow admin access to admin users" ON public.admin_users FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid())
);

-- RLS Policies for system_settings (admin only)
CREATE POLICY "Allow admin access to system settings" ON public.system_settings FOR ALL USING (
  EXISTS (SELECT 1 FROM public.admin_users WHERE id = auth.uid())
);
