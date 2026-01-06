import { trpc } from "@/lib/trpc";
import { translations } from "@shared/translations";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Loader2, ChevronRight, Lock } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function Curriculum() {
  const t = translations;
  const { isAuthenticated } = useAuth();
  const { data: units, isLoading } = trpc.curriculum.getAllUnits.useQuery();

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <Lock className="mx-auto mb-4 text-gray-400" size={48} />
          <h2 className="text-2xl font-bold mb-4">يجب تسجيل الدخول</h2>
          <p className="text-gray-600 mb-6">
            يرجى تسجيل الدخول للوصول إلى المنهج والدروس
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = getLoginUrl()}
          >
            {t.nav.login}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2">{t.nav.curriculum}</h1>
        <p className="text-gray-600">
          اختر وحدة لبدء التعلم
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="animate-spin text-blue-600" size={32} />
        </div>
      ) : units && units.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {units.map((unit) => (
            <CurriculumUnitCard key={unit.id} unit={unit} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600">{t.common.noData}</p>
        </div>
      )}
    </div>
  );
}

function CurriculumUnitCard({ unit }: { unit: any }) {
  const t = translations;
  const { data: unitDetails, isLoading } = trpc.curriculum.getUnit.useQuery({
    unitId: unit.id,
  });

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
        <h3 className="text-xl font-bold mb-2">{unit.titleAr}</h3>
        <p className="text-sm opacity-90">{unit.titleRu}</p>
      </div>

      <div className="p-6">
        <p className="text-gray-600 mb-4 text-sm">{unit.descriptionAr}</p>

        {isLoading ? (
          <div className="flex justify-center py-4">
            <Loader2 className="animate-spin text-blue-600" size={20} />
          </div>
        ) : unitDetails && unitDetails.lessons ? (
          <div className="space-y-2 mb-6">
            <p className="text-sm font-semibold text-gray-700">
              {unitDetails.lessons.length} دروس
            </p>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {unitDetails.lessons.map((lesson: any) => (
                <div key={lesson.id} className="text-sm text-gray-600 flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  {lesson.titleAr}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <Link href={`/lesson/${unitDetails?.lessons?.[0]?.id || unit.id}`}>
          <a>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              {t.lessons.startLesson}
              <ChevronRight className="ml-2" size={18} />
            </Button>
          </a>
        </Link>
      </div>
    </div>
  );
}
