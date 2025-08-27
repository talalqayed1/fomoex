"use client"

import { Mail, MessageCircle, Shield, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ContactSection() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("تواصل مع مسؤول الشحنة في اليمن")
    window.open(`https://wa.me/967713006222?text=${message}`, "_blank")
  }

  const handleEmail = () => {
    window.open("mailto:8foo.moo@gmail.com", "_blank")
  }

  return (
    <div className="space-y-8">
      {/* Contact Methods */}
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-2xl">تواصل معنا</CardTitle>
          <p className="text-center text-muted-foreground">نحن هنا لمساعدتك في تتبع شحناتك والإجابة على استفساراتك</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Button
              onClick={handleWhatsApp}
              className="h-20 bg-green-600 hover:bg-green-700 text-white flex flex-col items-center gap-2"
            >
              <MessageCircle className="h-8 w-8" />
              <div className="text-center">
                <div className="font-semibold">واتساب</div>
                <div className="text-sm opacity-90">تواصل مع مسؤول الشحنة في اليمن</div>
              </div>
            </Button>

            <Button
              onClick={handleEmail}
              variant="outline"
              className="h-20 flex flex-col items-center gap-2 hover:bg-muted bg-transparent"
            >
              <Mail className="h-8 w-8" />
              <div className="text-center">
                <div className="font-semibold">البريد الإلكتروني</div>
                <div className="text-sm text-muted-foreground">8foo.moo@gmail.com</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-3">
              <Shield className="h-12 w-12 text-primary" />
              <h3 className="text-lg font-semibold">تتبع آمن</h3>
              <p className="text-sm text-muted-foreground">نحمي بياناتك ونضمن خصوصية معلومات الشحنة</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-3">
              <Users className="h-12 w-12 text-primary" />
              <h3 className="text-lg font-semibold">دعم 24/7</h3>
              <p className="text-sm text-muted-foreground">فريق الدعم متاح على مدار الساعة لمساعدتك</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-3">
              <MessageCircle className="h-12 w-12 text-primary" />
              <h3 className="text-lg font-semibold">تحديثات فورية</h3>
              <p className="text-sm text-muted-foreground">احصل على تحديثات فورية عن حالة شحنتك</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 border-t">
        <div className="space-y-2">
          <p className="text-lg font-semibold text-primary">fomo8</p>
          <p className="text-sm text-muted-foreground">خدمة تتبع الشحنات الشاملة - جميع الحقوق محفوظة © 2024</p>
        </div>
      </footer>
    </div>
  )
}
