import { useParams, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { translations } from "@shared/translations";
import { Button } from "@/components/ui/button";
import { Loader2, Volume2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import AudioPlayer from "@/components/AudioPlayer";
import VocabularyCard from "@/components/VocabularyCard";
import ExerciseSection from "@/components/ExerciseSection";
import { useAuth } from "@/_core/hooks/useAuth";

export default function Lesson() {
  const t = translations;
  const { lessonId } = useParams<{ lessonId: string }>();
  const [, navigate] = useLocation();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<"vocabulary" | "exercises">("vocabulary");
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState<"slow" | "normal">("normal");

  const { data: lesson, isLoading } = trpc.curriculum.getLesson.useQuery(
    { lessonId: lessonId || "" },
    { enabled: !!lessonId }
  );

  const updateProgressMutation = trpc.curriculum.updateProgress.useMutation();

  const handleCompleteLesson = async () => {
    if (!isAuthenticated) return;
    await updateProgressMutation.mutateAsync({
      lessonId: lessonId || "",
      progressPercentage: 100,
      completed: true,
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-gray-600 mb-4">يجب تسجيل الدخول لعرض الدرس</p>
        <Button onClick={() => navigate("/")}>العودة إلى الرئيسية</Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-24">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-gray-600 mb-4">{t.messages.lessonNotFound}</p>
        <Button onClick={() => navigate("/curriculum")}>
          {t.nav.curriculum}
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Lesson Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate("/curriculum")}
          className="text-blue-600 hover:text-blue-800 flex items-center gap-2 mb-4"
        >
          <ChevronLeft size={18} />
          {t.common.back}
        </button>
        <h1 className="text-4xl font-bold mb-2">{lesson.titleAr}</h1>
        <p className="text-gray-600">{lesson.titleRu}</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("vocabulary")}
          className={`pb-4 px-4 font-semibold transition-colors ${
            activeTab === "vocabulary"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          {t.lessons.vocabulary}
        </button>
        <button
          onClick={() => setActiveTab("exercises")}
          className={`pb-4 px-4 font-semibold transition-colors ${
            activeTab === "exercises"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          {t.lessons.exercises}
        </button>
      </div>

      {/* Vocabulary Tab */}
      {activeTab === "vocabulary" && (
        <div className="space-y-6">
          {/* Playback Speed Control */}
          <div className="bg-blue-50 p-4 rounded-lg flex items-center gap-4">
            <span className="font-semibold text-gray-700">{t.vocab.pronunciation}:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setPlaybackSpeed("slow")}
                className={`px-4 py-2 rounded transition-colors ${
                  playbackSpeed === "slow"
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {t.vocab.slowSpeed}
              </button>
              <button
                onClick={() => setPlaybackSpeed("normal")}
                className={`px-4 py-2 rounded transition-colors ${
                  playbackSpeed === "normal"
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {t.vocab.normalSpeed}
              </button>
            </div>
          </div>

          {/* Vocabulary List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lesson.vocabulary && lesson.vocabulary.map((vocab: any, index: number) => (
              <VocabularyCard
                key={vocab.id}
                vocab={vocab}
                isPlaying={playingIndex === index}
                onPlayClick={() => setPlayingIndex(playingIndex === index ? null : index)}
                playbackSpeed={playbackSpeed}
              />
            ))}
          </div>

          <Button
            onClick={handleCompleteLesson}
            className="w-full bg-green-600 hover:bg-green-700 mt-8"
          >
            {t.lessons.lessonCompleted}
          </Button>
        </div>
      )}

      {/* Exercises Tab */}
      {activeTab === "exercises" && (
        <div className="space-y-6">
          {lesson.exercises && lesson.exercises.length > 0 ? (
            lesson.exercises.map((exercise: any) => (
              <ExerciseSection key={exercise.id} exercise={exercise} lessonId={lessonId} />
            ))
          ) : (
            <p className="text-gray-600 text-center py-8">{t.common.noData}</p>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-12 pt-8 border-t border-gray-200">
        <Button variant="outline" onClick={() => navigate("/curriculum")}>
          <ChevronLeft className="mr-2" size={18} />
          {t.common.back}
        </Button>
        <Button onClick={() => navigate("/curriculum")}>
          {t.lessons.nextLesson}
          <ChevronRight className="ml-2" size={18} />
        </Button>
      </div>
    </div>
  );
}
