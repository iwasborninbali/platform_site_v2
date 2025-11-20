"use client";

import { useState } from "react";

export default function SavingsCalculator() {
  const [employees, setEmployees] = useState(5);
  const [hoursPerWeek, setHoursPerWeek] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(500);

  const monthlySavings = employees * hoursPerWeek * 4.3 * hourlyRate;
  const yearlySavings = monthlySavings * 12;
  const investmentCost = 50000; // Начальная стоимость
  const monthlyCost = 12500; // Средняя ежемесячная поддержка
  const paybackMonths = Math.ceil(investmentCost / (monthlySavings - monthlyCost));
  const roi = Math.round(((yearlySavings - investmentCost - monthlyCost * 12) / investmentCost) * 100);

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-[var(--accent-light)] to-white">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-white border-2 border-[var(--accent)]/20 rounded-lg p-8 md:p-12 shadow-xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
              Калькулятор экономии для вашего бизнеса
            </h2>
            <p className="text-lg text-black/60 font-light">
              Узнайте сколько вы сможете экономить с ИИ каждый месяц
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Left: Inputs */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-black/60 mb-3 font-light">
                  Сколько у вас сотрудников?
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={employees}
                  onChange={(e) => setEmployees(parseInt(e.target.value))}
                  className="w-full h-2 bg-black/5 rounded-lg appearance-none cursor-pointer accent-[var(--accent)]"
                />
                <div className="flex justify-between text-sm text-black/40 mt-2">
                  <span>1</span>
                  <span className="text-2xl font-light text-black">{employees}</span>
                  <span>20</span>
                </div>
              </div>

              <div>
                <label className="block text-sm text-black/60 mb-3 font-light">
                  Сколько часов рутинной работы в неделю у каждого?
                </label>
                <input
                  type="range"
                  min="5"
                  max="40"
                  step="5"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                  className="w-full h-2 bg-black/5 rounded-lg appearance-none cursor-pointer accent-[var(--accent)]"
                />
                <div className="flex justify-between text-sm text-black/40 mt-2">
                  <span>5 ч</span>
                  <span className="text-2xl font-light text-black">{hoursPerWeek} ч</span>
                  <span>40 ч</span>
                </div>
              </div>

              <div>
                <label className="block text-sm text-black/60 mb-3 font-light">
                  Стоимость часа работы сотрудника (₽)
                </label>
                <input
                  type="range"
                  min="200"
                  max="2000"
                  step="100"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                  className="w-full h-2 bg-black/5 rounded-lg appearance-none cursor-pointer accent-[var(--accent)]"
                />
                <div className="flex justify-between text-sm text-black/40 mt-2">
                  <span>200 ₽</span>
                  <span className="text-2xl font-light text-black">{hourlyRate.toLocaleString('ru-RU')} ₽</span>
                  <span>2000 ₽</span>
                </div>
              </div>
            </div>

            {/* Right: Results */}
            <div className="bg-gradient-to-br from-[var(--accent)] to-[var(--accent-hover)] text-white p-8 rounded-lg">
              <div className="space-y-6">
                <div>
                  <div className="text-sm opacity-80 mb-2">Экономия в месяц</div>
                  <div className="text-5xl font-light mb-1">
                    {monthlySavings.toLocaleString('ru-RU')} ₽
                  </div>
                  <div className="text-xs opacity-60">
                    {yearlySavings.toLocaleString('ru-RU')} ₽ в год
                  </div>
                </div>

                <div className="border-t border-white/20 pt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs opacity-80 mb-1">Окупаемость</div>
                      <div className="text-2xl font-light">
                        {paybackMonths > 0 && paybackMonths < 24 ? `${paybackMonths} мес` : '< 1 мес'}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs opacity-80 mb-1">ROI за год</div>
                      <div className="text-2xl font-light">
                        {roi > 0 ? `+${roi}%` : 'Н/Д'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur p-4 rounded text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-lg">💡</span>
                    <div>
                      <div className="font-medium mb-1">Ваша экономия за 3 года:</div>
                      <div className="text-xl font-light">
                        {((monthlySavings - monthlyCost) * 36 - investmentCost).toLocaleString('ru-RU')} ₽
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const element = document.getElementById("contact");
                    element?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full px-8 py-4 bg-white text-[var(--accent)] hover:bg-white/90 transition-all transform hover:scale-105 text-sm font-medium rounded"
                >
                  Получить план внедрения ИИ
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center text-xs text-black/40">
            * Расчет приблизительный. Точную экономию определим после анализа вашей компании
          </div>
        </div>
      </div>
    </section>
  );
}

