"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Edit, Trash2, Copy, RefreshCw, Package, Car, Smartphone, Search } from "lucide-react"
import {
  getShipments,
  getShippingCompanies,
  addShipment,
  updateShipment,
  deleteShipment,
  generateTrackingNumber,
  type Shipment,
  type ShippingCompany,
} from "@/lib/storage"

const arabCountries = [
  "السعودية",
  "الإمارات",
  "الكويت",
  "قطر",
  "البحرين",
  "عمان",
  "اليمن",
  "الأردن",
  "لبنان",
  "سوريا",
  "العراق",
  "فلسطين",
  "مصر",
  "ليبيا",
  "تونس",
  "الجزائر",
  "المغرب",
  "موريتانيا",
  "السودان",
  "جيبوتي",
  "الصومال",
  "جزر القمر",
]

const statusOptions = [
  { value: "waiting_shipment", label: "انتظار الشحن", color: "bg-yellow-500" },
  { value: "processing", label: "قيد المعاملة", color: "bg-blue-500" },
  { value: "in_transit", label: "في الطريق", color: "bg-purple-500" },
  { value: "waiting_delivery", label: "انتظار التسليم", color: "bg-orange-500" },
  { value: "delivered", label: "تم التسليم", color: "bg-green-500" },
  { value: "delayed", label: "متأخر", color: "bg-red-500" },
  { value: "cancelled", label: "ألغيت", color: "bg-gray-500" },
]

export function ShipmentManagement() {
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [companies, setCompanies] = useState<ShippingCompany[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingShipment, setEditingShipment] = useState<Shipment | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    tracking_number: "",
    shipping_company_id: "",
    owner_name: "",
    export_country: "",
    import_country: "",
    status: "waiting_shipment",
    delay_reason: "",
    cancellation_reason: "",
    current_location: "",
    shipment_date: "",
    departure_date: "",
    arrival_date: "",
    expected_delivery_date: "",
    actual_delivery_date: "",
    contact_whatsapp: "",
    contact_email: "",
    item_type: "",
    brand: "",
    model: "",
    year: "",
    color: "",
    specifications: "",
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setIsLoading(true)
      const [shipmentsData, companiesData] = await Promise.all([getShipments(), getShippingCompanies()])

      setShipments(shipmentsData)
      setCompanies(companiesData)
    } catch (err) {
      console.error("[v0] Error fetching data:", err)
      setError("حدث خطأ في تحميل البيانات")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGenerateTrackingNumber = () => {
    const trackingNumber = generateTrackingNumber()
    setFormData((prev) => ({ ...prev, tracking_number: trackingNumber }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    try {
      const shipmentData = {
        tracking_number: formData.tracking_number,
        shipping_company_id: formData.shipping_company_id,
        owner_name: formData.owner_name,
        export_country: formData.export_country,
        import_country: formData.import_country,
        status: formData.status,
        delay_reason: formData.delay_reason || undefined,
        cancellation_reason: formData.cancellation_reason || undefined,
        current_location: formData.current_location || undefined,
        shipment_date: formData.shipment_date || undefined,
        departure_date: formData.departure_date || undefined,
        arrival_date: formData.arrival_date || undefined,
        expected_delivery_date: formData.expected_delivery_date || undefined,
        actual_delivery_date: formData.actual_delivery_date || undefined,
        contact_whatsapp: formData.contact_whatsapp || undefined,
        contact_email: formData.contact_email || undefined,
      }

      if (editingShipment) {
        // Update existing shipment
        await updateShipment(editingShipment.id, shipmentData)
        setSuccess("تم تحديث الشحنة بنجاح")
      } else {
        // Create new shipment
        await addShipment(shipmentData)
        setSuccess("تم إضافة الشحنة بنجاح")
      }

      // Reset form and close dialog
      resetForm()
      setIsAddDialogOpen(false)
      setEditingShipment(null)
      await fetchData()
    } catch (err: any) {
      console.error("[v0] Error saving shipment:", err)
      setError(err.message || "حدث خطأ في حفظ البيانات")
    }
  }

  const resetForm = () => {
    setFormData({
      tracking_number: "",
      shipping_company_id: "",
      owner_name: "",
      export_country: "",
      import_country: "",
      status: "waiting_shipment",
      delay_reason: "",
      cancellation_reason: "",
      current_location: "",
      shipment_date: "",
      departure_date: "",
      arrival_date: "",
      expected_delivery_date: "",
      actual_delivery_date: "",
      contact_whatsapp: "",
      contact_email: "",
      item_type: "",
      brand: "",
      model: "",
      year: "",
      color: "",
      specifications: "",
    })
  }

  const handleEdit = (shipment: Shipment) => {
    setEditingShipment(shipment)
    setFormData({
      tracking_number: shipment.tracking_number,
      shipping_company_id: shipment.shipping_company_id,
      owner_name: shipment.owner_name,
      export_country: shipment.export_country,
      import_country: shipment.import_country,
      status: shipment.status,
      delay_reason: shipment.delay_reason || "",
      cancellation_reason: shipment.cancellation_reason || "",
      current_location: shipment.current_location || "",
      shipment_date: shipment.shipment_date || "",
      departure_date: shipment.departure_date || "",
      arrival_date: shipment.arrival_date || "",
      expected_delivery_date: shipment.expected_delivery_date || "",
      actual_delivery_date: shipment.actual_delivery_date || "",
      contact_whatsapp: shipment.contact_whatsapp || "",
      contact_email: shipment.contact_email || "",
      item_type: shipment.shipment_details?.[0]?.item_type || "",
      brand: shipment.shipment_details?.[0]?.brand || "",
      model: shipment.shipment_details?.[0]?.model || "",
      year: shipment.shipment_details?.[0]?.year?.toString() || "",
      color: shipment.shipment_details?.[0]?.color || "",
      specifications: shipment.shipment_details?.[0]?.specifications
        ? JSON.stringify(shipment.shipment_details[0].specifications)
        : "",
    })
    setIsAddDialogOpen(true)
  }

  const handleDelete = async (shipmentId: string) => {
    if (!confirm("هل أنت متأكد من حذف هذه الشحنة؟")) return

    try {
      await deleteShipment(shipmentId)
      setSuccess("تم حذف الشحنة بنجاح")
      await fetchData()
    } catch (err) {
      console.error("[v0] Error deleting shipment:", err)
      setError("حدث خطأ في حذف الشحنة")
    }
  }

  const handleCopy = (shipment: Shipment) => {
    const details = shipment.shipment_details?.[0]
    setFormData({
      tracking_number: "",
      shipping_company_id: shipment.shipping_company_id,
      owner_name: shipment.owner_name,
      export_country: shipment.export_country,
      import_country: shipment.import_country,
      status: "waiting_shipment",
      delay_reason: "",
      cancellation_reason: "",
      current_location: "",
      shipment_date: "",
      departure_date: "",
      arrival_date: "",
      expected_delivery_date: "",
      actual_delivery_date: "",
      contact_whatsapp: shipment.contact_whatsapp || "",
      contact_email: shipment.contact_email || "",
      item_type: details?.item_type || "",
      brand: details?.brand || "",
      model: details?.model || "",
      year: details?.year?.toString() || "",
      color: details?.color || "",
      specifications: details?.specifications ? JSON.stringify(details.specifications) : "",
    })
    setEditingShipment(null)
    setIsAddDialogOpen(true)
  }

  const filteredShipments = shipments.filter(
    (shipment) =>
      shipment.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.owner_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (shipment.shipping_company?.name || "").toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusConfig = (status: string) => {
    return statusOptions.find((option) => option.value === status) || statusOptions[0]
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">إدارة الشحنات</h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                resetForm()
                setEditingShipment(null)
              }}
            >
              <Plus className="h-4 w-4 ml-2" />
              إضافة شحنة جديدة
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" dir="rtl">
            <DialogHeader>
              <DialogTitle>{editingShipment ? "تعديل الشحنة" : "إضافة شحنة جديدة"}</DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="basic">البيانات الأساسية</TabsTrigger>
                  <TabsTrigger value="dates">التواريخ</TabsTrigger>
                  <TabsTrigger value="details">تفاصيل الشحنة</TabsTrigger>
                  <TabsTrigger value="contact">التواصل</TabsTrigger>
                </TabsList>

                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="tracking_number">رقم التتبع</Label>
                      <div className="flex gap-2">
                        <Input
                          id="tracking_number"
                          value={formData.tracking_number}
                          onChange={(e) => setFormData((prev) => ({ ...prev, tracking_number: e.target.value }))}
                          placeholder="رقم التتبع"
                          required
                          dir="ltr"
                        />
                        <Button type="button" variant="outline" onClick={handleGenerateTrackingNumber}>
                          <RefreshCw className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="shipping_company_id">شركة الشحن</Label>
                      <Select
                        value={formData.shipping_company_id}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, shipping_company_id: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر شركة الشحن" />
                        </SelectTrigger>
                        <SelectContent>
                          {companies.map((company) => (
                            <SelectItem key={company.id} value={company.id}>
                              {company.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* ... existing form fields ... */}
                    <div className="space-y-2">
                      <Label htmlFor="owner_name">اسم المالك</Label>
                      <Input
                        id="owner_name"
                        value={formData.owner_name}
                        onChange={(e) => setFormData((prev) => ({ ...prev, owner_name: e.target.value }))}
                        placeholder="اسم مالك الشحنة"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status">الحالة</Label>
                      <Select
                        value={formData.status}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, status: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الحالة" />
                        </SelectTrigger>
                        <SelectContent>
                          {statusOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="export_country">بلد التصدير</Label>
                      <Select
                        value={formData.export_country}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, export_country: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر بلد التصدير" />
                        </SelectTrigger>
                        <SelectContent>
                          {arabCountries.map((country) => (
                            <SelectItem key={country} value={country}>
                              {country}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="import_country">بلد الاستيراد</Label>
                      <Select
                        value={formData.import_country}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, import_country: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر بلد الاستيراد" />
                        </SelectTrigger>
                        <SelectContent>
                          {arabCountries.map((country) => (
                            <SelectItem key={country} value={country}>
                              {country}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="current_location">الموقع الحالي</Label>
                      <Input
                        id="current_location"
                        value={formData.current_location}
                        onChange={(e) => setFormData((prev) => ({ ...prev, current_location: e.target.value }))}
                        placeholder="الموقع الحالي للشحنة"
                      />
                    </div>

                    {(formData.status === "delayed" || formData.status === "cancelled") && (
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="reason">{formData.status === "delayed" ? "سبب التأخير" : "سبب الإلغاء"}</Label>
                        <Textarea
                          id="reason"
                          value={formData.status === "delayed" ? formData.delay_reason : formData.cancellation_reason}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              [formData.status === "delayed" ? "delay_reason" : "cancellation_reason"]: e.target.value,
                            }))
                          }
                          placeholder={formData.status === "delayed" ? "اذكر سبب التأخير" : "اذكر سبب الإلغاء"}
                          rows={3}
                        />
                      </div>
                    )}
                  </div>
                </TabsContent>

                {/* ... existing tabs content for dates, details, contact ... */}
                <TabsContent value="dates" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="shipment_date">تاريخ الشحن</Label>
                      <Input
                        id="shipment_date"
                        type="date"
                        value={formData.shipment_date}
                        onChange={(e) => setFormData((prev) => ({ ...prev, shipment_date: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="departure_date">تاريخ المغادرة</Label>
                      <Input
                        id="departure_date"
                        type="date"
                        value={formData.departure_date}
                        onChange={(e) => setFormData((prev) => ({ ...prev, departure_date: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="arrival_date">تاريخ الوصول</Label>
                      <Input
                        id="arrival_date"
                        type="date"
                        value={formData.arrival_date}
                        onChange={(e) => setFormData((prev) => ({ ...prev, arrival_date: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="expected_delivery_date">تاريخ التسليم المتوقع</Label>
                      <Input
                        id="expected_delivery_date"
                        type="date"
                        value={formData.expected_delivery_date}
                        onChange={(e) => setFormData((prev) => ({ ...prev, expected_delivery_date: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="actual_delivery_date">تاريخ التسليم الفعلي</Label>
                      <Input
                        id="actual_delivery_date"
                        type="date"
                        value={formData.actual_delivery_date}
                        onChange={(e) => setFormData((prev) => ({ ...prev, actual_delivery_date: e.target.value }))}
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="details" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="item_type">نوع الشحنة</Label>
                      <Select
                        value={formData.item_type}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, item_type: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر نوع الشحنة" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="car">سيارة</SelectItem>
                          <SelectItem value="electronics">إلكترونيات</SelectItem>
                          <SelectItem value="other">أخرى</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {formData.item_type && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="brand">الماركة</Label>
                          <Input
                            id="brand"
                            value={formData.brand}
                            onChange={(e) => setFormData((prev) => ({ ...prev, brand: e.target.value }))}
                            placeholder="ماركة المنتج"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="model">الموديل</Label>
                          <Input
                            id="model"
                            value={formData.model}
                            onChange={(e) => setFormData((prev) => ({ ...prev, model: e.target.value }))}
                            placeholder="موديل المنتج"
                          />
                        </div>

                        {formData.item_type === "car" && (
                          <div className="space-y-2">
                            <Label htmlFor="year">سنة الصنع</Label>
                            <Input
                              id="year"
                              type="number"
                              value={formData.year}
                              onChange={(e) => setFormData((prev) => ({ ...prev, year: e.target.value }))}
                              placeholder="سنة الصنع"
                              min="1900"
                              max="2030"
                            />
                          </div>
                        )}

                        <div className="space-y-2">
                          <Label htmlFor="color">اللون</Label>
                          <Input
                            id="color"
                            value={formData.color}
                            onChange={(e) => setFormData((prev) => ({ ...prev, color: e.target.value }))}
                            placeholder="لون المنتج"
                          />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="specifications">المواصفات (JSON)</Label>
                          <Textarea
                            id="specifications"
                            value={formData.specifications}
                            onChange={(e) => setFormData((prev) => ({ ...prev, specifications: e.target.value }))}
                            placeholder='{"engine": "V6", "transmission": "automatic"}'
                            rows={3}
                          />
                        </div>
                      </>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="contact" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contact_whatsapp">رقم الواتساب</Label>
                      <Input
                        id="contact_whatsapp"
                        value={formData.contact_whatsapp}
                        onChange={(e) => setFormData((prev) => ({ ...prev, contact_whatsapp: e.target.value }))}
                        placeholder="+967xxxxxxxxx"
                        dir="ltr"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact_email">البريد الإلكتروني</Label>
                      <Input
                        id="contact_email"
                        type="email"
                        value={formData.contact_email}
                        onChange={(e) => setFormData((prev) => ({ ...prev, contact_email: e.target.value }))}
                        placeholder="example@email.com"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert>
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}

              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button type="submit">{editingShipment ? "تحديث الشحنة" : "حفظ الشحنة"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="البحث برقم التتبع أو اسم المالك أو شركة الشحن..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pr-10"
          />
        </div>
        <Button variant="outline" onClick={fetchData}>
          <RefreshCw className="h-4 w-4 ml-2" />
          تحديث
        </Button>
      </div>

      {/* Shipments List */}
      <div className="grid gap-4">
        {filteredShipments.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchTerm ? "لا توجد شحنات تطابق البحث" : "لا توجد شحنات حتى الآن"}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredShipments.map((shipment) => {
            const statusConfig = getStatusConfig(shipment.status)
            return (
              <Card key={shipment.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <h3 className="font-semibold text-lg">{shipment.tracking_number}</h3>
                        <p className="text-sm text-muted-foreground">{shipment.shipping_company?.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${statusConfig.color} text-white`}>{statusConfig.label}</Badge>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(shipment)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleCopy(shipment)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(shipment.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="font-medium">المالك:</p>
                      <p className="text-muted-foreground">{shipment.owner_name}</p>
                    </div>
                    <div>
                      <p className="font-medium">المسار:</p>
                      <p className="text-muted-foreground">
                        {shipment.export_country} ← {shipment.import_country}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium">الموقع الحالي:</p>
                      <p className="text-muted-foreground">{shipment.current_location || "غير محدد"}</p>
                    </div>
                    {shipment.expected_delivery_date && (
                      <div>
                        <p className="font-medium">التسليم المتوقع:</p>
                        <p className="text-muted-foreground">
                          {new Date(shipment.expected_delivery_date).toLocaleDateString("ar-SA")}
                        </p>
                      </div>
                    )}
                    {shipment.contact_whatsapp && (
                      <div>
                        <p className="font-medium">واتساب:</p>
                        <p className="text-muted-foreground">{shipment.contact_whatsapp}</p>
                      </div>
                    )}
                    {shipment.contact_email && (
                      <div>
                        <p className="font-medium">إيميل:</p>
                        <p className="text-muted-foreground">{shipment.contact_email}</p>
                      </div>
                    )}
                  </div>

                  {shipment.shipment_details && shipment.shipment_details.length > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="font-medium mb-2">تفاصيل الشحنة:</p>
                      {shipment.shipment_details.map((detail) => (
                        <div key={detail.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                          {detail.item_type === "car" ? (
                            <Car className="h-4 w-4" />
                          ) : (
                            <Smartphone className="h-4 w-4" />
                          )}
                          <span>
                            {detail.brand} {detail.model} {detail.year && `(${detail.year})`}{" "}
                            {detail.color && `- ${detail.color}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
