"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ShippingCompany {
  id: string
  name: string
  code: string
  logo_url: string
}

const companies: ShippingCompany[] = [
  { id: "1", name: "DHL Express", code: "DHL", logo_url: "/dhl-logo.png" },
  { id: "2", name: "FedEx", code: "FEDEX", logo_url: "/fedex-logo.png" },
  { id: "3", name: "UPS", code: "UPS", logo_url: "/generic-delivery-logo.png" },
  { id: "4", name: "Aramex", code: "ARAMEX", logo_url: "/aramex-logo.png" },
  { id: "5", name: "TNT Express", code: "TNT", logo_url: "/generic-explosive-logo.png" },
  { id: "6", name: "EMS", code: "EMS", logo_url: "/ems-logo.png" },
  { id: "7", name: "SMSA Express", code: "SMSA", logo_url: "/generic-logo.png" },
  { id: "8", name: "Saudi Post", code: "SAUDIPOST", logo_url: "/saudi-post-logo.png" },
  { id: "9", name: "Zajil Express", code: "ZAJIL", logo_url: "/zajil-logo.png" },
  { id: "10", name: "Naqel Express", code: "NAQEL", logo_url: "/naqel-logo.png" },
  { id: "11", name: "Yemen Post", code: "YEMENPOST", logo_url: "/yemen-post-logo.png" },
  { id: "12", name: "J&T Express", code: "JNT", logo_url: "/letter-j-typography.png" },
]

export function ShippingCompanies() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-center text-xl md:text-2xl">شركات الشحن المدعومة</CardTitle>
        <p className="text-center text-sm md:text-base text-muted-foreground">
          نتتبع الشحنات من أكثر من {companies.length} شركة شحن محلية وعالمية
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 md:gap-4">
          {companies.map((company) => (
            <div
              key={company.id}
              className="flex flex-col items-center p-2 md:p-4 border rounded-lg hover:shadow-md transition-shadow"
            >
              <img
                src={company.logo_url || `/placeholder.svg?height=40&width=40&query=${company.name}+logo`}
                alt={company.name}
                className="h-8 w-8 md:h-12 md:w-12 object-contain mb-1 md:mb-2"
              />
              <span className="text-xs md:text-sm text-center font-medium leading-tight">{company.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
