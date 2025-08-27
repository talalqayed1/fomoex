"use client"

import { useState, useEffect } from "react"
import { Save, Globe, Smartphone, Mail, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"

export default function ContentManagement() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("pages")

  // Page Content States
  const [aboutContent, setAboutContent] = useState({
    title: "حول fomo8",
    description: "نحن شركة رائدة في مجال تتبع الشحنات",
    content: "تأسست fomo8 لتقديم أفضل خدمات تتبع الشحنات...",
  })

  const [contactContent, setContactContent] = useState({
    title: "اتصل بنا",
    email: "8foo.moo@gmail.com",
    whatsapp: "967713006222",
    whatsappMessage: "تواصل مع مسؤول الشحنة في اليمن",
    address: "اليمن، صنعاء",
    workingHours: "الأحد - الخميس: 8:00 ص - 6:00 م",
  })

  const [socialContent, setSocialContent] = useState({
    title: "انضم إلينا على وسائل التواصل الاجتماعي",
    facebook: "https://facebook.com/fomo8tracking",
    twitter: "https://twitter.com/fomo8tracking",
    instagram: "https://instagram.com/fomo8tracking",
    youtube: "https://youtube.com/@fomo8tracking",
    linkedin: "https://linkedin.com/company/fomo8tracking",
  })

  const [appsContent, setAppsContent] = useState({
    title: "تطبيقات fomo8",
    androidUrl: "https://play.google.com/store/apps/details?id=com.fomo8.tracking",
    iosUrl: "https://apps.apple.com/app/fomo8-tracking/id123456789",
  })

  // Load saved content on component mount
  useEffect(() => {
    const loadContent = (key: string, setter: Function) => {
      const saved = localStorage.getItem(key)
      if (saved) {
        setter(JSON.parse(saved))
      }
    }

    loadContent("about-content", setAboutContent)
    loadContent("contact-content", setContactContent)
    loadContent("social-content", setSocialContent)
    loadContent("apps-content", setAppsContent)
  }, [])

  const saveContent = (key: string, content: any) => {
    localStorage.setItem(key, JSON.stringify(content))
    toast({
      title: "تم الحفظ بنجاح",
      description: "تم حفظ التغييرات بنجاح",
    })
  }

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">إدارة المحتوى</h2>
        <p className="text-gray-600">إدارة محتوى صفحات الموقع ووسائل التواصل</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pages">صفحات الموقع</TabsTrigger>
          <TabsTrigger value="contact">معلومات الاتصال</TabsTrigger>
          <TabsTrigger value="social">وسائل التواصل</TabsTrigger>
          <TabsTrigger value="apps">التطبيقات</TabsTrigger>
        </TabsList>

        <TabsContent value="pages" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="ml-2 h-5 w-5" />
                صفحة "حول fomo8"
              </CardTitle>
              <CardDescription>إدارة محتوى صفحة التعريف بالشركة</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="about-title">عنوان الصفحة</Label>
                <Input
                  id="about-title"
                  value={aboutContent.title}
                  onChange={(e) => setAboutContent({ ...aboutContent, title: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="about-description">الوصف المختصر</Label>
                <Input
                  id="about-description"
                  value={aboutContent.description}
                  onChange={(e) => setAboutContent({ ...aboutContent, description: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="about-content">المحتوى الرئيسي</Label>
                <Textarea
                  id="about-content"
                  rows={6}
                  value={aboutContent.content}
                  onChange={(e) => setAboutContent({ ...aboutContent, content: e.target.value })}
                />
              </div>
              <Button onClick={() => saveContent("about-content", aboutContent)}>
                <Save className="ml-2 h-4 w-4" />
                حفظ التغييرات
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="ml-2 h-5 w-5" />
                معلومات الاتصال
              </CardTitle>
              <CardDescription>إدارة بيانات التواصل والعنوان</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contact-email">البريد الإلكتروني</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={contactContent.email}
                    onChange={(e) => setContactContent({ ...contactContent, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="contact-whatsapp">رقم الواتساب</Label>
                  <Input
                    id="contact-whatsapp"
                    value={contactContent.whatsapp}
                    onChange={(e) => setContactContent({ ...contactContent, whatsapp: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="whatsapp-message">رسالة الواتساب الافتراضية</Label>
                <Input
                  id="whatsapp-message"
                  value={contactContent.whatsappMessage}
                  onChange={(e) => setContactContent({ ...contactContent, whatsappMessage: e.target.value })}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contact-address">العنوان</Label>
                  <Input
                    id="contact-address"
                    value={contactContent.address}
                    onChange={(e) => setContactContent({ ...contactContent, address: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="working-hours">ساعات العمل</Label>
                  <Input
                    id="working-hours"
                    value={contactContent.workingHours}
                    onChange={(e) => setContactContent({ ...contactContent, workingHours: e.target.value })}
                  />
                </div>
              </div>
              <Button onClick={() => saveContent("contact-content", contactContent)}>
                <Save className="ml-2 h-4 w-4" />
                حفظ التغييرات
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="ml-2 h-5 w-5" />
                وسائل التواصل الاجتماعي
              </CardTitle>
              <CardDescription>إدارة روابط وسائل التواصل الاجتماعي</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="social-title">عنوان الصفحة</Label>
                <Input
                  id="social-title"
                  value={socialContent.title}
                  onChange={(e) => setSocialContent({ ...socialContent, title: e.target.value })}
                />
              </div>
              <Separator />
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="facebook-url">رابط فيسبوك</Label>
                  <Input
                    id="facebook-url"
                    value={socialContent.facebook}
                    onChange={(e) => setSocialContent({ ...socialContent, facebook: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="twitter-url">رابط تويتر</Label>
                  <Input
                    id="twitter-url"
                    value={socialContent.twitter}
                    onChange={(e) => setSocialContent({ ...socialContent, twitter: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="instagram-url">رابط إنستغرام</Label>
                  <Input
                    id="instagram-url"
                    value={socialContent.instagram}
                    onChange={(e) => setSocialContent({ ...socialContent, instagram: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="youtube-url">رابط يوتيوب</Label>
                  <Input
                    id="youtube-url"
                    value={socialContent.youtube}
                    onChange={(e) => setSocialContent({ ...socialContent, youtube: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="linkedin-url">رابط لينكد إن</Label>
                  <Input
                    id="linkedin-url"
                    value={socialContent.linkedin}
                    onChange={(e) => setSocialContent({ ...socialContent, linkedin: e.target.value })}
                  />
                </div>
              </div>
              <Button onClick={() => saveContent("social-content", socialContent)}>
                <Save className="ml-2 h-4 w-4" />
                حفظ التغييرات
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="apps" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Smartphone className="ml-2 h-5 w-5" />
                تطبيقات الهاتف المحمول
              </CardTitle>
              <CardDescription>إدارة روابط تحميل التطبيقات</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="apps-title">عنوان الصفحة</Label>
                <Input
                  id="apps-title"
                  value={appsContent.title}
                  onChange={(e) => setAppsContent({ ...appsContent, title: e.target.value })}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="android-url">رابط تطبيق Android</Label>
                  <Input
                    id="android-url"
                    value={appsContent.androidUrl}
                    onChange={(e) => setAppsContent({ ...appsContent, androidUrl: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="ios-url">رابط تطبيق iOS</Label>
                  <Input
                    id="ios-url"
                    value={appsContent.iosUrl}
                    onChange={(e) => setAppsContent({ ...appsContent, iosUrl: e.target.value })}
                  />
                </div>
              </div>
              <Button onClick={() => saveContent("apps-content", appsContent)}>
                <Save className="ml-2 h-4 w-4" />
                حفظ التغييرات
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
