"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Save, RefreshCw, Settings, Palette, Database, Globe, Phone } from "lucide-react"

interface SystemSetting {
  setting_key: string
  setting_value: any
}

export function SystemSettings() {
  const [settings, setSettings] = useState<Record<string, any>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    // Site Settings
    site_title: "",
    site_description: "",
    site_logo: "",
    site_favicon: "",

    // Branding & Colors
    primary_color: "#FF8C00",
    secondary_color: "#007BFF",
    background_color: "#FFFFFF",
    text_color: "#1F2937",

    // Contact Information
    contact_email: "8foo.moo@gmail.com",
    contact_whatsapp: "+967713006222",
    whatsapp_message: "تواصل مع مسؤول الشحنة في اليمن",
    support_phone: "",
    support_address: "",

    // Homepage Settings
    hero_title: "fomo8 - تتبع الشحنات",
    hero_subtitle: "خدمة تتبع شاملة لجميع شركات الشحن",
    hero_background: "",
    show_company_logos: true,
    show_contact_section: true,

    // System Settings
    max_tracking_results: "10",
    session_timeout: "24",
    enable_notifications: true,
    maintenance_mode: false,

    // API Settings
    api_rate_limit: "100",
    cache_duration: "300",
    log_level: "info",
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const supabase = createClient()
      const { data, error: fetchError } = await supabase.from("system_settings").select("*")

      if (fetchError) throw fetchError

      // Convert array to object
      const settingsObj: Record<string, any> = {}
      data?.forEach((setting: SystemSetting) => {
        settingsObj[setting.setting_key] = setting.setting_value
      })

      setSettings(settingsObj)

      // Update form data with fetched settings
      setFormData((prev) => ({
        ...prev,
        ...Object.keys(settingsObj).reduce((acc, key) => {
          acc[key as keyof typeof prev] = settingsObj[key]
          return acc
        }, {} as any),
      }))
    } catch (err) {
      setError("حدث خطأ في تحميل الإعدادات")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async (section?: string) => {
    setIsSaving(true)
    setError(null)
    setSuccess(null)

    try {
      const supabase = createClient()

      // Determine which settings to save
      let settingsToSave = formData
      if (section) {
        switch (section) {
          case "site":
            settingsToSave = {
              site_title: formData.site_title,
              site_description: formData.site_description,
              site_logo: formData.site_logo,
              site_favicon: formData.site_favicon,
            }
            break
          case "branding":
            settingsToSave = {
              primary_color: formData.primary_color,
              secondary_color: formData.secondary_color,
              background_color: formData.background_color,
              text_color: formData.text_color,
            }
            break
          case "contact":
            settingsToSave = {
              contact_email: formData.contact_email,
              contact_whatsapp: formData.contact_whatsapp,
              whatsapp_message: formData.whatsapp_message,
              support_phone: formData.support_phone,
              support_address: formData.support_address,
            }
            break
          case "homepage":
            settingsToSave = {
              hero_title: formData.hero_title,
              hero_subtitle: formData.hero_subtitle,
              hero_background: formData.hero_background,
              show_company_logos: formData.show_company_logos,
              show_contact_section: formData.show_contact_section,
            }
            break
          case "system":
            settingsToSave = {
              max_tracking_results: formData.max_tracking_results,
              session_timeout: formData.session_timeout,
              enable_notifications: formData.enable_notifications,
              maintenance_mode: formData.maintenance_mode,
            }
            break
          case "api":
            settingsToSave = {
              api_rate_limit: formData.api_rate_limit,
              cache_duration: formData.cache_duration,
              log_level: formData.log_level,
            }
            break
        }
      }

      // Prepare data for upsert
      const settingsArray = Object.entries(settingsToSave).map(([key, value]) => ({
        setting_key: key,
        setting_value: value,
      }))

      // Upsert settings
      for (const setting of settingsArray) {
        const { error: upsertError } = await supabase
          .from("system_settings")
          .upsert(setting, { onConflict: "setting_key" })

        if (upsertError) throw upsertError
      }

      setSuccess(section ? `تم حفظ إعدادات ${getSectionName(section)} بنجاح` : "تم حفظ جميع الإعدادات بنجاح")
      fetchSettings() // Refresh settings
    } catch (err: any) {
      setError(err.message || "حدث خطأ في حفظ الإعدادات")
    } finally {
      setIsSaving(false)
    }
  }

  const getSectionName = (section: string) => {
    const names: Record<string, string> = {
      site: "الموقع",
      branding: "الهوية البصرية",
      contact: "التواصل",
      homepage: "الصفحة الرئيسية",
      system: "النظام",
      api: "API",
    }
    return names[section] || section
  }

  const handleInputChange = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const resetToDefaults = () => {
    if (confirm("هل أنت متأكد من إعادة تعيين جميع الإعدادات إلى القيم الافتراضية؟")) {
      setFormData({
        site_title: "fomo8 - تتبع الشحنات",
        site_description: "خدمة تتبع شاملة لجميع شركات الشحن",
        site_logo: "/logos/fomo8-logo.png",
        site_favicon: "/favicon.ico",
        primary_color: "#FF8C00",
        secondary_color: "#007BFF",
        background_color: "#FFFFFF",
        text_color: "#1F2937",
        contact_email: "8foo.moo@gmail.com",
        contact_whatsapp: "+967713006222",
        whatsapp_message: "تواصل مع مسؤول الشحنة في اليمن",
        support_phone: "",
        support_address: "",
        hero_title: "fomo8 - تتبع الشحنات",
        hero_subtitle: "خدمة تتبع شاملة لجميع شركات الشحن",
        hero_background: "",
        show_company_logos: true,
        show_contact_section: true,
        max_tracking_results: "10",
        session_timeout: "24",
        enable_notifications: true,
        maintenance_mode: false,
        api_rate_limit: "100",
        cache_duration: "300",
        log_level: "info",
      })
    }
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
        <h2 className="text-2xl font-bold">إعدادات النظام</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={resetToDefaults}>
            <RefreshCw className="h-4 w-4 ml-2" />
            إعادة تعيين
          </Button>
          <Button onClick={() => handleSave()} disabled={isSaving}>
            <Save className="h-4 w-4 ml-2" />
            {isSaving ? "جاري الحفظ..." : "حفظ جميع الإعدادات"}
          </Button>
        </div>
      </div>

      {/* Alerts */}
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

      {/* Settings Tabs */}
      <Tabs defaultValue="site" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          <TabsTrigger value="site" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            الموقع
          </TabsTrigger>
          <TabsTrigger value="branding" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            الهوية البصرية
          </TabsTrigger>
          <TabsTrigger value="contact" className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            التواصل
          </TabsTrigger>
          <TabsTrigger value="homepage" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            الصفحة الرئيسية
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            النظام
          </TabsTrigger>
          <TabsTrigger value="api" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            API
          </TabsTrigger>
        </TabsList>

        {/* Site Settings */}
        <TabsContent value="site">
          <Card>
            <CardHeader>
              <CardTitle>إعدادات الموقع الأساسية</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="site_title">عنوان الموقع</Label>
                  <Input
                    id="site_title"
                    value={formData.site_title}
                    onChange={(e) => handleInputChange("site_title", e.target.value)}
                    placeholder="عنوان الموقع"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="site_logo">رابط الشعار</Label>
                  <Input
                    id="site_logo"
                    value={formData.site_logo}
                    onChange={(e) => handleInputChange("site_logo", e.target.value)}
                    placeholder="/logos/fomo8-logo.png"
                    dir="ltr"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="site_description">وصف الموقع</Label>
                  <Textarea
                    id="site_description"
                    value={formData.site_description}
                    onChange={(e) => handleInputChange("site_description", e.target.value)}
                    placeholder="وصف مختصر للموقع"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="site_favicon">رابط الأيقونة المفضلة</Label>
                  <Input
                    id="site_favicon"
                    value={formData.site_favicon}
                    onChange={(e) => handleInputChange("site_favicon", e.target.value)}
                    placeholder="/favicon.ico"
                    dir="ltr"
                  />
                </div>
              </div>

              <Separator />

              <div className="flex justify-end">
                <Button onClick={() => handleSave("site")} disabled={isSaving}>
                  <Save className="h-4 w-4 ml-2" />
                  حفظ إعدادات الموقع
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Branding Settings */}
        <TabsContent value="branding">
          <Card>
            <CardHeader>
              <CardTitle>الهوية البصرية والألوان</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="primary_color">اللون الأساسي</Label>
                  <div className="flex gap-2">
                    <Input
                      id="primary_color"
                      type="color"
                      value={formData.primary_color}
                      onChange={(e) => handleInputChange("primary_color", e.target.value)}
                      className="w-16 h-10 p-1 border rounded"
                    />
                    <Input
                      value={formData.primary_color}
                      onChange={(e) => handleInputChange("primary_color", e.target.value)}
                      placeholder="#FF8C00"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="secondary_color">اللون الثانوي</Label>
                  <div className="flex gap-2">
                    <Input
                      id="secondary_color"
                      type="color"
                      value={formData.secondary_color}
                      onChange={(e) => handleInputChange("secondary_color", e.target.value)}
                      className="w-16 h-10 p-1 border rounded"
                    />
                    <Input
                      value={formData.secondary_color}
                      onChange={(e) => handleInputChange("secondary_color", e.target.value)}
                      placeholder="#007BFF"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="background_color">لون الخلفية</Label>
                  <div className="flex gap-2">
                    <Input
                      id="background_color"
                      type="color"
                      value={formData.background_color}
                      onChange={(e) => handleInputChange("background_color", e.target.value)}
                      className="w-16 h-10 p-1 border rounded"
                    />
                    <Input
                      value={formData.background_color}
                      onChange={(e) => handleInputChange("background_color", e.target.value)}
                      placeholder="#FFFFFF"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="text_color">لون النص</Label>
                  <div className="flex gap-2">
                    <Input
                      id="text_color"
                      type="color"
                      value={formData.text_color}
                      onChange={(e) => handleInputChange("text_color", e.target.value)}
                      className="w-16 h-10 p-1 border rounded"
                    />
                    <Input
                      value={formData.text_color}
                      onChange={(e) => handleInputChange("text_color", e.target.value)}
                      placeholder="#1F2937"
                      dir="ltr"
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 border rounded-lg bg-muted">
                <h4 className="font-medium mb-2">معاينة الألوان</h4>
                <div className="flex gap-4">
                  <div
                    className="w-16 h-16 rounded border"
                    style={{ backgroundColor: formData.primary_color }}
                    title="اللون الأساسي"
                  />
                  <div
                    className="w-16 h-16 rounded border"
                    style={{ backgroundColor: formData.secondary_color }}
                    title="اللون الثانوي"
                  />
                  <div
                    className="w-16 h-16 rounded border"
                    style={{ backgroundColor: formData.background_color }}
                    title="لون الخلفية"
                  />
                  <div
                    className="w-16 h-16 rounded border"
                    style={{ backgroundColor: formData.text_color }}
                    title="لون النص"
                  />
                </div>
              </div>

              <Separator />

              <div className="flex justify-end">
                <Button onClick={() => handleSave("branding")} disabled={isSaving}>
                  <Save className="h-4 w-4 ml-2" />
                  حفظ إعدادات الهوية البصرية
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contact Settings */}
        <TabsContent value="contact">
          <Card>
            <CardHeader>
              <CardTitle>معلومات التواصل</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contact_email">البريد الإلكتروني</Label>
                  <Input
                    id="contact_email"
                    type="email"
                    value={formData.contact_email}
                    onChange={(e) => handleInputChange("contact_email", e.target.value)}
                    placeholder="8foo.moo@gmail.com"
                    dir="ltr"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact_whatsapp">رقم الواتساب</Label>
                  <Input
                    id="contact_whatsapp"
                    value={formData.contact_whatsapp}
                    onChange={(e) => handleInputChange("contact_whatsapp", e.target.value)}
                    placeholder="+967713006222"
                    dir="ltr"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="whatsapp_message">رسالة الواتساب الافتراضية</Label>
                  <Input
                    id="whatsapp_message"
                    value={formData.whatsapp_message}
                    onChange={(e) => handleInputChange("whatsapp_message", e.target.value)}
                    placeholder="تواصل مع مسؤول الشحنة في اليمن"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="support_phone">هاتف الدعم</Label>
                  <Input
                    id="support_phone"
                    value={formData.support_phone}
                    onChange={(e) => handleInputChange("support_phone", e.target.value)}
                    placeholder="+967xxxxxxxxx"
                    dir="ltr"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="support_address">عنوان الدعم</Label>
                  <Input
                    id="support_address"
                    value={formData.support_address}
                    onChange={(e) => handleInputChange("support_address", e.target.value)}
                    placeholder="العنوان الفعلي للشركة"
                  />
                </div>
              </div>

              <Separator />

              <div className="flex justify-end">
                <Button onClick={() => handleSave("contact")} disabled={isSaving}>
                  <Save className="h-4 w-4 ml-2" />
                  حفظ معلومات التواصل
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Homepage Settings */}
        <TabsContent value="homepage">
          <Card>
            <CardHeader>
              <CardTitle>إعدادات الصفحة الرئيسية</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hero_title">عنوان الصفحة الرئيسية</Label>
                  <Input
                    id="hero_title"
                    value={formData.hero_title}
                    onChange={(e) => handleInputChange("hero_title", e.target.value)}
                    placeholder="fomo8 - تتبع الشحنات"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hero_subtitle">العنوان الفرعي</Label>
                  <Input
                    id="hero_subtitle"
                    value={formData.hero_subtitle}
                    onChange={(e) => handleInputChange("hero_subtitle", e.target.value)}
                    placeholder="خدمة تتبع شاملة لجميع شركات الشحن"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hero_background">رابط صورة الخلفية</Label>
                  <Input
                    id="hero_background"
                    value={formData.hero_background}
                    onChange={(e) => handleInputChange("hero_background", e.target.value)}
                    placeholder="/images/hero-bg.jpg"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">خيارات العرض</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="show_company_logos">عرض شعارات شركات الشحن</Label>
                    <input
                      id="show_company_logos"
                      type="checkbox"
                      checked={formData.show_company_logos}
                      onChange={(e) => handleInputChange("show_company_logos", e.target.checked)}
                      className="rounded"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="show_contact_section">عرض قسم التواصل</Label>
                    <input
                      id="show_contact_section"
                      type="checkbox"
                      checked={formData.show_contact_section}
                      onChange={(e) => handleInputChange("show_contact_section", e.target.checked)}
                      className="rounded"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="flex justify-end">
                <Button onClick={() => handleSave("homepage")} disabled={isSaving}>
                  <Save className="h-4 w-4 ml-2" />
                  حفظ إعدادات الصفحة الرئيسية
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Settings */}
        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle>إعدادات النظام</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="max_tracking_results">الحد الأقصى لنتائج التتبع</Label>
                  <Input
                    id="max_tracking_results"
                    type="number"
                    value={formData.max_tracking_results}
                    onChange={(e) => handleInputChange("max_tracking_results", e.target.value)}
                    placeholder="10"
                    min="1"
                    max="100"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="session_timeout">مهلة انتهاء الجلسة (ساعة)</Label>
                  <Input
                    id="session_timeout"
                    type="number"
                    value={formData.session_timeout}
                    onChange={(e) => handleInputChange("session_timeout", e.target.value)}
                    placeholder="24"
                    min="1"
                    max="168"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">خيارات النظام</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="enable_notifications">تفعيل الإشعارات</Label>
                    <input
                      id="enable_notifications"
                      type="checkbox"
                      checked={formData.enable_notifications}
                      onChange={(e) => handleInputChange("enable_notifications", e.target.checked)}
                      className="rounded"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="maintenance_mode">وضع الصيانة</Label>
                    <input
                      id="maintenance_mode"
                      type="checkbox"
                      checked={formData.maintenance_mode}
                      onChange={(e) => handleInputChange("maintenance_mode", e.target.checked)}
                      className="rounded"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="flex justify-end">
                <Button onClick={() => handleSave("system")} disabled={isSaving}>
                  <Save className="h-4 w-4 ml-2" />
                  حفظ إعدادات النظام
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* API Settings */}
        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle>إعدادات API وقاعدة البيانات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="api_rate_limit">حد معدل API (طلب/دقيقة)</Label>
                  <Input
                    id="api_rate_limit"
                    type="number"
                    value={formData.api_rate_limit}
                    onChange={(e) => handleInputChange("api_rate_limit", e.target.value)}
                    placeholder="100"
                    min="10"
                    max="1000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cache_duration">مدة التخزين المؤقت (ثانية)</Label>
                  <Input
                    id="cache_duration"
                    type="number"
                    value={formData.cache_duration}
                    onChange={(e) => handleInputChange("cache_duration", e.target.value)}
                    placeholder="300"
                    min="60"
                    max="3600"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="log_level">مستوى السجلات</Label>
                  <select
                    id="log_level"
                    value={formData.log_level}
                    onChange={(e) => handleInputChange("log_level", e.target.value)}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="error">خطأ فقط</option>
                    <option value="warn">تحذير وأعلى</option>
                    <option value="info">معلومات وأعلى</option>
                    <option value="debug">تصحيح (جميع السجلات)</option>
                  </select>
                </div>
              </div>

              <div className="p-4 border rounded-lg bg-muted">
                <h4 className="font-medium mb-2">معلومات قاعدة البيانات</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium">حالة الاتصال:</p>
                    <p className="text-green-600">متصل</p>
                  </div>
                  <div>
                    <p className="font-medium">نوع قاعدة البيانات:</p>
                    <p className="text-muted-foreground">PostgreSQL (Supabase)</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="flex justify-end">
                <Button onClick={() => handleSave("api")} disabled={isSaving}>
                  <Save className="h-4 w-4 ml-2" />
                  حفظ إعدادات API
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
