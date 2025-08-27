const ADMIN_CREDENTIALS = {
  username: "sarim",
  password: "12580Sarim",
  email: "admin@fomo8.com",
  employee_name: "سارم الإداري",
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
}

export function validateAdminLogin(username: string, password: string): AdminUser | null {
  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    return {
      id: "admin-1",
      username: ADMIN_CREDENTIALS.username,
      email: ADMIN_CREDENTIALS.email,
      employee_name: ADMIN_CREDENTIALS.employee_name,
      permissions: {
        shipments: true,
        users: true,
        settings: true,
      },
    }
  }
  return null
}

export function getStoredAdminUser(): AdminUser | null {
  if (typeof window === "undefined") return null

  const stored = localStorage.getItem("admin_session")
  if (!stored) return null

  try {
    return JSON.parse(stored)
  } catch {
    return null
  }
}

export function storeAdminUser(user: AdminUser): void {
  if (typeof window === "undefined") return
  localStorage.setItem("admin_session", JSON.stringify(user))
}

export function clearAdminSession(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem("admin_session")
}
