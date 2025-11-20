"use client";

export default function Cases() {
  const cases = [
    {
      title: "ИИ автоматически создает юридические документы",
      problem: "Юрист тратил 15 часов в неделю на заполнение типовых договоров и актов",
      solution:
        "ИИ берет данные из системы, заполняет документы по шаблонам, проверяет на ошибки и отправляет на подпись",
      saved: "60 часов в месяц",
      savedMoney: "≈ 75 000 ₽/мес",
      payback: "Окупилось за 2 месяца",
      industry: "Юридические услуги",
      testimonial: "Раньше я тратил полдня на рутину. Теперь занимаюсь только сложными делами.",
      author: "Михаил, юрист",
      rating: 5,
    },
    {
      title: "ИИ анализирует переписки менеджеров с клиентами",
      problem: "Руководитель не понимал почему одни менеджеры продают хорошо, а другие — плохо",
      solution:
        "ИИ читает все переписки менеджеров, находит успешные паттерны общения и подсказывает что улучшить каждому менеджеру",
      saved: "Средний чек вырос на 23%",
      savedMoney: "≈ 180 000 ₽/мес доп. выручки",
      payback: "Окупилось за 1 месяц",
      industry: "E-commerce",
      testimonial: "Продажи выросли на 23% за первый месяц. Теперь вижу что работает, а что нет.",
      author: "Анна, владелица магазина",
      rating: 5,
    },
    {
      title: "ИИ собирает базы потенциальных клиентов",
      problem: "Сотрудник тратил неделю на поиск 50 контактов узкого сегмента клиентов вручную",
      solution:
        "ИИ автоматически находит компании по критериям, проверяет их деятельность, собирает контакты руководителей",
      saved: "40 часов на каждую базу",
      savedMoney: "≈ 50 000 ₽ за базу",
      payback: "Собрали 150+ контактов за неделю",
      industry: "B2B продажи",
      testimonial: "За неделю получили больше качественных контактов, чем за месяц ручной работы.",
      author: "Дмитрий, отдел продаж",
      rating: 5,
    },
    {
      title: "Система для подачи заявок на расходы с ИИ-помощником",
      problem: "Сотрудники подавали заявки на расходы в чатах. Заявки терялись, согласование затягивалось на дни",
      solution:
        "Создали систему где сотрудник заполняет заявку, ИИ проверяет правильность заполнения, отправляет руководителю, напоминает об ответе",
      saved: "Заявки обрабатываются за 2 часа вместо 3 дней",
      savedMoney: "≈ 40 000 ₽/мес",
      payback: "Окупилось за 3 месяца",
      industry: "Строительство",
      testimonial: "Больше не теряются заявки. Все прозрачно, быстро и под контролем.",
      author: "Сергей, руководитель",
      rating: 5,
    },
    {
      title: "Система учета проектов с автоматическими отчетами",
      problem: "Данные о проектах хранились в Excel. Поиск информации занимал часы, отчеты делались вручную",
      solution:
        "Создали систему где все данные о проектах в одном месте, ИИ автоматически создает отчеты и напоминает о дедлайнах",
      saved: "18 часов в неделю на отчетах",
      savedMoney: "≈ 70 000 ₽/мес",
      payback: "Окупилось за 2 месяца",
      industry: "Проектное управление",
      testimonial: "Отчеты формируются за секунды. Раньше на это уходили часы каждую неделю.",
      author: "Елена, менеджер проектов",
      rating: 5,
    },
  ];

  return (
    <section id="cases" className="py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
            Примеры реальной экономии
          </h2>
          <p className="text-lg text-black/50 font-light max-w-2xl">
            Компании уже экономят десятки тысяч рублей каждый месяц благодаря внедрению ИИ
          </p>
        </div>

        {/* Cases grid */}
        <div className="space-y-6">
          {cases.map((caseItem, index) => (
            <div
              key={index}
              className="border border-black/5 p-8 hover:border-[var(--accent)]/20 hover:shadow-xl transition-all rounded-lg bg-white"
            >
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-2xl font-light flex-1">{caseItem.title}</h3>
                <span className="px-3 py-1 bg-[var(--accent-light)] text-[var(--accent)] text-xs rounded-full border border-[var(--accent)]/20">
                  {caseItem.industry}
                </span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                  <div className="flex items-center gap-2 text-xs text-red-600 mb-3 uppercase tracking-wider font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    Проблема
                  </div>
                  <p className="text-black/70 font-light text-sm">
                    {caseItem.problem}
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-2 text-xs text-green-600 mb-3 uppercase tracking-wider font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Решение
                  </div>
                  <p className="text-black/70 font-light text-sm">
                    {caseItem.solution}
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[var(--accent-light)] to-white p-6 rounded-lg border border-[var(--accent)]/10 mb-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-xs text-black/40 mb-1">Экономия времени</div>
                    <div className="text-xl font-light text-[var(--accent)]">{caseItem.saved}</div>
                  </div>
                  <div>
                    <div className="text-xs text-black/40 mb-1">Экономия денег</div>
                    <div className="text-xl font-light text-[var(--success)]">{caseItem.savedMoney}</div>
                  </div>
                  <div>
                    <div className="text-xs text-black/40 mb-1">Результат</div>
                    <div className="text-xl font-light text-black">{caseItem.payback}</div>
                  </div>
                </div>
              </div>

              {/* Testimonial */}
              <div className="flex items-start gap-4 p-4 bg-white border-l-4 border-[var(--accent)]">
                <svg className="w-8 h-8 text-[var(--accent)]/20 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <div className="flex-1">
                  <p className="text-black/70 font-light italic mb-3">
                    "{caseItem.testimonial}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-black/60">— {caseItem.author}</div>
                    <div className="flex gap-1">
                      {[...Array(caseItem.rating)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


