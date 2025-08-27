// Local storage management for fomo8 tracking system
export interface ShippingCompany {
  id: string
  name: string
  code: string
  logo?: string
  website?: string
  created_at: string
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
}

export interface SystemSettings {
  site_title: string
  site_logo?: string
  primary_color: string
  secondary_color: string
  contact_email: string
  contact_whatsapp: string
  footer_links: Array<{
    id: string
    title: string
    url: string
    order: number
  }>
}

// Storage keys
const STORAGE_KEYS = {
  SHIPMENTS: "fomo8_shipments",
  COMPANIES: "fomo8_companies",
  USERS: "fomo8_users",
  SETTINGS: "fomo8_settings",
}

// Initialize default data
const initializeDefaultData = () => {
  // Default shipping companies
  const defaultCompanies: ShippingCompany[] = [
    { id: "1", name: "DHL", code: "DHL", created_at: new Date().toISOString() },
    { id: "2", name: "FedEx", code: "FEDEX", created_at: new Date().toISOString() },
    { id: "3", name: "UPS", code: "UPS", created_at: new Date().toISOString() },
    { id: "4", name: "Aramex", code: "ARAMEX", created_at: new Date().toISOString() },
    { id: "5", name: "البريد السعودي", code: "SAUDI_POST", created_at: new Date().toISOString() },
    { id: "6", name: "EMS", code: "EMS", created_at: new Date().toISOString() },
  ]

  // Default system settings
  const defaultSettings: SystemSettings = {
    site_title: "fomo8 - تتبع الشحنات",
    primary_color: "#f97316",
    secondary_color: "#3b82f6",
    contact_email: "8foo.moo@gmail.com",
    contact_whatsapp: "967713006222",
    footer_links: [
      { id: "1", title: "حول", url: "/about", order: 1 },
      { id: "2", title: "معلومات عنا", url: "/info", order: 2 },
      { id: "3", title: "خصوصية", url: "/privacy", order: 3 },
      { id: "4", title: "شروط", url: "/terms", order: 4 },
      { id: "5", title: "التطبيقات", url: "/apps", order: 5 },
      { id: "6", title: "مساعدة", url: "/help", order: 6 },
      { id: "7", title: "أسئلة شائعة", url: "/faq", order: 7 },
      { id: "8", title: "اتصل بنا", url: "/contact", order: 8 },
      { id: "9", title: "انضم إلينا", url: "/join", order: 9 },
    ],
  }

  // Initialize if not exists
  if (!localStorage.getItem(STORAGE_KEYS.COMPANIES)) {
    localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(defaultCompanies))
  }

  if (!localStorage.getItem(STORAGE_KEYS.SHIPMENTS)) {
    localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify([]))
  }

  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]))
  }

  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaultSettings))
  }
}

// Shipment operations
export const shipmentStorage = {
  getAll: (): Shipment[] => {
    initializeDefaultData()
    const shipments = JSON.parse(localStorage.getItem(STORAGE_KEYS.SHIPMENTS) || "[]")
    const companies = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPANIES) || "[]")

    // Attach company info to shipments
    return shipments.map((shipment: Shipment) => ({
      ...shipment,
      shipping_company: companies.find((c: ShippingCompany) => c.id === shipment.shipping_company_id),
    }))
  },

  getByTrackingNumber: (trackingNumber: string): Shipment | null => {
    const shipments = shipmentStorage.getAll()
    return shipments.find((s) => s.tracking_number === trackingNumber) || null
  },

  add: (shipment: Omit<Shipment, "id" | "created_at" | "updated_at">): Shipment => {
    const shipments = JSON.parse(localStorage.getItem(STORAGE_KEYS.SHIPMENTS) || "[]")
    const newShipment: Shipment = {
      ...shipment,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    shipments.push(newShipment)
    localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(shipments))
    return newShipment
  },

  update: (id: string, updates: Partial<Shipment>): Shipment | null => {
    const shipments = JSON.parse(localStorage.getItem(STORAGE_KEYS.SHIPMENTS) || "[]")
    const index = shipments.findIndex((s: Shipment) => s.id === id)

    if (index === -1) return null

    shipments[index] = {
      ...shipments[index],
      ...updates,
      updated_at: new Date().toISOString(),
    }

    localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(shipments))
    return shipments[index]
  },

  delete: (id: string): boolean => {
    const shipments = JSON.parse(localStorage.getItem(STORAGE_KEYS.SHIPMENTS) || "[]")
    const filteredShipments = shipments.filter((s: Shipment) => s.id !== id)

    if (filteredShipments.length === shipments.length) return false

    localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(filteredShipments))
    return true
  },
}

// Company operations
export const companyStorage = {
  getAll: (): ShippingCompany[] => {
    initializeDefaultData()
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPANIES) || "[]")
  },

  add: (company: Omit<ShippingCompany, "id" | "created_at">): ShippingCompany => {
    const companies = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPANIES) || "[]")
    const newCompany: ShippingCompany = {
      ...company,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
    }

    companies.push(newCompany)
    localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies))
    return newCompany
  },

  update: (id: string, updates: Partial<ShippingCompany>): ShippingCompany | null => {
    const companies = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPANIES) || "[]")
    const index = companies.findIndex((c: ShippingCompany) => c.id === id)

    if (index === -1) return null

    companies[index] = { ...companies[index], ...updates }
    localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies))
    return companies[index]
  },

  delete: (id: string): boolean => {
    const companies = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPANIES) || "[]")
    const filteredCompanies = companies.filter((c: ShippingCompany) => c.id !== id)

    if (filteredCompanies.length === companies.length) return false

    localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(filteredCompanies))
    return true
  },
}

// Settings operations
export const settingsStorage = {
  get: (): SystemSettings => {
    initializeDefaultData()
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || "{}")
  },

  update: (updates: Partial<SystemSettings>): SystemSettings => {
    const currentSettings = settingsStorage.get()
    const newSettings = { ...currentSettings, ...updates }
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings))
    return newSettings
  },
}

// Generate tracking number
export const generateTrackingNumber = (): string => {
  const prefix = "FM8"
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.random().toString(36).substring(2, 5).toUpperCase()
  return `${prefix}${timestamp}${random}`
}

export const getShipments = (): Shipment[] => {
  return shipmentStorage.getAll()
}

export const getShippingCompanies = (): ShippingCompany[] => {
  return companyStorage.getAll()
}

export const addShipment = (shipment: Omit<Shipment, "id" | "created_at" | "updated_at">): Shipment => {
  return shipmentStorage.add(shipment)
}

export const updateShipment = (id: string, updates: Partial<Shipment>): Shipment | null => {
  return shipmentStorage.update(id, updates)
}

export const deleteShipment = (id: string): boolean => {
  return shipmentStorage.delete(id)
}

export const addShippingCompany = (company: Omit<ShippingCompany, "id" | "created_at">): ShippingCompany => {
  return companyStorage.add(company)
}

export const updateShippingCompany = (id: string, updates: Partial<ShippingCompany>): ShippingCompany | null => {
  return companyStorage.update(id, updates)
}

export const deleteShippingCompany = (id: string): boolean => {
  return companyStorage.delete(id)
}
