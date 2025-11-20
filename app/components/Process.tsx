export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Бесплатная консультация",
      description:
        "Я изучаю вашу компанию и нахожу где ИИ может заменить рутинную работу. Рассказываю сколько времени и денег вы сможете экономить.",
    },
    {
      number: "02",
      title: "План внедрения",
      description:
        "Описываю простым языком что именно будет делать ИИ, как это будет работать и сколько стоит. Никаких технических терминов — только конкретика.",
    },
    {
      number: "03",
      title: "Создание рабочей версии",
      description:
        "Делаю первую версию за 3-5 дней, чтобы вы могли попробовать. Вы тестируете, говорите что нужно изменить. Дорабатываю до идеала.",
    },
    {
      number: "04",
      title: "Запуск и обучение",
      description:
        "Запускаю ИИ в работу. Показываю вашей команде как пользоваться. Первую неделю внимательно слежу чтобы всё работало гладко.",
    },
    {
      number: "05",
      title: "Поддержка и улучшения",
      description:
        "ИИ работает, вы экономите. Я слежу чтобы всё работало стабильно, исправляю любые проблемы и добавляю новые возможности по вашим запросам.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-black/[0.02]">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
            Как проходит внедрение
          </h2>
          <p className="text-lg text-black/50 font-light max-w-2xl">
            От первого звонка до экономии — обычно 2-3 недели
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex gap-8 pb-12 border-b border-black/5 last:border-0"
            >
              <div className="text-4xl font-light text-black/20 min-w-[80px]">
                {step.number}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-light mb-3">{step.title}</h3>
                <p className="text-black/60 font-light">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

