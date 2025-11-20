export default function TrustBar() {
  const stats = [
    { number: "47+", label: "Компаний экономят с нами" },
    { number: "150+", label: "Внедренных ИИ-решений" },
    { number: "15 млн ₽", label: "Сэкономили клиенты в 2024" },
    { number: "4.9/5", label: "Средняя оценка клиентов" },
  ];

  const industries = [
    { name: "Юридические услуги", icon: "⚖️" },
    { name: "Медицина", icon: "🏥" },
    { name: "E-commerce", icon: "🛍️" },
    { name: "Строительство", icon: "🏗️" },
    { name: "Недвижимость", icon: "🏢" },
    { name: "Производство", icon: "🏭" },
  ];

  return (
    <section className="py-16 px-6 bg-[var(--accent-light)] border-y border-[var(--accent)]/10">
      <div className="container mx-auto max-w-5xl">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-light text-[var(--accent)] mb-1">
                {stat.number}
              </div>
              <div className="text-xs text-black/60">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Industries */}
        <div className="text-center">
          <div className="text-sm text-black/40 mb-4 uppercase tracking-wider">
            Помогаем бизнесу из разных сфер
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm border border-black/5"
              >
                <span>{industry.icon}</span>
                <span className="text-black/70 font-light">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

