import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { translations } from "@shared/translations";
import { BookOpen, Play, BarChart3, Zap } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const t = translations;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t.platform.name}
          </h1>
          <p className="text-xl md:text-2xl mb-6 opacity-90">
            {t.platform.subtitle}
          </p>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-85">
            تعلم اللغة الروسية من الصفر بطريقة سهلة وممتعة مع دروس تفاعلية وتمارين عملية
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            {isAuthenticated ? (
              <Link href="/curriculum">
                <a>
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                    <Play className="mr-2" size={20} />
                    {t.lessons.startLesson}
                  </Button>
                </a>
              </Link>
            ) : (
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100"
                onClick={() => window.location.href = getLoginUrl()}
              >
                <Play className="mr-2" size={20} />
                {t.nav.login}
              </Button>
            )}
            <Link href="/curriculum">
              <a>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700">
                  <BookOpen className="mr-2" size={20} />
                  {t.nav.curriculum}
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            لماذا {t.platform.name}؟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="text-blue-600" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">منهج متكامل</h3>
              <p className="text-gray-600">
                دروس منظمة من الأساسيات إلى المستويات المتقدمة
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-green-600" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">تمارين تفاعلية</h3>
              <p className="text-gray-600">
                استمع وكرر، مطابقة، وبناء جمل لتعزيز التعلم
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="text-purple-600" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">تتبع التقدم</h3>
              <p className="text-gray-600">
                راقب تقدمك وحقق أهدافك التعليمية
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Play className="text-orange-600" size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">صوت أصلي</h3>
              <p className="text-gray-600">
                استمع إلى نطق أصلي من متحدثين روسيين أصليين
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Preview Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            ماذا ستتعلم؟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-400 transition-colors">
              <h3 className="text-xl font-bold mb-2">🔤 الأبجدية السيريلية</h3>
              <p className="text-gray-600">
                تعلم جميع أحرف اللغة الروسية مع النطق الصحيح
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-400 transition-colors">
              <h3 className="text-xl font-bold mb-2">👋 التحيات والتعريف</h3>
              <p className="text-gray-600">
                كيفية التحية والتعريف بنفسك باللغة الروسية
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-400 transition-colors">
              <h3 className="text-xl font-bold mb-2">🔢 الأرقام والعد</h3>
              <p className="text-gray-600">
                تعلم الأرقام من 0 إلى 100 والعد الأساسي
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-400 transition-colors">
              <h3 className="text-xl font-bold mb-2">📅 التاريخ والوقت</h3>
              <p className="text-gray-600">
                أيام الأسبوع والأشهر وكيفية قول الوقت
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-400 transition-colors">
              <h3 className="text-xl font-bold mb-2">🏠 الحياة اليومية</h3>
              <p className="text-gray-600">
                مفردات الأسرة والمنزل والطعام والشراب
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-400 transition-colors">
              <h3 className="text-xl font-bold mb-2">📚 القواعد الأساسية</h3>
              <p className="text-gray-600">
                الجنس والأفعال البسيطة ومقدمة في الحالات
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            هل أنت مستعد لبدء رحلتك التعليمية؟
          </h2>
          <p className="text-lg mb-8 opacity-90">
            انضم إلى آلاف المتعلمين الذين يتعلمون اللغة الروسية مع {t.platform.name}
          </p>
          {isAuthenticated ? (
            <Link href="/curriculum">
              <a>
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  {t.lessons.startLesson}
                </Button>
              </a>
            </Link>
          ) : (
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100"
              onClick={() => window.location.href = getLoginUrl()}
            >
              {t.nav.login}
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}
