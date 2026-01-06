import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Volume2, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

interface Flashcard {
  cardId: string;
  frontRu: string;
  frontTransliteration: string;
  backAr: string;
  backRu: string;
  audioUrl?: string;
  difficulty: number;
  cardType: string;
}

interface FlashcardStudyProps {
  deck: {
    deckId: string;
    titleAr: string;
    titleRu: string;
    cardCount: number;
  };
  cards: Flashcard[];
  onComplete?: (results: any) => void;
}

export function FlashcardStudy({ deck, cards, onComplete }: FlashcardStudyProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [studyStarted, setStudyStarted] = useState(false);

  const currentCard = cards[currentIndex];
  const progress = ((currentIndex + 1) / cards.length) * 100;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleResponse = (quality: number) => {
    // Quality: 0-5 (0=complete blackout, 5=perfect response)
    const result = {
      cardId: currentCard.cardId,
      quality,
      timestamp: new Date().toISOString(),
    };

    setResults([...results, result]);

    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      // Study session complete
      if (onComplete) {
        onComplete(results);
      }
    }
  };

  const handlePlayAudio = () => {
    if (currentCard.audioUrl) {
      const audio = new Audio(currentCard.audioUrl);
      audio.play();
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setResults([]);
    setStudyStarted(false);
  };

  if (!studyStarted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <Card className="w-full max-w-md p-8 text-center shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{deck.titleRu}</h2>
          <p className="text-gray-600 mb-4">{deck.titleAr}</p>
          <div className="bg-blue-100 rounded-lg p-4 mb-6">
            <p className="text-3xl font-bold text-blue-600">{deck.cardCount}</p>
            <p className="text-gray-600">بطاقات تعليمية</p>
          </div>
          <p className="text-gray-700 mb-6">
            استعد لجلسة دراسة مكثفة باستخدام نظام التكرار المتباعد
          </p>
          <Button
            onClick={() => setStudyStarted(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            ابدأ الدراسة
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">
              {currentIndex + 1} / {cards.length}
            </span>
            <span className="text-sm font-semibold text-gray-700">
              {progress.toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Flashcard */}
        <div
          className="h-80 bg-white rounded-xl shadow-2xl cursor-pointer transform transition-all duration-500 flex items-center justify-center p-8"
          onClick={handleFlip}
          style={{
            perspective: "1000px",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          <div className="text-center">
            {!isFlipped ? (
              <div>
                <p className="text-gray-500 text-sm mb-2">الروسية</p>
                <h3 className="text-4xl font-bold text-gray-800 mb-4">
                  {currentCard.frontRu}
                </h3>
                <p className="text-lg text-gray-600 mb-4">
                  {currentCard.frontTransliteration}
                </p>
                <div className="flex justify-center gap-4">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlayAudio();
                    }}
                    className="bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    <Volume2 className="w-5 h-5 mr-2" />
                    استمع
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-gray-500 text-sm mb-2">الترجمة العربية</p>
                <h3 className="text-4xl font-bold text-blue-600 mb-4">
                  {currentCard.backAr}
                </h3>
                <p className="text-lg text-gray-600">
                  {currentCard.backRu}
                </p>
              </div>
            )}
            <p className="text-gray-400 text-xs mt-6">اضغط للقلب</p>
          </div>
        </div>

        {/* Response Buttons (SM-2 Quality Scale) */}
        {isFlipped && (
          <div className="mt-8 grid grid-cols-3 gap-2 md:grid-cols-5">
            <Button
              onClick={() => handleResponse(0)}
              className="bg-red-500 hover:bg-red-600 text-white text-xs"
            >
              نسيت تماماً
            </Button>
            <Button
              onClick={() => handleResponse(1)}
              className="bg-orange-500 hover:bg-orange-600 text-white text-xs"
            >
              صعب جداً
            </Button>
            <Button
              onClick={() => handleResponse(2)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white text-xs"
            >
              صعب
            </Button>
            <Button
              onClick={() => handleResponse(3)}
              className="bg-green-500 hover:bg-green-600 text-white text-xs"
            >
              جيد
            </Button>
            <Button
              onClick={() => handleResponse(5)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
            >
              ممتاز
            </Button>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex justify-between items-center">
          <Button
            onClick={handleReset}
            variant="outline"
            className="text-gray-700"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            إعادة تعيين
          </Button>

          <div className="flex gap-2">
            <Button
              onClick={() => {
                if (currentIndex > 0) {
                  setCurrentIndex(currentIndex - 1);
                  setIsFlipped(false);
                }
              }}
              disabled={currentIndex === 0}
              variant="outline"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => {
                if (currentIndex < cards.length - 1) {
                  setCurrentIndex(currentIndex + 1);
                  setIsFlipped(false);
                }
              }}
              disabled={currentIndex === cards.length - 1}
              variant="outline"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-8 bg-white rounded-lg p-4 shadow">
          <h4 className="font-semibold text-gray-800 mb-2">إحصائيات الجلسة</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm">البطاقات المراجعة</p>
              <p className="text-2xl font-bold text-blue-600">{results.length}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">معدل النجاح</p>
              <p className="text-2xl font-bold text-green-600">
                {results.length > 0
                  ? (
                      (results.filter((r) => r.quality >= 3).length /
                        results.length) *
                      100
                    ).toFixed(0)
                  : 0}
                %
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlashcardStudy;
