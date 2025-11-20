import Hero from "./components/Hero";
import Services from "./components/Services";
import Cases from "./components/Cases";
import Pricing from "./components/Pricing";
import Process from "./components/Process";
import ContactForm from "./components/ContactForm";
import Header from "./components/Header";
import TrustBar from "./components/TrustBar";
import SavingsCalculator from "./components/SavingsCalculator";
import StickyWhatsApp from "./components/StickyWhatsApp";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Cases />
        <SavingsCalculator />
        <Pricing />
        <Process />
        <ContactForm />
      </main>
      <footer className="border-t border-black/5 py-12 bg-black/[0.02]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-lg font-light mb-4">ИИ для бизнеса</div>
              <p className="text-sm text-black/60 font-light">
                Помогаем компаниям экономить 50-150 тыс ₽ в месяц с помощью внедрения ИИ
              </p>
            </div>
            <div>
              <div className="text-sm font-medium mb-4 text-black/60">Контакты</div>
              <div className="space-y-2 text-sm text-black/70">
                <div>
                  <a href="tel:+79999999999" className="hover:text-[var(--accent)] transition-colors">
                    +7 (999) 999-99-99
                  </a>
                </div>
                <div>
                  <a href="https://wa.me/79999999999" className="hover:text-[var(--accent)] transition-colors">
                    WhatsApp
                  </a>
                </div>
                <div>
                  <a href="https://t.me/yourusername" className="hover:text-[var(--accent)] transition-colors">
                    Telegram
                  </a>
                </div>
              </div>
            </div>
            <div>
              <div className="text-sm font-medium mb-4 text-black/60">Гарантии</div>
              <ul className="space-y-2 text-sm text-black/70">
                <li>✓ Гарантия возврата за 6 мес</li>
                <li>✓ Первый месяц поддержки бесплатно</li>
                <li>✓ Бесплатные доработки 2 недели</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-black/5 pt-8 text-center text-sm text-black/40">
            © {new Date().getFullYear()} Внедрение ИИ в бизнес. Все права защищены
          </div>
        </div>
      </footer>
      <StickyWhatsApp />
    </div>
  );
}
