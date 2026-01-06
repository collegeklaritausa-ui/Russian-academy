import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { translations } from "@shared/translations";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { getLoginUrl } from "@/const";

export default function Header() {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Branding */}
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-blue-600">{t.platform.name}</span>
                <span className="text-xs text-gray-600">{t.platform.tagline}</span>
              </div>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/curriculum">
              <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                {t.nav.curriculum}
              </a>
            </Link>
            <Link href="/presentation">
              <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                العرض التقديمي
              </a>
            </Link>
            <Link href="/flashcards">
              <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                بطاقات تعليمية
              </a>
            </Link>
            {isAuthenticated && (
              <Link href="/progress">
                <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  {t.nav.myProgress}
                </a>
              </Link>
            )}
          </nav>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">{user?.name || user?.email}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => logout()}
                >
                  {t.nav.logout}
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={() => window.location.href = getLoginUrl()}
              >
                {t.nav.login}
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4 flex flex-col gap-4">
            <Link href="/curriculum">
              <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                {t.nav.curriculum}
              </a>
            </Link>
            <Link href="/presentation">
              <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                العرض التقديمي
              </a>
            </Link>
            <Link href="/flashcards">
              <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                بطاقات تعليمية
              </a>
            </Link>
            {isAuthenticated && (
              <Link href="/progress">
                <a className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  {t.nav.myProgress}
                </a>
              </Link>
            )}
            <div className="border-t border-gray-200 pt-4">
              {isAuthenticated ? (
                <div className="flex flex-col gap-3">
                  <span className="text-sm text-gray-600">{user?.name || user?.email}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => logout()}
                    className="w-full"
                  >
                    {t.nav.logout}
                  </Button>
                </div>
              ) : (
                <Button
                  size="sm"
                  onClick={() => window.location.href = getLoginUrl()}
                  className="w-full"
                >
                  {t.nav.login}
                </Button>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
