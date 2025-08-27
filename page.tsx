import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Info, Target, Eye, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      <div className="flex flex-col lg:flex-row">
        <div className="hidden lg:block lg:w-64 flex-shrink-0">
          <Sidebar />
        </div>
        <main className="flex-1 p-3 md:p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <Card>
              <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CardTitle className="text-2xl flex items-center gap-3">
                  <Info className="h-6 w-6" />
                  حول fomo8
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Target className="h-5 w-5 text-orange-600" />
                      من نحن
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      fomo8 هي شركة رائدة في مجال خدمات التتبع والشحن، نقدم حلول متطورة لتتبع الشحنات من جميع أنحاء
                      العالم. نسعى لتوفير تجربة سلسة وموثوقة لعملائنا من خلال تقنيات حديثة وخدمة عملاء متميزة.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Eye className="h-5 w-5 text-blue-600" />
                      رؤيتنا
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      أن نكون الخيار الأول في منطقة الشرق الأوسط لخدمات تتبع الشحنات، من خلال تقديم حلول مبتكرة وخدمات
                      عالية الجودة تلبي احتياجات عملائنا وتتجاوز توقعاتهم.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Award className="h-5 w-5 text-green-600" />
                      مهمتنا
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      نلتزم بتوفير خدمات تتبع شحنات دقيقة وسريعة، مع ضمان الشفافية الكاملة في جميع مراحل الشحن. نعمل على
                      بناء الثقة مع عملائنا من خلال الموثوقية والابتكار المستمر.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
