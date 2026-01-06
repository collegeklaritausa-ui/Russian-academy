import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BookOpen, Play, Search } from "lucide-react";

interface FlashcardDeck {
  deckId: string;
  titleAr: string;
  titleRu: string;
  cardCount: number;
  category: string;
}

export default function Flashcards() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDeck, setSelectedDeck] = useState<FlashcardDeck | null>(null);
  const [decks] = useState<FlashcardDeck[]>([
    {
      deckId: "deck-1",
      titleAr: "التحيات والمقدمات",
      titleRu: "Приветствия и представления",
      cardCount: 25,
      category: "Greetings",
    },
    {
      deckId: "deck-2",
      titleAr: "الأرقام والعد",
      titleRu: "Числа и счет",
      cardCount: 30,
      category: "Numbers",
    },
    {
      deckId: "deck-3",
      titleAr: "الطعام والشراب",
      titleRu: "Еда и напитки",
      cardCount: 40,
      category: "Food",
    },
    {
      deckId: "deck-4",
      titleAr: "الأسرة والعلاقات",
      titleRu: "Семья и отношения",
      cardCount: 35,
      category: "Family",
    },
    {
      deckId: "deck-5",
      titleAr: "السفر والنقل",
      titleRu: "Путешествия и транспорт",
      cardCount: 45,
      category: "Travel",
    },
    {
      deckId: "deck-6",
      titleAr: "الصحة والجسم",
      titleRu: "Здоровье и тело",
      cardCount: 38,
      category: "Health",
    },
  ]);

  const filteredDecks = decks.filter(
    (deck) =>
      deck.titleAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deck.titleRu.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deck.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            بطاقات تعليمية
          </h1>
          <p className="text-gray-600">
            ادرس المفردات والقواعس باستخدام نظام التكرار المتباعد
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="ابحث عن مجموعة بطاقات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Decks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDecks.map((deck) => (
            <Card
              key={deck.deckId}
              className="hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-6 text-white">
                <div className="flex items-start justify-between mb-4">
                  <BookOpen className="w-8 h-8 opacity-80" />
                  <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-semibold">
                    {deck.cardCount} بطاقة
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-1">{deck.titleRu}</h3>
                <p className="text-blue-100">{deck.titleAr}</p>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <p className="text-gray-600 text-sm mb-2">الفئة</p>
                  <p className="font-semibold text-gray-800">{deck.category}</p>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">التقدم</span>
                    <span className="text-sm font-semibold text-blue-600">0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: "0%" }}
                    ></div>
                  </div>
                </div>

                <Button
                  onClick={() => setSelectedDeck(deck)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  ابدأ الدراسة
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredDecks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              لم يتم العثور على مجموعات بطاقات تطابق البحث
            </p>
          </div>
        )}

        {/* Statistics */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white p-6 shadow-lg">
            <h4 className="text-gray-600 text-sm font-semibold mb-2">
              إجمالي البطاقات
            </h4>
            <p className="text-3xl font-bold text-blue-600">
              {decks.reduce((sum, deck) => sum + deck.cardCount, 0)}
            </p>
          </Card>

          <Card className="bg-white p-6 shadow-lg">
            <h4 className="text-gray-600 text-sm font-semibold mb-2">
              مجموعات البطاقات
            </h4>
            <p className="text-3xl font-bold text-green-600">{decks.length}</p>
          </Card>

          <Card className="bg-white p-6 shadow-lg">
            <h4 className="text-gray-600 text-sm font-semibold mb-2">
              معدل النجاح
            </h4>
            <p className="text-3xl font-bold text-purple-600">0%</p>
          </Card>
        </div>
      </div>

      {/* Study Modal */}
      {selectedDeck && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl bg-white rounded-lg shadow-2xl">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {selectedDeck.titleRu}
                  </h2>
                  <p className="text-gray-600">{selectedDeck.titleAr}</p>
                </div>
                <button
                  onClick={() => setSelectedDeck(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <p className="text-gray-700">
                  هذه الجلسة ستتضمن دراسة {selectedDeck.cardCount} بطاقة تعليمية
                  باستخدام نظام التكرار المتباعد (SM-2) لتحسين الحفظ طويل الأمد.
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => setSelectedDeck(null)}
                  variant="outline"
                  className="flex-1"
                >
                  إلغاء
                </Button>
                <Button
                  onClick={() => {
                    // TODO: Navigate to study page
                    setSelectedDeck(null);
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Play className="w-4 h-4 mr-2" />
                  ابدأ الآن
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
