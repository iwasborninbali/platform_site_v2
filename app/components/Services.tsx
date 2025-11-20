export default function Services() {
  const tasks = [
    {
      title: "Создание документов",
      description: "ИИ автоматически заполняет договоры, акты, счета по шаблонам",
      savedTime: "15 часов в неделю",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      title: "Общение с клиентами",
      description: "ИИ отвечает на типовые вопросы, консультирует, записывает на прием",
      savedTime: "20 часов в неделю",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
    },
    {
      title: "Анализ продаж",
      description: "ИИ изучает переписки менеджеров и подсказывает как улучшить продажи",
      savedTime: "10 часов в неделю",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: "Поиск клиентов",
      description: "ИИ находит потенциальных клиентов в интернете и собирает их контакты",
      savedTime: "25 часов в неделю",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      title: "Обработка заявок",
      description: "ИИ принимает заявки от сотрудников, согласовывает, уведомляет руководителей",
      savedTime: "12 часов в неделю",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
    {
      title: "Учет и отчеты",
      description: "ИИ ведет учет проектов, финансов, автоматически создает отчеты",
      savedTime: "18 часов в неделю",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="py-20 px-6 bg-black/[0.02]">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
            Какие задачи ИИ может решать в вашем бизнесе
          </h2>
          <p className="text-lg text-black/50 font-light max-w-2xl">
            Искусственный интеллект заменяет рутинную работу, которую сейчас делают ваши сотрудники
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {tasks.map((task, index) => (
            <div
              key={index}
              className="group bg-white p-6 border border-black/5 hover:border-[var(--accent)]/30 hover:shadow-lg transition-all rounded-lg"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[var(--accent-light)] text-[var(--accent)] rounded-lg group-hover:scale-110 transition-transform">
                  {task.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-light mb-2 group-hover:text-[var(--accent)] transition-colors">
                    {task.title}
                  </h3>
                  <p className="text-black/60 mb-3 font-light text-sm">
                    {task.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-[var(--success)] bg-green-50 px-3 py-2 inline-block rounded border border-green-100">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span>Экономия: {task.savedTime}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white border border-black/5 p-8">
          <p className="text-black/60 font-light text-center">
            Я анализирую процессы в вашей компании, нахожу где ИИ может помочь и создаю решение под ключ
          </p>
        </div>
      </div>
    </section>
  );
}

