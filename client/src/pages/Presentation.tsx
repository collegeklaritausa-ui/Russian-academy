import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { translations } from "@shared/translations";
import { Download, Share2, TrendingUp, Users, BookOpen, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const curriculumData = [
  { name: "الأبجدية", lessons: 2, exercises: 8 },
  { name: "التحيات", lessons: 2, exercises: 6 },
  { name: "الأرقام", lessons: 2, exercises: 8 },
  { name: "التاريخ", lessons: 2, exercises: 6 },
  { name: "الحياة اليومية", lessons: 2, exercises: 8 },
  { name: "القواعد", lessons: 2, exercises: 6 },
];

const learningPathData = [
  { week: "الأسبوع 1", completed: 30, inProgress: 20 },
  { week: "الأسبوع 2", completed: 50, inProgress: 30 },
  { week: "الأسبوع 3", completed: 65, inProgress: 25 },
  { week: "الأسبوع 4", completed: 80, inProgress: 15 },
  { week: "الأسبوع 5", completed: 90, inProgress: 10 },
];

const exerciseTypeData = [
  { name: "استمع وكرر", value: 35, color: "#3b82f6" },
  { name: "مطابقة", value: 25, color: "#10b981" },
  { name: "بناء جملة", value: 25, color: "#f59e0b" },
  { name: "قراءة", value: 15, color: "#8b5cf6" },
];

const skillsData = [
  { skill: "الاستماع", level: 75 },
  { skill: "النطق", level: 65 },
  { skill: "القراءة", level: 80 },
  { skill: "الكتابة", level: 55 },
  { skill: "القواعس", level: 70 },
];

export default function Presentation() {
  const t = translations;

  const handleDownload = () => {
    alert("تم تحضير الملف للتحميل");
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: t.platform.name,
        text: t.platform.subtitle,
        url: url,
      });
    } else {
      alert("رابط المشاركة: " + url);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.platform.name}</h1>
          <p className="text-xl opacity-90">{t.platform.tagline}</p>
          <p className="text-lg mt-2 opacity-85">{t.platform.subtitle}</p>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4 mt-8">
            <Button
              onClick={handleDownload}
              className="bg-white text-blue-600 hover:bg-gray-100 flex items-center gap-2"
            >
              <Download size={20} />
              تحميل التقرير
            </Button>
            <Button
              onClick={handleShare}
              variant="outline"
              className="border-white text-white hover:bg-blue-700 flex items-center gap-2"
            >
              <Share2 size={20} />
              مشاركة
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">إجمالي الدروس</p>
                <p className="text-3xl font-bold text-blue-600">12</p>
              </div>
              <BookOpen size={32} className="text-blue-200" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">التمارين</p>
                <p className="text-3xl font-bold text-green-600">48</p>
              </div>
              <Award size={32} className="text-green-200" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">المتعلمون</p>
                <p className="text-3xl font-bold text-purple-600">500+</p>
              </div>
              <Users size={32} className="text-purple-200" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">معدل النجاح</p>
                <p className="text-3xl font-bold text-orange-600">92%</p>
              </div>
              <TrendingUp size={32} className="text-orange-200" />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="space-y-12">
          {/* Curriculum Overview */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">نظرة عامة على المنهج</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={curriculumData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="lessons" fill="#3b82f6" name="الدروس" />
                <Bar dataKey="exercises" fill="#10b981" name="التمارين" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Learning Progress */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">تقدم التعلم على مدى الأسابيع</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={learningPathData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="#10b981" name="مكتمل" strokeWidth={2} />
                <Line type="monotone" dataKey="inProgress" stroke="#f59e0b" name="قيد الإنجاز" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Exercise Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">توزيع أنواع التمارين</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={exerciseTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {exerciseTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Skills Assessment */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">تقييم المهارات</h2>
              <div className="space-y-4">
                {skillsData.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">{skill.skill}</span>
                      <span className="text-blue-600 font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Features Highlight */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">المميزات الرئيسية</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-bold text-blue-600 mb-2">🎯 منهج متكامل</h3>
                <p className="text-sm text-gray-600">
                  دروس منظمة من الأساسيات إلى المستويات المتقدمة
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-bold text-green-600 mb-2">🎧 صوت أصلي</h3>
                <p className="text-sm text-gray-600">
                  استمع إلى نطق أصلي من متحدثين روسيين أصليين
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h3 className="font-bold text-purple-600 mb-2">📊 تتبع التقدم</h3>
                <p className="text-sm text-gray-600">
                  راقب تقدمك وحقق أهدافك التعليمية
                </p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <h3 className="font-bold text-orange-600 mb-2">🎮 تمارين تفاعلية</h3>
                <p className="text-sm text-gray-600">
                  استمع وكرر، مطابقة، وبناء جمل
                </p>
              </div>
            </div>
          </div>

          {/* Curriculum Content */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">محتوى المنهج</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "🔤", title: "الأبجدية السيريلية", desc: "تعلم جميع أحرف اللغة الروسية" },
                { icon: "👋", title: "التحيات والتعريف", desc: "كيفية التحية والتعريف بنفسك" },
                { icon: "🔢", title: "الأرقام والعد", desc: "الأرقام من 0 إلى 100" },
                { icon: "📅", title: "التاريخ والوقت", desc: "أيام الأسبوع والأشهر والوقت" },
                { icon: "🏠", title: "الحياة اليومية", desc: "مفردات الأسرة والمنزل والطعام" },
                { icon: "📚", title: "القواعد الأساسية", desc: "الجنس والأفعال والحالات" },
              ].map((item, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-400 transition-colors">
                  <p className="text-3xl mb-2">{item.icon}</p>
                  <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-blue-600 text-white py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            ابدأ رحلتك التعليمية الآن
          </h2>
          <p className="text-lg mb-6 opacity-90">
            انضم إلى آلاف المتعلمين الذين يتعلمون اللغة الروسية مع {t.platform.name}
          </p>
          <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg">
            ابدأ الآن
          </Button>
        </div>
      </div>
    </div>
  );
}
