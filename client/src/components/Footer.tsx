import { translations } from "@shared/translations";

export default function Footer() {
  const t = translations;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold mb-4">{t.platform.name}</h3>
            <p className="text-sm text-gray-400">{t.platform.tagline}</p>
            <p className="text-sm text-gray-400 mt-2">{t.platform.subtitle}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">{t.nav.curriculum}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/curriculum" className="text-gray-400 hover:text-white transition-colors">
                  {t.lessons.title}
                </a>
              </li>
              <li>
                <a href="/curriculum" className="text-gray-400 hover:text-white transition-colors">
                  {t.alphabet.title}
                </a>
              </li>
              <li>
                <a href="/curriculum" className="text-gray-400 hover:text-white transition-colors">
                  {t.greetings.title}
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-4">المساعدة</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  اتصل بنا
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  سياسة الخصوصية
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              © {currentYear} {t.platform.name} - {t.platform.tagline}
            </p>
            <p className="text-sm text-gray-400 mt-4 md:mt-0">
              جميع الحقوق محفوظة © {currentYear}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
