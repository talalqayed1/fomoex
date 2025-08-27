import { createClient } from "@/lib/supabase/client"

export interface ShippingCompany {
  id: string
  name: string
  code: string
  logo_url?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Shipment {
  id: string
  tracking_number: string
  shipping_company_id: string
  owner_name: string
  export_country: string
  import_country: string
  status: string
  delay_reason?: string
  cancellation_reason?: string
  current_location?: string
  shipment_date?: string
  departure_date?: string
  arrival_date?: string
  expected_delivery_date?: string
  actual_delivery_date?: string
  contact_whatsapp?: string
  contact_email?: string
  created_at: string
  updated_at: string
  shipping_company?: ShippingCompany
  shipment_details?: ShipmentDetail[]
}

export interface ShipmentDetail {
  id: string
  shipment_id: string
  item_type: string
  brand?: string
  model?: string
  year?: number
  color?: string
  specifications?: any
}

export interface AdminUser {
  id: string
  username: string
  email: string
  employee_name: string
  permissions: {
    shipments: boolean
    users: boolean
    settings: boolean
  }
  created_at: string
  updated_at: string
}

export interface SystemSettings {
  id: string
  setting_key: string
  setting_value: any
  updated_at: string
}

// Client-side database operations
export const shipmentOperations = {
  async getAll(): Promise<Shipment[]> {
    const supabase = createClient()
    const { data: shipments, error } = await supabase
      .from("shipments")
      .select(`
        *,
        shipping_company:shipping_companies(*),
        shipment_details(*)
      `)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching shipments:", error)
      return []
    }

    return shipments || []
  },

  async getByTrackingNumber(trackingNumber: string): Promise<Shipment | null> {
    const supabase = createClient()
    const { data: shipment, error } = await supabase
      .from("shipments")
      .select(`
        *,
        shipping_company:shipping_companies(*),
        shipment_details(*)
      `)
      .eq("tracking_number", trackingNumber)
      .single()

    if (error) {
      console.error("Error fetching shipment:", error)
      return null
    }

    return shipment
  },

  async add(shipment: Omit<Shipment, "id" | "created_at" | "updated_at">): Promise<Shipment | null> {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("shipments")
      .insert([shipment])
      .select(`
        *,
        shipping_company:shipping_companies(*),
        shipment_details(*)
      `)
      .single()

    if (error) {
      console.error("Error adding shipment:", error)
      return null
    }

    return data
  },

  async update(id: string, updates: Partial<Shipment>): Promise<Shipment | null> {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("shipments")
      .update(updates)
      .eq("id", id)
      .select(`
        *,
        shipping_company:shipping_companies(*),
        shipment_details(*)
      `)
      .single()

    if (error) {
      console.error("Error updating shipment:", error)
      return null
    }

    return data
  },

  async delete(id: string): Promise<boolean> {
    const supabase = createClient()
    const { error } = await supabase.from("shipments").delete().eq("id", id)

    if (error) {
      console.error("Error deleting shipment:", error)
      return false
    }

    return true
  },
}

export const companyOperations = {
  async getAll(): Promise<ShippingCompany[]> {
    const supabase = createClient()
    const { data: companies, error } = await supabase
      .from("shipping_companies")
      .select("*")
      .eq("is_active", true)
      .order("name")

    if (error) {
      console.error("Error fetching companies:", error)
      return []
    }

    return companies || []
  },

  async add(company: Omit<ShippingCompany, "id" | "created_at" | "updated_at">): Promise<ShippingCompany | null> {
    const supabase = createClient()
    const { data, error } = await supabase.from("shipping_companies").insert([company]).select().single()

    if (error) {
      console.error("Error adding company:", error)
      return null
    }

    return data
  },

  async update(id: string, updates: Partial<ShippingCompany>): Promise<ShippingCompany | null> {
    const supabase = createClient()
    const { data, error } = await supabase.from("shipping_companies").update(updates).eq("id", id).select().single()

    if (error) {
      console.error("Error updating company:", error)
      return null
    }

    return data
  },

  async delete(id: string): Promise<boolean> {
    const supabase = createClient()
    const { error } = await supabase.from("shipping_companies").update({ is_active: false }).eq("id", id)

    if (error) {
      console.error("Error deleting company:", error)
      return false
    }

    return true
  },
}

export const settingsOperations = {
  async get(key: string): Promise<any> {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("system_settings")
      .select("setting_value")
      .eq("setting_key", key)
      .single()

    if (error) {
      console.error("Error fetching setting:", error)
      return null
    }

    return data?.setting_value
  },

  async getAll(): Promise<Record<string, any>> {
    const supabase = createClient()
    const { data: settings, error } = await supabase.from("system_settings").select("*")

    if (error) {
      console.error("Error fetching settings:", error)
      return {}
    }

    const settingsMap: Record<string, any> = {}
    settings?.forEach((setting) => {
      settingsMap[setting.setting_key] = setting.setting_value
    })

    return settingsMap
  },

  async update(key: string, value: any): Promise<boolean> {
    const supabase = createClient()
    const { error } = await supabase.from("system_settings").upsert({
      setting_key: key,
      setting_value: value,
    })

    if (error) {
      console.error("Error updating setting:", error)
      return false
    }

    return true
  },
}

// Generate tracking number
export const generateTrackingNumber = (): string => {
  const prefix = "FM8"
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.random().toString(36).substring(2, 5).toUpperCase()
  return `${prefix}${timestamp}${random}`
}

// Convenience functions for backward compatibility
export const getShipments = (): Promise<Shipment[]> => {
  return shipmentOperations.getAll()
}

export const getShippingCompanies = (): Promise<ShippingCompany[]> => {
  return companyOperations.getAll()
}

export const addShipment = (shipment: Omit<Shipment, "id" | "created_at" | "updated_at">): Promise<Shipment | null> => {
  return shipmentOperations.add(shipment)
}

export const updateShipment = (id: string, updates: Partial<Shipment>): Promise<Shipment | null> => {
  return shipmentOperations.update(id, updates)
}

export const deleteShipment = (id: string): Promise<boolean> => {
  return shipmentOperations.delete(id)
}

export const addShippingCompany = (
  company: Omit<ShippingCompany, "id" | "created_at" | "updated_at">,
): Promise<ShippingCompany | null> => {
  return companyOperations.add(company)
}

export const updateShippingCompany = (
  id: string,
  updates: Partial<ShippingCompany>,
): Promise<ShippingCompany | null> => {
  return companyOperations.update(id, updates)
}

export const deleteShippingCompany = (id: string): Promise<boolean> => {
  return companyOperations.delete(id)
}
