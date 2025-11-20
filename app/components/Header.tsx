"use client";

export default function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-black/5">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <div className="text-xl font-light tracking-tight">
              ИИ для бизнеса
            </div>
            <div className="text-xs text-black/40 mt-0.5">
              Работаем с 2020 года • 47+ компаний
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a 
              href="tel:+79999999999"
              className="flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-light">+7 (999) 999-99-99</span>
            </a>
            <button
              onClick={() => scrollToSection("services")}
              className="hover:text-[var(--accent)] transition-colors"
            >
              Что может ИИ
            </button>
            <button
              onClick={() => scrollToSection("cases")}
              className="hover:text-[var(--accent)] transition-colors"
            >
              Примеры экономии
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="hover:text-[var(--accent)] transition-colors"
            >
              Стоимость
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-6 py-2 bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-all transform hover:scale-105 rounded-sm shadow-lg"
            >
              Консультация
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

