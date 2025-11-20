"use client";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCalculator = () => {
    const element = document.getElementById("calculator");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[var(--accent-light)] rounded-full filter blur-3xl opacity-30 -z-10"></div>
      
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-[var(--accent-light)] text-[var(--accent)] text-sm rounded-full border border-[var(--accent)]/20">
              🔥 Только в ноябре: первый месяц поддержки бесплатно
            </div>
            
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-[1.1]">
                ИИ вместо<br />
                дополнительных<br />
                <span className="text-[var(--accent)]">сотрудников</span>
              </h1>
              <p className="text-xl md:text-2xl text-black/60 font-light max-w-xl">
                Искусственный интеллект выполняет рутинную работу. 
                Вы экономите <span className="text-[var(--success)] font-medium">50-150 тыс ₽</span> каждый месяц.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToCalculator}
                className="group px-8 py-4 bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-all transform hover:scale-105 text-base font-medium rounded shadow-lg animate-pulse-glow"
              >
                <span className="flex items-center justify-center gap-2">
                  Рассчитать мою экономию
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("cases");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-4 border-2 border-[var(--accent)]/20 hover:border-[var(--accent)] hover:bg-[var(--accent-light)] transition-all text-base rounded"
              >
                Примеры экономии
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm text-black/50">
              <svg className="w-5 h-5 text-[var(--success)]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Консультация 20 минут, бесплатно</span>
            </div>
          </div>

          {/* Right: Visual/Stats */}
          <div className="space-y-6">
            {/* Before/After visualization */}
            <div className="bg-white border border-black/5 rounded-lg p-6 shadow-lg">
              <div className="text-center mb-4">
                <div className="text-sm text-black/40 uppercase tracking-wider mb-2">
                  Что меняется с ИИ
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-red-50 rounded border border-red-100">
                  <div className="text-2xl">😓</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-black/70">Без ИИ</div>
                    <div className="text-xs text-black/50">Сотрудник 8 часов в день заполняет документы</div>
                  </div>
                  <div className="text-xl font-light text-red-600">120 тыс ₽/мес</div>
                </div>

                <div className="flex justify-center">
                  <svg className="w-6 h-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                <div className="flex items-center gap-4 p-4 bg-green-50 rounded border border-green-200">
                  <div className="text-2xl">🚀</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-black/70">С ИИ</div>
                    <div className="text-xs text-black/50">ИИ делает это автоматически за минуты</div>
                  </div>
                  <div className="text-xl font-light text-green-600">8 тыс ₽/мес</div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-black/5 text-center">
                <div className="text-sm text-black/40 mb-1">Ваша экономия</div>
                <div className="text-3xl font-light text-[var(--success)]">112 000 ₽/мес</div>
              </div>
            </div>

            {/* Quick trust badges */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white border border-black/5 rounded">
                <div className="text-2xl font-light text-[var(--accent)] mb-1">47+</div>
                <div className="text-xs text-black/50">Компаний</div>
              </div>
              <div className="text-center p-4 bg-white border border-black/5 rounded">
                <div className="text-2xl font-light text-[var(--accent)] mb-1">2-3 мес</div>
                <div className="text-xs text-black/50">Окупаемость</div>
              </div>
              <div className="text-center p-4 bg-white border border-black/5 rounded">
                <div className="text-2xl font-light text-[var(--accent)] mb-1">4.9★</div>
                <div className="text-xs text-black/50">Рейтинг</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

