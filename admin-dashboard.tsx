"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { clearAdminSession, type AdminUser } from "@/lib/auth"
import { getShipments, getShippingCompanies } from "@/lib/storage"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Package, Users, Settings, Truck, LogOut, BarChart3, FileText } from "lucide-react"
import { ShipmentManagement } from "./shipment-management"
import { UserManagement } from "./user-management"
import { SystemSettings } from "./system-settings"
import { CompanyManagement } from "./company-management"
import ContentManagement from "./content-management"

interface AdminDashboardProps {
  user: AdminUser
}

interface DashboardStats {
  totalShipments: number
  inTransitShipments: number
  deliveredShipments: number
  totalCompanies: number
}

export function AdminDashboard({ user }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [stats, setStats] = useState<DashboardStats>({
    totalShipments: 0,
    inTransitShipments: 0,
    deliveredShipments: 0,
    totalCompanies: 0,
  })
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [shipments, companies] = await Promise.all([getShipments(), getShippingCompanies()])

        const inTransit = shipments.filter((s) => s.status === "في الطريق" || s.status === "قيد المعاملة").length

        const delivered = shipments.filter((s) => s.status === "تم التسليم").length

        setStats({
          totalShipments: shipments.length,
          inTransitShipments: inTransit,
          deliveredShipments: delivered,
          totalCompanies: companies.length,
        })
      } catch (error) {
        console.error("Error fetching dashboard stats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const handleLogout = async () => {
    clearAdminSession()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Package className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-primary">fomo8</h1>
                <p className="text-sm text-muted-foreground">لوحة التحكم الإدارية</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-medium">{user.employee_name}</p>
                <p className="text-sm text-muted-foreground">@{user.username}</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 ml-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:grid-cols-7">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              نظرة عامة
            </TabsTrigger>
            {user.permissions.shipments && (
              <TabsTrigger value="shipments" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                الشحنات
              </TabsTrigger>
            )}
            {user.permissions.shipments && (
              <TabsTrigger value="companies" className="flex items-center gap-2">
                <Truck className="h-4 w-4" />
                شركات الشحن
              </TabsTrigger>
            )}
            {user.permissions.users && (
              <TabsTrigger value="users" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                المستخدمين
              </TabsTrigger>
            )}
            {user.permissions.settings && (
              <TabsTrigger value="content" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                إدارة المحتوى
              </TabsTrigger>
            )}
            {user.permissions.settings && (
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                الإعدادات
              </TabsTrigger>
            )}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">إجمالي الشحنات</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{loading ? "..." : stats.totalShipments}</div>
                  <p className="text-xs text-muted-foreground">
                    {stats.totalShipments === 0 ? "لا توجد شحنات حتى الآن" : "شحنة مسجلة"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">في الطريق</CardTitle>
                  <Truck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{loading ? "..." : stats.inTransitShipments}</div>
                  <p className="text-xs text-muted-foreground">شحنات قيد التوصيل</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">تم التسليم</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{loading ? "..." : stats.deliveredShipments}</div>
                  <p className="text-xs text-muted-foreground">شحنات مكتملة</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>شركات الشحن</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{loading ? "..." : stats.totalCompanies}</div>
                  <p className="text-xs text-muted-foreground">شركة مدعومة</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>مرحباً بك في لوحة التحكم</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  مرحباً {user.employee_name}، يمكنك الآن إدارة الشحنات وشركات الشحن من خلال الأقسام المختلفة في لوحة
                  التحكم.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {user.permissions.shipments && (
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center gap-2 bg-transparent"
                      onClick={() => setActiveTab("shipments")}
                    >
                      <Package className="h-8 w-8" />
                      <span>إدارة الشحنات</span>
                    </Button>
                  )}
                  {user.permissions.shipments && (
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center gap-2 bg-transparent"
                      onClick={() => setActiveTab("companies")}
                    >
                      <Truck className="h-8 w-8" />
                      <span>شركات الشحن</span>
                    </Button>
                  )}
                  {user.permissions.users && (
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center gap-2 bg-transparent"
                      onClick={() => setActiveTab("users")}
                    >
                      <Users className="h-8 w-8" />
                      <span>إدارة المستخدمين</span>
                    </Button>
                  )}
                  {user.permissions.settings && (
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center gap-2 bg-transparent"
                      onClick={() => setActiveTab("content")}
                    >
                      <FileText className="h-8 w-8" />
                      <span>إدارة المحتوى</span>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Shipments Tab */}
          {user.permissions.shipments && (
            <TabsContent value="shipments">
              <ShipmentManagement />
            </TabsContent>
          )}

          {/* Users Tab */}
          {user.permissions.users && (
            <TabsContent value="users">
              <UserManagement />
            </TabsContent>
          )}

          {/* Company Tab */}
          {user.permissions.shipments && (
            <TabsContent value="companies">
              <CompanyManagement />
            </TabsContent>
          )}

          {/* Content Management Tab */}
          {user.permissions.settings && (
            <TabsContent value="content">
              <ContentManagement />
            </TabsContent>
          )}

          {/* Settings Tab */}
          {user.permissions.settings && (
            <TabsContent value="settings">
              <SystemSettings />
            </TabsContent>
          )}
        </Tabs>
      </main>
    </div>
  )
}
