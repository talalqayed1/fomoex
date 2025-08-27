"use client"

import { useState } from "react"
import { Search, Package, MapPin, Clock, CheckCircle, AlertCircle, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"

interface TrackingResult {
  id: string
  tracking_number: string
  owner_name: string
  status: string
  current_location: string
  shipping_company: {
    name: string
    code: string
    logo_url: string
  }
  export_country: string
  import_country: string
  expected_delivery_date: string
  contact_whatsapp: string
  contact_email: string
}

const statusConfig = {
  waiting_shipment: { label: "انتظار الشحن", color: "bg-yellow-500", icon: Clock },
  processing: { label: "قيد المعاملة", color: "bg-blue-500", icon: Package },
  in_transit: { label: "في الطريق", color: "bg-purple-500", icon: MapPin },
  waiting_delivery: { label: "انتظار التسليم", color: "bg-orange-500", icon: AlertCircle },
  delivered: { label: "تم التسليم", color: "bg-green-500", icon: CheckCircle },
  delayed: { label: "متأخر", color: "bg-red-500", icon: AlertCircle },
  cancelled: { label: "ألغيت", color: "bg-gray-500", icon: XCircle },
}

export function TrackingInterface() {
  const [trackingNumber, setTrackingNumber] = useState("")
  const [trackingResult, setTrackingResult] = useState<TrackingResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleTrack = async () => {
    if (!trackingNumber.trim()) return

    setIsLoading(true)
    setError(null)
    setTrackingResult(null)

    try {
      const supabase = createClient()
      const { data, error: dbError } = await supabase
        .from("shipments")
        .select(`
          *,
          shipping_company:shipping_companies(name, code, logo_url)
        `)
        .eq("tracking_number", trackingNumber.trim())
        .single()

      if (dbError) {
        if (dbError.code === "PGRST116") {
          setError("رقم التتبع غير موجود")
        } else {
          setError("حدث خطأ في البحث")
        }
        return
      }

      setTrackingResult(data)
    } catch (err) {
      setError("حدث خطأ في الاتصال")
    } finally {
      setIsLoading(false)
    }
  }

  const handleWhatsApp = (phone: string) => {
    const message = encodeURIComponent(`مرحباً، أريد الاستفسار عن الشحنة رقم: ${trackingNumber}`)
    window.open(`https://wa.me/${phone.replace("+", "")}?text=${message}`, "_blank")
  }

  const handleEmail = (email: string) => {
    const subject = encodeURIComponent(`استفسار عن الشحنة رقم: ${trackingNumber}`)
    const body = encodeURIComponent(`مرحباً،\n\nأريد الاستفسار عن الشحنة رقم: ${trackingNumber}\n\nشكراً لكم`)
    window.open(`mailto:${email}?subject=${subject}&body=${body}`, "_blank")
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Package className="h-12 w-12 text-primary" />
          <h1 className="text-4xl font-bold text-primary">fomo8</h1>
        </div>
        <p className="text-xl text-muted-foreground">تتبع الشحنات - خدمة تتبع شاملة لجميع شركات الشحن</p>
      </div>

      {/* Admin Access Button */}
      <div className="flex justify-center">
        <Button variant="outline" size="sm" onClick={() => (window.location.href = "/admin")} className="text-sm">
          الدخول إلى لوحة التحكم
        </Button>
      </div>

      {/* Tracking Form */}
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-2xl">تتبع الشحنة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="أدخل رقم التتبع"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleTrack()}
              className="text-right"
              dir="ltr"
            />
            <Button onClick={handleTrack} disabled={isLoading || !trackingNumber.trim()} className="px-6">
              {isLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>

          {error && <div className="text-center text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

          {trackingResult && (
            <div className="space-y-4 mt-6">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <img
                    src={
                      trackingResult.shipping_company.logo_url ||
                      "/placeholder.svg?height=40&width=40&query=shipping+logo"
                    }
                    alt={trackingResult.shipping_company.name}
                    className="h-10 w-10 object-contain"
                  />
                  <div>
                    <h3 className="font-semibold">{trackingResult.shipping_company.name}</h3>
                    <p className="text-sm text-muted-foreground">{trackingResult.tracking_number}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{trackingResult.owner_name}</p>
                  <p className="text-sm text-muted-foreground">
                    {trackingResult.export_country} ← {trackingResult.import_country}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    {(() => {
                      const StatusIcon =
                        statusConfig[trackingResult.status as keyof typeof statusConfig]?.icon || Package
                      return <StatusIcon className="h-5 w-5" />
                    })()}
                    <span className="font-medium">الحالة:</span>
                  </div>
                  <Badge
                    className={`${statusConfig[trackingResult.status as keyof typeof statusConfig]?.color || "bg-gray-500"} text-white`}
                  >
                    {statusConfig[trackingResult.status as keyof typeof statusConfig]?.label || trackingResult.status}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    <span className="font-medium">الموقع الحالي:</span>
                  </div>
                  <p className="text-muted-foreground">{trackingResult.current_location || "غير محدد"}</p>
                </div>

                {trackingResult.expected_delivery_date && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      <span className="font-medium">التسليم المتوقع:</span>
                    </div>
                    <p className="text-muted-foreground">
                      {new Date(trackingResult.expected_delivery_date).toLocaleDateString("ar-SA")}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-4">
                {trackingResult.contact_whatsapp && (
                  <Button
                    onClick={() => handleWhatsApp(trackingResult.contact_whatsapp)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    تواصل واتساب
                  </Button>
                )}
                {trackingResult.contact_email && (
                  <Button
                    onClick={() => handleEmail(trackingResult.contact_email)}
                    variant="outline"
                    className="flex-1"
                  >
                    إرسال إيميل
                  </Button>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
