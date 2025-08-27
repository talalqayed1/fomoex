"use client"

import { Package, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-14 md:h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="bg-orange-500 p-1.5 md:p-2 rounded-lg">
              <Package className="h-6 w-6 md:h-8 md:w-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-orange-600">fomo8</h1>
              <p className="text-xs text-gray-500 hidden sm:block">تتبع الشحنات</p>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-6">
            <a href="/" className="text-gray-700 hover:text-orange-600 font-medium text-sm">
              الرئيسية
            </a>
            <a href="#tracking" className="text-gray-700 hover:text-orange-600 font-medium text-sm">
              تتبع الشحنة
            </a>
            <a href="#companies" className="text-gray-700 hover:text-orange-600 font-medium text-sm">
              شركات الشحن
            </a>
            <a href="#contact" className="text-gray-700 hover:text-orange-600 font-medium text-sm">
              اتصل بنا
            </a>
          </nav>

          {/* Admin Access & Mobile Menu */}
          <div className="flex items-center gap-2 md:gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => (window.location.href = "/admin")}
              className="text-orange-600 border-orange-600 hover:bg-orange-50 text-xs md:text-sm px-2 md:px-3"
            >
              <User className="h-3 w-3 md:h-4 md:w-4 ml-1 md:ml-2" />
              <span className="hidden sm:inline">لوحة التحكم</span>
              <span className="sm:hidden">إدارة</span>
            </Button>

            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-3">
            <nav className="flex flex-col space-y-2">
              <a href="/" className="text-gray-700 hover:text-orange-600 font-medium text-sm py-2">
                الرئيسية
              </a>
              <a href="#tracking" className="text-gray-700 hover:text-orange-600 font-medium text-sm py-2">
                تتبع الشحنة
              </a>
              <a href="#companies" className="text-gray-700 hover:text-orange-600 font-medium text-sm py-2">
                شركات الشحن
              </a>
              <a href="#contact" className="text-gray-700 hover:text-orange-600 font-medium text-sm py-2">
                اتصل بنا
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
