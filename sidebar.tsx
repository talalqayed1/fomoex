"use client"

import {
  Package,
  Search,
  Truck,
  MapPin,
  Phone,
  Mail,
  Globe,
  Info,
  MessageCircle,
  HelpCircle,
  Shield,
  FileText,
  Smartphone,
  Users,
} from "lucide-react"

export function Sidebar() {
  const menuItems = [
    { icon: Search, label: "تتبع الشحنة", href: "#tracking", active: true },
    { icon: Package, label: "شحناتي", href: "#my-shipments" },
    { icon: Truck, label: "شركات الشحن", href: "#companies" },
    { icon: MapPin, label: "تتبع متقدم", href: "#advanced-tracking" },
    { icon: Globe, label: "الشحن الدولي", href: "#international" },
    { icon: Info, label: "معلومات الشحن", href: "#shipping-info" },
    { icon: MessageCircle, label: "الدعم الفني", href: "#support" },
  ]

  const pageLinks = [
    { icon: Info, label: "حول", href: "/about" },
    { icon: Users, label: "معلومات عنا", href: "/about-us" },
    { icon: Shield, label: "خصوصية", href: "/privacy" },
    { icon: FileText, label: "شروط", href: "/terms" },
    { icon: Smartphone, label: "التطبيقات", href: "/apps" },
    { icon: HelpCircle, label: "مساعدة", href: "/help" },
    { icon: MessageCircle, label: "أسئلة شائعة", href: "/faq" },
    { icon: Phone, label: "اتصل بنا", href: "/contact" },
    { icon: Globe, label: "انضم إلينا على", href: "/social" },
  ]

  const contactInfo = [
    { icon: Phone, label: "الهاتف", value: "+967713006222" },
    { icon: Mail, label: "البريد", value: "8foo.moo@gmail.com" },
    { icon: MessageCircle, label: "واتساب", value: "تواصل مع مسؤول الشحنة" },
  ]

  return (
    <aside className="w-64 bg-white border-l border-gray-200 shadow-sm min-h-screen">
      <div className="p-4">
        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">الخدمات السريعة</h3>
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  item.active
                    ? "bg-orange-50 text-orange-700 border border-orange-200"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">صفحات الموقع</h3>
          <div className="space-y-1">
            {pageLinks.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-gray-700 hover:bg-gray-50"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            {contactInfo.map((contact, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <contact.icon className="h-4 w-4 text-gray-600 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-600">{contact.label}</p>
                  <p className="text-sm font-medium text-gray-900">{contact.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp Quick Contact */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <MessageCircle className="h-5 w-5 text-green-600" />
            <h4 className="font-semibold text-green-800">تواصل سريع</h4>
          </div>
          <p className="text-sm text-green-700 mb-3">تواصل مع مسؤول الشحنة في اليمن</p>
          <button
            onClick={() => window.open("https://wa.me/967713006222", "_blank")}
            className="w-full bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
          >
            فتح واتساب
          </button>
        </div>
      </div>
    </aside>
  )
}
