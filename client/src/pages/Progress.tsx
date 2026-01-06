import { trpc } from "@/lib/trpc";
import { translations } from "@shared/translations";
import { Button } from "@/components/ui/button";
import { Loader2, TrendingUp, Award, Zap } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";

export default function Progress() {
  const t = translations;
  const { isAuthenticated } = useAuth();
  const { data: allProgress, isLoading } = trpc.curriculum.getAllUserProgress.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );
  const { data: units } = trpc.curriculum.getAllUnits.useQuery();

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-gray-600 mb-4">يجب تسجيل الدخول لعرض تقدمك</p>
        <Link href="/">
          <a>
            <Button>{t.common.back}</Button>
          </a>
        </Link>
      </div>
    );
  }

  const completedLessons = allProgress?.filter((p) => p.completed).length || 0;
  const averageProgress =
    allProgress && allProgress.length > 0
      ? Math.round(
          allProgress.reduce((sum, p) => sum + p.progressPercentage, 0) /
            allProgress.length
        )
      : 0;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-2">{t.nav.myProgress}</h1>
      <p className="text-gray-600 mb-12">
        تابع تقدمك في رحلة تعلم اللغة الروسية
      </p>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Completed Lessons */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">{t.progress.lessonsCompleted}</h3>
            <Award className="text-blue-600" size={24} />
          </div>
          <p className="text-3xl font-bold text-blue-600">
            {completedLessons}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            من {allProgress?.length || 0} {t.lessons.title}
          </p>
        </div>

        {/* Average Progress */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">{t.progress.totalProgress}</h3>
            <TrendingUp className="text-green-600" size={24} />
          </div>
          <p className="text-3xl font-bold text-green-600">
            {averageProgress}%
          </p>
          <p className="text-sm text-gray-500 mt-2">
            متوسط التقدم الإجمالي
          </p>
        </div>

        {/* Streak */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700">{t.progress.streak}</h3>
            <Zap className="text-orange-600" size={24} />
          </div>
          <p className="text-3xl font-bold text-orange-600">
            7
          </p>
          <p className="text-sm text-gray-500 mt-2">
            أيام متتالية
          </p>
        </div>
      </div>

      {/* Detailed Progress */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6">{t.progress.title}</h2>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-blue-600" size={32} />
          </div>
        ) : allProgress && allProgress.length > 0 ? (
          <div className="space-y-4">
            {allProgress.map((progress, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">
                    {t.lessons.title} {index + 1}
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${progress.progressPercentage}%` }}
                    ></div>
                  </div>
                </div>
                <div className="ml-4 text-right">
                  <p className="font-semibold text-gray-800">
                    {progress.progressPercentage}%
                  </p>
                  {progress.completed && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      ✓ {t.common.finish}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">
            لم تبدأ أي دروس بعد. ابدأ الآن!
          </p>
        )}
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <Link href="/curriculum">
          <a>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              {t.lessons.continueLesson}
            </Button>
          </a>
        </Link>
      </div>
    </div>
  );
}
