"use client"

import { useState } from "react"
import { Search, Package, MapPin, Clock, CheckCircle, AlertCircle, XCircle, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getShipments, getShippingCompanies } from "@/lib/storage"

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

export function TrackingSection() {
  const [trackingNumber, setTrackingNumber] = useState("")
  const [trackingNumber2, setTrackingNumber2] = useState("")
  const [trackingResult, setTrackingResult] = useState<TrackingResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleTrack = async (number?: string) => {
    const numberToTrack = number || trackingNumber.trim() || trackingNumber2.trim()
    if (!numberToTrack) return

    setIsLoading(true)
    setError(null)
    setTrackingResult(null)

    try {
      console.log("[v0] Tracking shipment:", numberToTrack)

      const [shipments, companies] = await Promise.all([getShipments(), getShippingCompanies()])

      const foundShipment = shipments.find(
        (shipment) => shipment.tracking_number.toLowerCase() === numberToTrack.toLowerCase(),
      )

      if (foundShipment) {
        const company = companies.find((c) => c.id === foundShipment.shipping_company_id)

        setTrackingResult({
          id: foundShipment.id,
          tracking_number: foundShipment.tracking_number,
          owner_name: foundShipment.owner_name,
          status: foundShipment.status,
          current_location: foundShipment.current_location || "غير محدد",
          shipping_company: {
            name: company?.name || "شركة شحن",
            code: company?.code || "SHIP",
            logo_url: company?.logo_url || "/generic-shipping-logo.png",
          },
          export_country: foundShipment.export_country,
          import_country: foundShipment.import_country,
          expected_delivery_date: foundShipment.expected_delivery_date || new Date().toISOString().split("T")[0],
          contact_whatsapp: foundShipment.contact_whatsapp || "+967713006222",
          contact_email: foundShipment.contact_email || "8foo.moo@gmail.com",
        })
      } else {
        setError("لم يتم العثور على الشحنة. تأكد من رقم التتبع أو تواصل مع الإدارة.")
      }
    } catch (err) {
      console.error("[v0] Database error:", err)
      setError("حدث خطأ في البحث. يرجى المحاولة مرة أخرى.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleWhatsApp = (phone: string) => {
    const message = encodeURIComponent(`مرحباً، أريد الاستفسار عن الشحنة رقم: ${trackingNumber || trackingNumber2}`)
    window.open(`https://wa.me/${phone.replace("+", "")}?text=${message}`, "_blank")
  }

  const handleEmail = (email: string) => {
    const subject = encodeURIComponent(`استفسار عن الشحنة رقم: ${trackingNumber || trackingNumber2}`)
    const body = encodeURIComponent(
      `مرحباً،\n\nأريد الاستفسار عن الشحنة رقم: ${trackingNumber || trackingNumber2}\n\nشكراً لكم`,
    )
    window.open(`mailto:${email}?subject=${subject}&body=${body}`, "_blank")
  }

  return (
    <section id="tracking" className="space-y-4 md:space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card className="border-orange-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 md:p-6">
            <CardTitle className="text-center text-lg md:text-xl flex items-center justify-center gap-2">
              <Search className="h-5 w-5 md:h-6 md:w-6" />
              تتبع الشحنة - النموذج الأول
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6">
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="أدخل رقم التتبع الأول"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleTrack()}
                  className="text-right border-orange-200 focus:border-orange-500 text-sm md:text-base"
                  dir="ltr"
                />
                <Button
                  onClick={() => handleTrack()}
                  disabled={isLoading || !trackingNumber.trim()}
                  className="px-4 md:px-6 bg-orange-600 hover:bg-orange-700"
                  size="sm"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 md:p-6">
            <CardTitle className="text-center text-lg md:text-xl flex items-center justify-center gap-2">
              <Package className="h-5 w-5 md:h-6 md:w-6" />
              تتبع الشحنة - النموذج الثاني
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6">
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="أدخل رقم التتبع الثاني"
                  value={trackingNumber2}
                  onChange={(e) => setTrackingNumber2(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleTrack()}
                  className="text-right border-blue-200 focus:border-blue-500 text-sm md:text-base"
                  dir="ltr"
                />
                <Button
                  onClick={() => handleTrack()}
                  disabled={isLoading || !trackingNumber2.trim()}
                  className="px-4 md:px-6 bg-blue-600 hover:bg-blue-700"
                  size="sm"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {error && (
        <div className="text-center text-red-600 bg-red-50 border border-red-200 p-3 md:p-4 rounded-lg text-sm md:text-base">
          {error}
        </div>
      )}

      {trackingResult && (
        <Card className="border-green-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 md:p-6">
            <CardTitle className="text-center text-lg md:text-xl">نتائج التتبع</CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6">
            <div className="space-y-4 md:space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 md:p-4 bg-gray-50 rounded-lg gap-4">
                <div className="flex items-center gap-3 md:gap-4">
                  <img
                    src={
                      trackingResult.shipping_company.logo_url ||
                      "/placeholder.svg?height=50&width=50&query=shipping+logo" ||
                      "/placeholder.svg" ||
                      "/placeholder.svg"
                    }
                    alt={trackingResult.shipping_company.name}
                    className="h-10 w-10 md:h-12 md:w-12 object-contain"
                  />
                  <div>
                    <h3 className="text-base md:text-lg font-semibold">{trackingResult.shipping_company.name}</h3>
                    <p className="text-xs md:text-sm text-gray-600">{trackingResult.tracking_number}</p>
                  </div>
                </div>
                <div className="text-right w-full sm:w-auto">
                  <p className="text-base md:text-lg font-medium">{trackingResult.owner_name}</p>
                  <p className="text-xs md:text-sm text-gray-600">
                    {trackingResult.export_country} ← {trackingResult.import_country}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    {(() => {
                      const StatusIcon =
                        statusConfig[trackingResult.status as keyof typeof statusConfig]?.icon || Package
                      return <StatusIcon className="h-4 w-4 md:h-5 md:w-5" />
                    })()}
                    <span className="font-medium text-sm md:text-base">الحالة:</span>
                  </div>
                  <Badge
                    className={`${statusConfig[trackingResult.status as keyof typeof statusConfig]?.color || "bg-gray-500"} text-white text-xs md:text-sm`}
                  >
                    {statusConfig[trackingResult.status as keyof typeof statusConfig]?.label || trackingResult.status}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 md:h-5 md:w-5" />
                    <span className="font-medium text-sm md:text-base">الموقع الحالي:</span>
                  </div>
                  <p className="text-gray-600 text-sm md:text-base">{trackingResult.current_location || "غير محدد"}</p>
                </div>

                {trackingResult.expected_delivery_date && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 md:h-5 md:w-5" />
                      <span className="font-medium text-sm md:text-base">التسليم المتوقع:</span>
                    </div>
                    <p className="text-gray-600 text-sm md:text-base">
                      {new Date(trackingResult.expected_delivery_date).toLocaleDateString("ar-SA")}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                {trackingResult.contact_whatsapp && (
                  <Button
                    onClick={() => handleWhatsApp(trackingResult.contact_whatsapp)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-sm md:text-base"
                    size="sm"
                  >
                    <MessageCircle className="h-4 w-4 ml-2" />
                    تواصل واتساب
                  </Button>
                )}
                {trackingResult.contact_email && (
                  <Button
                    onClick={() => handleEmail(trackingResult.contact_email)}
                    variant="outline"
                    className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50 text-sm md:text-base"
                    size="sm"
                  >
                    <MessageCircle className="h-4 w-4 ml-2" />
                    إرسال إيميل
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </section>
  )
}
