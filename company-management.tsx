"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Search, Truck } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { getShippingCompanies, addShippingCompany, updateShippingCompany, deleteShippingCompany } from "@/lib/storage"

interface ShippingCompany {
  id: string
  name: string
  name_ar: string
  code: string
  website: string
  logo_url: string
  tracking_url: string
  countries: string[]
  active: boolean
  created_at: string
}

export function CompanyManagement() {
  const [companies, setCompanies] = useState<ShippingCompany[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingCompany, setEditingCompany] = useState<ShippingCompany | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    name_ar: "",
    code: "",
    website: "",
    logo_url: "",
    tracking_url: "",
    countries: "",
    active: true,
  })

  useEffect(() => {
    loadCompanies()
  }, [])

  const loadCompanies = async () => {
    try {
      setLoading(true)
      const data = await getShippingCompanies()
      setCompanies(data)
    } catch (error) {
      console.error("Error loading companies:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredCompanies = companies.filter(
    (company) =>
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.name_ar.includes(searchTerm) ||
      company.code.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const companyData = {
      name: formData.name,
      name_ar: formData.name_ar,
      code: formData.code.toUpperCase(),
      website: formData.website,
      logo_url: formData.logo_url,
      tracking_url: formData.tracking_url,
      countries: formData.countries.split(",").map((c) => c.trim()),
      active: formData.active,
    }

    try {
      if (editingCompany) {
        await updateShippingCompany(editingCompany.id, companyData)
      } else {
        await addShippingCompany(companyData)
      }
      await loadCompanies()
      resetForm()
    } catch (error) {
      console.error("Error saving company:", error)
      alert("حدث خطأ أثناء حفظ الشركة")
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      name_ar: "",
      code: "",
      website: "",
      logo_url: "",
      tracking_url: "",
      countries: "",
      active: true,
    })
    setEditingCompany(null)
    setIsAddDialogOpen(false)
  }

  const handleEdit = (company: ShippingCompany) => {
    setFormData({
      name: company.name,
      name_ar: company.name_ar,
      code: company.code,
      website: company.website,
      logo_url: company.logo_url,
      tracking_url: company.tracking_url,
      countries: company.countries.join(", "),
      active: company.active,
    })
    setEditingCompany(company)
    setIsAddDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذه الشركة؟")) {
      try {
        await deleteShippingCompany(id)
        await loadCompanies()
      } catch (error) {
        console.error("Error deleting company:", error)
        alert("حدث خطأ أثناء حذف الشركة")
      }
    }
  }

  if (loading) {
    return (
      <div className="space-y-6" dir="rtl">
        <Card>
          <CardContent className="flex items-center justify-center py-8">
            <div className="text-center">
              <Truck className="h-12 w-12 text-muted-foreground mx-auto mb-4 animate-pulse" />
              <p className="text-muted-foreground">جاري تحميل شركات الشحن...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6" dir="rtl">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                إدارة شركات الشحن
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">إضافة وإدارة شركات الشحن المدعومة في النظام</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => resetForm()}>
                  <Plus className="h-4 w-4 ml-2" />
                  إضافة شركة جديدة
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl" dir="rtl">
                <DialogHeader>
                  <DialogTitle>{editingCompany ? "تعديل شركة الشحن" : "إضافة شركة شحن جديدة"}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">اسم الشركة (إنجليزي)</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="name_ar">اسم الشركة (عربي)</Label>
                      <Input
                        id="name_ar"
                        value={formData.name_ar}
                        onChange={(e) => setFormData({ ...formData, name_ar: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="code">رمز الشركة</Label>
                      <Input
                        id="code"
                        value={formData.code}
                        onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                        placeholder="DHL, FEDEX, UPS"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="website">الموقع الإلكتروني</Label>
                      <Input
                        id="website"
                        type="url"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="https://www.example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="logo_url">رابط الشعار</Label>
                    <Input
                      id="logo_url"
                      value={formData.logo_url}
                      onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
                      placeholder="/company-logo.png"
                    />
                  </div>

                  <div>
                    <Label htmlFor="tracking_url">رابط التتبع</Label>
                    <Input
                      id="tracking_url"
                      value={formData.tracking_url}
                      onChange={(e) => setFormData({ ...formData, tracking_url: e.target.value })}
                      placeholder="https://tracking.example.com?id={tracking_number}"
                    />
                  </div>

                  <div>
                    <Label htmlFor="countries">الدول المدعومة (مفصولة بفاصلة)</Label>
                    <Textarea
                      id="countries"
                      value={formData.countries}
                      onChange={(e) => setFormData({ ...formData, countries: e.target.value })}
                      placeholder="السعودية, الإمارات, اليمن, مصر"
                      rows={3}
                    />
                  </div>

                  <div className="flex items-center gap-4 pt-4">
                    <Button type="submit">{editingCompany ? "تحديث الشركة" : "إضافة الشركة"}</Button>
                    <Button type="button" variant="outline" onClick={resetForm}>
                      إلغاء
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="البحث في الشركات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
            <div className="text-sm text-muted-foreground">إجمالي الشركات: {companies.length}</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCompanies.map((company) => (
              <Card key={company.id} className="relative">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                        {company.logo_url ? (
                          <img
                            src={company.logo_url || "/placeholder.svg"}
                            alt={company.name}
                            className="w-8 h-8 object-contain"
                          />
                        ) : (
                          <Truck className="h-6 w-6 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold">{company.name_ar}</h3>
                        <p className="text-sm text-muted-foreground">{company.name}</p>
                      </div>
                    </div>
                    <Badge variant={company.active ? "default" : "secondary"}>
                      {company.active ? "نشط" : "غير نشط"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">الرمز: </span>
                      <span className="text-muted-foreground">{company.code}</span>
                    </div>
                    <div>
                      <span className="font-medium">الدول: </span>
                      <span className="text-muted-foreground">
                        {company.countries.slice(0, 2).join(", ")}
                        {company.countries.length > 2 && ` +${company.countries.length - 2}`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-4">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(company)}>
                      <Edit className="h-4 w-4 ml-1" />
                      تعديل
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(company.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4 ml-1" />
                      حذف
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCompanies.length === 0 && (
            <div className="text-center py-8">
              <Truck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">لا توجد شركات شحن مطابقة للبحث</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
