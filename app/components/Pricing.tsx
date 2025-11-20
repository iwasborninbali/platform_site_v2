"use client";

export default function Pricing() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
            Сколько стоит внедрение ИИ
          </h2>
          <p className="text-lg text-black/50 font-light max-w-2xl">
            Прозрачные цены. Вы платите за внедрение один раз, потом небольшую сумму за поддержку. Окупается за 2-3 месяца.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Development */}
          <div className="bg-white border-2 border-[var(--accent)]/20 p-8 rounded-lg hover:border-[var(--accent)] hover:shadow-xl transition-all relative">
            <div className="absolute -top-3 left-6 px-3 py-1 bg-[var(--accent)] text-white text-xs rounded-full">
              ⭐ Популярный выбор
            </div>
            <div className="mb-6">
              <div className="text-sm text-black/40 mb-2 uppercase tracking-wider">
                Внедрение
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-5xl font-light text-[var(--accent)]">от 50 000 ₽</div>
              </div>
              <div className="text-sm text-black/50 mt-2">Платите один раз</div>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  Анализ где ИИ может помочь вашему бизнесу
                </span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  Создание рабочего ИИ-решения
                </span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  Тестирование и доработки
                </span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  Запуск и обучение вашей команды
                </span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  <span className="text-[var(--success)] font-medium">Первый месяц поддержки бесплатно</span>
                </span>
              </div>
            </div>

            <div className="bg-[var(--accent-light)] p-4 text-xs text-[var(--accent)] font-light rounded border border-[var(--accent)]/20">
              ⚡ Срок внедрения: 2-3 недели
            </div>
          </div>

          {/* Support */}
          <div className="bg-white border border-black/5 p-8 rounded-lg hover:border-[var(--accent)]/30 hover:shadow-lg transition-all">
            <div className="mb-6">
              <div className="text-sm text-black/40 mb-2 uppercase tracking-wider">
                Ежемесячная поддержка
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-5xl font-light">8 500 – 17 000 ₽</div>
              </div>
              <div className="text-sm text-black/50 mt-2">Платите каждый месяц</div>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  ИИ работает стабильно 24/7
                </span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  Исправляю любые проблемы
                </span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  Добавляю улучшения
                </span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  Все расходы на сервера включены
                </span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-black/70 font-light">
                  Помогаю с вопросами
                </span>
              </div>
            </div>

            <div className="bg-green-50 p-4 text-xs text-[var(--success)] font-light rounded border border-green-200">
              🎁 Первый месяц бесплатно
            </div>
          </div>
        </div>

        {/* ROI Visualization */}
        <div className="bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] text-white p-8 rounded-lg mb-8">
          <h3 className="text-2xl font-light mb-6 text-center">
            Окупаемость и ROI за первый год
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur p-6 rounded text-center">
              <div className="text-sm opacity-80 mb-2">Вложения в 1-й год</div>
              <div className="text-3xl font-light">≈ 200 000 ₽</div>
              <div className="text-xs opacity-60 mt-2">Внедрение + 12 мес поддержки</div>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded text-center">
              <div className="text-sm opacity-80 mb-2">Экономия за год</div>
              <div className="text-3xl font-light text-green-300">≈ 900 000 ₽</div>
              <div className="text-xs opacity-60 mt-2">При экономии 75 тыс/мес</div>
            </div>
            <div className="bg-white/10 backdrop-blur p-6 rounded text-center">
              <div className="text-sm opacity-80 mb-2">Чистая прибыль</div>
              <div className="text-3xl font-light text-green-300">+700 000 ₽</div>
              <div className="text-xs opacity-60 mt-2">ROI: +350%</div>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute top-6 left-0 right-0 h-1 bg-white/20"></div>
            <div className="relative grid grid-cols-4 gap-4 text-center">
              <div>
                <div className="w-12 h-12 bg-white text-[var(--accent)] rounded-full flex items-center justify-center mx-auto mb-2 font-medium">
                  0
                </div>
                <div className="text-xs">Старт</div>
              </div>
              <div>
                <div className="w-12 h-12 bg-white/30 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-2 font-medium">
                  3
                </div>
                <div className="text-xs">Окупилось</div>
              </div>
              <div>
                <div className="w-12 h-12 bg-white/30 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-2 font-medium">
                  6
                </div>
                <div className="text-xs">+300k</div>
              </div>
              <div>
                <div className="w-12 h-12 bg-green-300 text-green-900 rounded-full flex items-center justify-center mx-auto mb-2 font-medium">
                  12
                </div>
                <div className="text-xs">+700k</div>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantees */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border border-[var(--success)]/20 p-6 rounded-lg text-center">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[var(--success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h4 className="font-medium mb-2">Гарантия возврата</h4>
            <p className="text-sm text-black/60 font-light">
              Если не окупится за 6 месяцев — вернем деньги
            </p>
          </div>
          <div className="bg-white border border-[var(--accent)]/20 p-6 rounded-lg text-center">
            <div className="w-16 h-16 bg-[var(--accent-light)] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-medium mb-2">Бесплатная доработка</h4>
            <p className="text-sm text-black/60 font-light">
              Первые 2 недели дорабатываем до идеала бесплатно
            </p>
          </div>
          <div className="bg-white border border-[var(--accent)]/20 p-6 rounded-lg text-center">
            <div className="w-16 h-16 bg-[var(--accent-light)] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h4 className="font-medium mb-2">Прозрачная поддержка</h4>
            <p className="text-sm text-black/60 font-light">
              Можете отказаться в любой момент без скрытых платежей
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white border-2 border-[var(--accent)]/20 p-8 rounded-lg text-center">
          <h3 className="text-2xl font-light mb-4">
            Узнайте точную стоимость для вашего случая
          </h3>
          <p className="text-black/60 text-sm font-light mb-6 max-w-2xl mx-auto">
            Каждый бизнес уникален. На бесплатной консультации я проанализирую ваши процессы и рассчитаю точную экономию и стоимость внедрения.
          </p>
          <button
            onClick={scrollToContact}
            className="px-8 py-4 bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-all transform hover:scale-105 text-base font-medium rounded shadow-lg"
          >
            Получить расчет стоимости бесплатно
          </button>
        </div>
      </div>
    </section>
  );
}

