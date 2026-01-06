import { Volume2, Play, Pause } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface VocabularyCardProps {
  vocab: {
    id: number;
    russian: string;
    transliteration: string;
    arabicTranslation: string;
    audioUrl?: string;
  };
  isPlaying: boolean;
  onPlayClick: () => void;
  playbackSpeed: "slow" | "normal";
}

export default function VocabularyCard({
  vocab,
  isPlaying,
  onPlayClick,
  playbackSpeed,
}: VocabularyCardProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      (audioRef.current as any).playbackRate = playbackSpeed === "slow" ? 0.75 : 1;
    }
  }, [playbackSpeed]);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
      {/* Russian Word */}
      <div className="mb-4">
        <p className="text-sm text-gray-500 mb-1">الروسية</p>
        <p className="text-3xl font-bold text-blue-600">{vocab.russian}</p>
      </div>

      {/* Transliteration */}
      <div className="mb-4 p-3 bg-blue-50 rounded">
        <p className="text-sm text-gray-500 mb-1">النطق اللاتيني</p>
        <p className="text-lg font-semibold text-gray-800">{vocab.transliteration}</p>
      </div>

      {/* Arabic Translation */}
      <div className="mb-6 p-3 bg-green-50 rounded">
        <p className="text-sm text-gray-500 mb-1">العربية</p>
        <p className="text-lg font-semibold text-gray-800">{vocab.arabicTranslation}</p>
      </div>

      {/* Audio Player */}
      <div className="flex items-center gap-2">
        <Button
          onClick={onPlayClick}
          size="sm"
          className="flex-1 bg-blue-600 hover:bg-blue-700"
        >
          {isPlaying ? (
            <>
              <Pause size={18} className="mr-2" />
              إيقاف
            </>
          ) : (
            <>
              <Volume2 size={18} className="mr-2" />
              استمع
            </>
          )}
        </Button>
        <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded">
          {playbackSpeed === "slow" ? "بطيء" : "عادي"}
        </span>
      </div>

      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={vocab.audioUrl}
        onEnded={() => onPlayClick()}
      />
    </div>
  );
}
