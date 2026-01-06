import { Volume2, Play, Pause, SkipBack, SkipForward } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface AudioPlayerProps {
  src?: string;
  title?: string;
  speed?: "slow" | "normal";
}

export default function AudioPlayer({ src, title, speed = "normal" }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    (audio as any).playbackRate = speed === "slow" ? 0.75 : 1;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [speed]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (time: number) => {
    if (!time) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audioRef.current.currentTime = percent * duration;
  };

  if (!src) {
    return (
      <div className="bg-gray-100 p-4 rounded-lg text-center text-gray-600">
        لا يوجد صوت متاح
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
      <audio
        ref={audioRef}
        src={src}
      />

      {title && <p className="text-sm font-semibold text-gray-700 mb-3">{title}</p>}

      <div className="space-y-3">
        {/* Progress Bar */}
        <div
          onClick={handleProgressClick}
          className="w-full bg-gray-300 h-2 rounded-full cursor-pointer hover:h-3 transition-all"
        >
          <div
            className="bg-blue-600 h-full rounded-full transition-all"
            style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
          ></div>
        </div>

        {/* Time Display */}
        <div className="flex justify-between text-xs text-gray-600">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              if (audioRef.current) {
                audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5);
              }
            }}
          >
            <SkipBack size={16} />
          </Button>

          <Button
            size="sm"
            onClick={togglePlay}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              if (audioRef.current) {
                audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 5);
              }
            }}
          >
            <SkipForward size={16} />
          </Button>
        </div>

        {/* Speed Indicator */}
        <div className="text-center text-xs text-gray-600">
          {speed === "slow" ? "🐢 بطيء (0.75x)" : "▶️ عادي (1x)"}
        </div>
      </div>
    </div>
  );
}
