import { useState } from "react";
import { Button } from "@/components/ui/button";
import { translations } from "@shared/translations";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface ExerciseSectionProps {
  exercise: {
    id: string;
    type: string;
    titleAr: string;
    descriptionAr?: string;
  };
  lessonId: string;
}

export default function ExerciseSection({ exercise, lessonId }: ExerciseSectionProps) {
  const t = translations;
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const submitExerciseMutation = trpc.curriculum.submitExercise.useMutation();

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      // Simulate exercise scoring
      const randomScore = Math.floor(Math.random() * 10) + 1;
      setScore(randomScore);
      setSubmitted(true);

      await submitExerciseMutation.mutateAsync({
        exerciseId: exercise.id,
        score: randomScore,
        totalPoints: 10,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <h3 className="text-xl font-bold mb-2">{exercise.titleAr}</h3>
      {exercise.descriptionAr && (
        <p className="text-gray-600 mb-4">{exercise.descriptionAr}</p>
      )}

      {/* Exercise Type Badge */}
      <div className="mb-6">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
          {exercise.type === "listen_repeat"
            ? t.exercises.listenAndRepeat
            : exercise.type === "reading_audio"
            ? t.exercises.readingWithAudio
            : exercise.type === "matching"
            ? t.exercises.matching
            : exercise.type === "sentence_construction"
            ? t.exercises.sentenceConstruction
            : exercise.type}
        </span>
      </div>

      {/* Exercise Content */}
      {!submitted ? (
        <div className="space-y-4 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-gray-700">
              {exercise.type === "listen_repeat"
                ? "استمع إلى الكلمة أو الجملة وكررها بنفس النطق"
                : exercise.type === "reading_audio"
                ? "اقرأ النص مع الاستماع إلى الصوت"
                : exercise.type === "matching"
                ? "طابق الكلمات الروسية مع ترجماتها"
                : "رتب الكلمات لتكوين جملة صحيحة"}
            </p>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg min-h-32 flex items-center justify-center">
            <p className="text-gray-500 text-center">
              محتوى التمرين سيتم تحميله هنا
            </p>
          </div>
        </div>
      ) : (
        <div className="mb-6">
          {score && score >= 7 ? (
            <div className="p-4 bg-green-50 rounded-lg flex items-center gap-3">
              <CheckCircle className="text-green-600" size={24} />
              <div>
                <p className="font-semibold text-green-900">{t.exercises.correct}</p>
                <p className="text-sm text-green-800">
                  {t.exercises.score}: {score}/{10}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-red-50 rounded-lg flex items-center gap-3">
              <XCircle className="text-red-600" size={24} />
              <div>
                <p className="font-semibold text-red-900">{t.exercises.incorrect}</p>
                <p className="text-sm text-red-800">
                  {t.exercises.score}: {score}/{10}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        {!submitted ? (
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 animate-spin" size={18} />
                جاري المعالجة...
              </>
            ) : (
              t.exercises.submit
            )}
          </Button>
        ) : (
          <>
            <Button
              onClick={() => {
                setSubmitted(false);
                setScore(null);
              }}
              variant="outline"
              className="flex-1"
            >
              {t.exercises.tryAgain}
            </Button>
            <Button className="flex-1 bg-green-600 hover:bg-green-700">
              {t.common.next}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
