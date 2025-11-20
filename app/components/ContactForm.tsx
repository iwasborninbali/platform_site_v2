"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // TODO: Integrate with actual form submission service
    console.log("Form data:", formData);
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-black via-[#0a0a0a] to-[var(--accent-hover)] text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--accent)] rounded-full filter blur-3xl opacity-10"></div>
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left side - Info */}
          <div>
            <div className="inline-block px-4 py-2 bg-[var(--accent)]/20 text-[var(--accent)] text-xs rounded-full border border-[var(--accent)]/30 mb-6 animate-pulse">
              🔥 Только 3 места осталось в ноябре
            </div>
            
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">
              Узнайте где ИИ сэкономит вам деньги
            </h2>
            <p className="text-lg text-white/60 font-light mb-8">
              Оставьте заявку на бесплатную консультацию. Я изучу вашу компанию и покажу конкретные точки где ИИ может заменить рутинную работу.
            </p>

            {/* Quick contact buttons */}
            <div className="space-y-3 mb-8">
              <a
                href="https://wa.me/79999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-[#25D366] hover:bg-[#20BA5A] transition-all rounded-lg group"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <div className="flex-1">
                  <div className="text-sm font-medium">Написать в WhatsApp</div>
                  <div className="text-xs opacity-80">Ответим за 5 минут</div>
                </div>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="https://t.me/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-[#229ED9] hover:bg-[#1E8BC5] transition-all rounded-lg group"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
                </svg>
                <div className="flex-1">
                  <div className="text-sm font-medium">Написать в Telegram</div>
                  <div className="text-xs opacity-80">Быстрый ответ</div>
                </div>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>

            <div className="text-center text-sm text-white/40 mb-8">или заполните форму</div>

            <div className="space-y-4 border-t border-white/10 pt-8">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="text-sm font-medium">Консультация бесплатно</div>
                  <div className="text-xs text-white/50">20 минут, без обязательств</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="text-sm font-medium">Окупаемость 2-3 месяца</div>
                  <div className="text-xs text-white/50">ROI +350% за год</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="text-sm font-medium">Срок внедрения 2-3 недели</div>
                  <div className="text-xs text-white/50">Быстрый старт</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div>
            {submitted ? (
              <div className="bg-white/10 backdrop-blur p-8 border border-[var(--success)]/30 rounded-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[var(--success)] rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="text-2xl font-light">Спасибо!</div>
                </div>
                <p className="text-white/80 font-light mb-4">
                  Заявка принята. Я свяжусь с вами в течение <span className="text-[var(--success)] font-medium">2 часов</span> и расскажу где ИИ может помочь вашему бизнесу.
                </p>
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span>Готовьтесь к звонку, это займет ~20 минут</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur border border-white/10 p-8 rounded-lg space-y-6">
                <div className="text-center mb-6">
                  <div className="text-xl font-light mb-2">Оставьте заявку</div>
                  <div className="text-sm text-white/60">Отвечу в течение 2 часов</div>
                </div>

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-white/80 mb-2 font-medium"
                  >
                    Ваше имя *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Иван"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 focus:border-[var(--accent)] focus:bg-white/15 focus:outline-none transition-all text-white font-light placeholder:text-white/40 rounded"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm text-white/80 mb-2 font-medium"
                  >
                    Телефон или Telegram *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+7 (999) 123-45-67"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 focus:border-[var(--accent)] focus:bg-white/15 focus:outline-none transition-all text-white font-light placeholder:text-white/40 rounded"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm text-white/80 mb-2 font-medium"
                  >
                    Чем занимается ваша компания? (необязательно)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Продажа мебели, 5 сотрудников..."
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 focus:border-[var(--accent)] focus:bg-white/15 focus:outline-none transition-all text-white font-light resize-none placeholder:text-white/40 rounded"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-all transform hover:scale-105 text-base font-medium rounded shadow-lg flex items-center justify-center gap-2 group"
                >
                  <span>Получить бесплатную консультацию</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>

                <p className="text-xs text-white/40 font-light text-center">
                  Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

