import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, CheckCircle2, ShieldCheck, Box, QrCode, 
  Truck, Calculator, MessageCircle, Phone, Mail, Instagram, Youtube 
} from 'lucide-react';
import { ServiceItem, Review, ContactFormState } from './types';

// --- Constants & Data ---

const SERVICES: ServiceItem[] = [
  {
    title: "Лёгкий старт",
    price: "2 490 ₽",
    description: "Регистрация в Честном Знаке, GS1 Rus, Настройка КриптоПро, ЭДО."
  },
  {
    title: "Сопровождение",
    price: "от 9 990 ₽",
    description: "Настройка ЧЗ под ключ, Работа с УПД, Выпуск кодов, Исправление ошибок."
  },
  {
    title: "Выпуск кодов",
    price: "от 1.50 ₽ / код",
    description: "Заказ Data Matrix, Создание карточек, Ввод в оборот."
  },
  {
    title: "Аутсорсинг и SOS",
    price: "от 990 ₽",
    description: "Разовые отгрузки, Списание, Продление КриптоПро, Исправление ошибок."
  }
];

const REVIEWS: Review[] = [
  {
    author: "Мария В. (Селлер WB)",
    text: "Срочно нужно было промаркировать партию платьев... Mark Safe сделали коды за 3 часа. Товар приняли на склад без вопросов."
  },
  {
    author: "Алексей (Импорт)",
    text: "Раньше мучались сами... Передали всё на аутсорсинг. За месяц сэкономили кучу времени."
  },
  {
    author: "ООО «Текстиль-Про»",
    text: "Заказывали полную настройку под ключ... Техподдержка всегда на связи."
  }
];

const TAGS = [
  "Одежда", "Обувь", "Постельное белье", "Вода", "Кухонный текстиль", 
  "БАДы", "Игрушки", "Духи", "Бытовая химия", "Шины", 
  "Моторные масла", "Спортпит", "Фотоаппараты"
];

// --- Components ---

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Категории", href: "#categories" },
    { name: "Услуги", href: "#services" },
    { name: "Калькулятор", href: "#calculator" },
    { name: "Отзывы", href: "#testimonials" },
    { name: "Контакты", href: "#footer" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="absolute inset-0 bg-white/80 backdrop-blur-md border-b border-white/20 shadow-sm" />
      <div className="container mx-auto px-4 py-4 relative flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#FACC15] rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-300">
            <ShieldCheck className="text-[#4C1D95]" size={24} />
          </div>
          <span className="font-['Montserrat'] font-bold text-xl text-[#0F172A] tracking-tight">
            Mark <span className="text-[#4C1D95]">Safe</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-[#4C1D95] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <a 
          href="#lead_form"
          className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-[#FACC15] text-[#0F172A] font-semibold hover:bg-[#FACC15] hover:text-[#4C1D95] transition-all duration-300 shadow-sm hover:shadow-md"
        >
          Получить консультацию
        </a>

        {/* Mobile Toggle */}
        <button onClick={toggleMenu} className="md:hidden p-2 text-slate-700">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden relative"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-slate-700 py-2 border-b border-slate-50 last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#lead_form"
                onClick={() => setIsOpen(false)}
                className="mt-2 w-full text-center py-3 rounded-xl bg-[#FACC15] text-[#4C1D95] font-bold shadow-md"
              >
                Получить консультацию
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const FloatingIcon: React.FC<{ icon: React.ReactNode; delay: number; x: number; y: number }> = ({ icon, delay, x, y }) => {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
      transition={{ 
        duration: 4, 
        repeat: Infinity, 
        delay: delay,
        ease: "easeInOut" 
      }}
      className="absolute hidden lg:flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-[8px_8px_16px_rgba(76,29,149,0.15)] text-[#4C1D95] z-10"
      style={{ top: `${y}%`, left: `${x}%` }}
    >
      {icon}
    </motion.div>
  );
};

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex items-center justify-center min-h-[90vh]">
      {/* Parallax Background Blobs */}
      <motion.div style={{ y: y1 }} className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#FACC15]/20 rounded-full blur-3xl -z-10" />
      <motion.div style={{ y: y2 }} className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-[#4C1D95]/10 rounded-full blur-3xl -z-10" />
      
      {/* Floating 3D Icons (Claymorphism Style) */}
      <FloatingIcon icon={<Box size={32} />} delay={0} x={15} y={20} />
      <FloatingIcon icon={<QrCode size={32} />} delay={1} x={80} y={15} />
      <FloatingIcon icon={<Truck size={32} />} delay={2} x={10} y={60} />
      <FloatingIcon icon={<ShieldCheck size={32} />} delay={1.5} x={85} y={55} />

      <div className="container mx-auto px-4 text-center relative z-20 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-sm border border-[#4C1D95]/10 text-[#4C1D95] font-semibold text-sm mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#FACC15] animate-pulse" />
            Ваш удаленный отдел сопровождения
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#0F172A] leading-[1.1] mb-6 tracking-tight">
            Маркировка <span className="text-[#FACC15] whitespace-nowrap drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.15)]">«Честный Знак»</span> <br/> под ключ
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Возьмем на себя все процессы: от выпуска кодов до отчетов в Честный Знак. Полный цикл работ для селлеров и производителей.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#calculator"
              className="w-full sm:w-auto px-8 py-4 bg-[#FACC15] text-[#0F172A] rounded-xl font-bold text-lg hover:bg-[#ffe066] hover:shadow-[0_10px_20px_rgba(250,204,21,0.3)] transition-all transform hover:-translate-y-1"
            >
              Рассчитать стоимость
            </a>
            <a 
              href="#lead_form"
              className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-[#0F172A] rounded-xl font-bold text-lg hover:border-[#FACC15] hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
              Получить консультацию
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TagCloud: React.FC = () => {
  return (
    <section id="categories" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 mb-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">Работаем со всеми категориями</h2>
        <div className="w-20 h-1.5 bg-[#FACC15] mx-auto rounded-full" />
      </div>
      
      {/* Infinite scrolling marquee effect */}
      <div className="flex overflow-hidden relative w-full after:content-[''] after:absolute after:top-0 after:left-0 after:w-20 after:h-full after:bg-gradient-to-r after:from-white after:to-transparent after:z-10 before:content-[''] before:absolute before:top-0 before:right-0 before:w-20 before:h-full before:bg-gradient-to-l before:from-white before:to-transparent before:z-10">
        <motion.div 
          className="flex gap-4 py-4 whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        >
          {[...TAGS, ...TAGS, ...TAGS].map((tag, i) => (
            <div 
              key={`${tag}-${i}`}
              className="px-6 py-3 bg-slate-50 border border-slate-100 rounded-full text-slate-600 font-medium text-lg hover:border-[#FACC15] hover:text-[#4C1D95] hover:bg-white hover:shadow-md transition-all cursor-default"
            >
              {tag}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-[#4C1D95] font-bold tracking-wider uppercase text-sm">Наши услуги</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#0F172A] mt-2 mb-6">Комплексный подход</h2>
        </div>

        {/* Desktop Grid / Mobile Carousel */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 md:grid md:grid-cols-4 md:gap-6 md:pb-0 no-scrollbar px-4 md:px-0 -mx-4 md:mx-0">
          {SERVICES.map((service, index) => (
            <div 
              key={index}
              className="min-w-[85vw] md:min-w-0 snap-center"
            >
              <div className="h-full bg-white/80 backdrop-blur-md border border-white/50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-2 group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#FACC15] to-[#fde047] rounded-2xl flex items-center justify-center mb-6 shadow-inner text-[#4C1D95]">
                  {index === 0 && <CheckCircle2 size={28} />}
                  {index === 1 && <ShieldCheck size={28} />}
                  {index === 2 && <QrCode size={28} />}
                  {index === 3 && <Truck size={28} />}
                </div>
                
                <h3 className="text-xl font-bold text-[#0F172A] mb-2">{service.title}</h3>
                <div className="text-[#4C1D95] font-bold text-2xl mb-4">{service.price}</div>
                <p className="text-slate-600 leading-relaxed mb-6 flex-grow">{service.description}</p>
                
                <a href="#lead_form" className="w-full py-3 rounded-xl border border-slate-200 text-center font-semibold text-slate-700 group-hover:bg-[#4C1D95] group-hover:text-white group-hover:border-[#4C1D95] transition-colors">
                  Выбрать
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CalculatorSection: React.FC = () => {
  const [count, setCount] = useState<number | ''>(500);
  const [result, setResult] = useState<string>('0');
  const [perItem, setPerItem] = useState<string>('0');

  useEffect(() => {
    if (count === '' || count < 0) {
      setResult('0');
      setPerItem('0');
      return;
    }

    let total = 0;
    let pricePer = 0;

    if (count <= 100) {
      total = 1000;
      pricePer = total / count; // Just for display logic, though fixed price
    } else if (count <= 500) {
      total = count * 10;
      pricePer = 10;
    } else if (count <= 2000) {
      total = count * 6;
      pricePer = 6;
    } else if (count <= 7000) {
      total = count * 5;
      pricePer = 5;
    } else if (count <= 20000) {
      total = count * 3;
      pricePer = 3;
    } else if (count <= 50000) {
      total = count * 2;
      pricePer = 2;
    } else if (count <= 100000) {
      total = count * 1.5;
      pricePer = 1.5;
    } else {
      setResult('Индивидуально');
      setPerItem('Индивидуально');
      return;
    }

    setResult(total.toLocaleString('ru-RU'));
    setPerItem(pricePer.toFixed(2));
  }, [count]);

  return (
    <section id="calculator" className="py-24 relative">
      <div className="absolute inset-0 bg-[#4C1D95] skew-y-3 transform origin-bottom-right z-0" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <Calculator className="text-[#FACC15]" size={32} />
              <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A]">Рассчитать стоимость</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <label className="block text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Количество кодов</label>
                <input 
                  type="number" 
                  value={count}
                  onChange={(e) => setCount(e.target.value === '' ? '' : parseInt(e.target.value))}
                  className="w-full px-6 py-4 text-3xl font-bold text-[#0F172A] bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-[#FACC15] focus:outline-none focus:ring-4 focus:ring-[#FACC15]/20 transition-all placeholder:text-slate-300"
                  placeholder="0"
                  min="0"
                />
                
                <div className="mt-8 space-y-3">
                  <div className="flex justify-between text-sm text-slate-500 pb-2 border-b border-slate-100">
                    <span>101 - 500 шт</span>
                    <span className="font-semibold text-[#0F172A]">10 ₽/шт</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-500 pb-2 border-b border-slate-100">
                    <span>501 - 2000 шт</span>
                    <span className="font-semibold text-[#0F172A]">6 ₽/шт</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-500 pb-2 border-b border-slate-100">
                    <span>2001 - 7000 шт</span>
                    <span className="font-semibold text-[#0F172A]">5 ₽/шт</span>
                  </div>
                   <div className="text-xs text-slate-400 pt-2">
                    * До 100 кодов — фиксированная стоимость 1000 ₽
                  </div>
                </div>
              </div>

              <div className="bg-[#F8FAFC] rounded-2xl p-8 flex flex-col justify-between border border-slate-100">
                <div>
                  <div className="text-slate-500 font-medium mb-1">Итоговая стоимость</div>
                  <div className="text-5xl font-extrabold text-[#4C1D95] tracking-tight">
                    {result} {result !== 'Индивидуально' && '₽'}
                  </div>
                  {result !== 'Индивидуально' && (
                    <div className="mt-2 inline-block px-3 py-1 bg-[#FACC15]/20 text-[#854d0e] rounded-lg text-sm font-semibold">
                      ~ {perItem} ₽ за код
                    </div>
                  )}
                </div>

                <a 
                  href="https://t.me/marksafe_team" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 w-full flex items-center justify-center gap-3 bg-[#0088cc] text-white py-4 rounded-xl font-bold hover:bg-[#0077b5] transition-colors shadow-lg shadow-[#0088cc]/30"
                >
                  <MessageCircle size={20} />
                  Заказать расчет в Telegram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-[#0F172A] text-center mb-16">
          Что говорят клиенты
        </h2>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 md:grid md:grid-cols-3 md:pb-0 no-scrollbar px-4 md:px-0 -mx-4 md:mx-0">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="min-w-[85vw] md:min-w-0 snap-center h-full">
              <div className="clay-card p-8 h-full flex flex-col relative">
                <div className="absolute -top-4 -left-2 text-6xl text-[#FACC15] opacity-50 font-serif leading-none">“</div>
                <p className="text-slate-700 italic mb-6 relative z-10 leading-relaxed">
                  {review.text}
                </p>
                <div className="mt-auto flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#4C1D95] to-[#7c3aed] flex items-center justify-center text-white font-bold text-sm">
                    {review.author[0]}
                  </div>
                  <div>
                    <div className="font-bold text-[#0F172A] text-sm">{review.author}</div>
                    <div className="flex text-[#FACC15] gap-0.5 mt-0.5">
                      {[1,2,3,4,5].map(i => <div key={i} className="w-3 h-3 fill-current">★</div>)}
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
};

const LeadForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormState>({ name: '', phone: '', comment: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate Supabase Edge Function Call
    // In production: await fetch('https://project.supabase.co/functions/v1/send-telegram', ...)
    
    setTimeout(() => {
      console.log("Simulating sending to Telegram...", {
        token: "8230768212:AAGNtmX949ZwuVZbUfmXaSXC1KO-OAzE0qQ", // Only for demo context from prompt
        chatId: "8436076109",
        data: formData
      });
      setStatus('success');
      setFormData({ name: '', phone: '', comment: '' });
    }, 1500);
  };

  return (
    <section id="lead_form" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#0F172A]">Остались вопросы?</h2>
            <p className="text-slate-600 mt-2">Заполните форму, и мы свяжемся с вами в Telegram или WhatsApp</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Имя</label>
                <input 
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#4C1D95] focus:ring-2 focus:ring-[#4C1D95]/20 outline-none transition-all"
                  placeholder="Иван Иванов"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Телефон</label>
                <input 
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#4C1D95] focus:ring-2 focus:ring-[#4C1D95]/20 outline-none transition-all"
                  placeholder="+7 (999) 000-00-00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Комментарий (необязательно)</label>
                <textarea 
                  rows={3}
                  value={formData.comment}
                  onChange={e => setFormData({...formData, comment: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-[#4C1D95] focus:ring-2 focus:ring-[#4C1D95]/20 outline-none transition-all"
                  placeholder="Какой товар нужно маркировать?"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              className={`w-full mt-6 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2
                ${status === 'success' ? 'bg-green-500 text-white' : 'bg-[#FACC15] text-[#0F172A] hover:bg-[#eab308] hover:shadow-lg'}
                ${status === 'loading' ? 'opacity-75 cursor-wait' : ''}
              `}
            >
              {status === 'loading' && <span className="animate-spin text-xl">↻</span>}
              {status === 'success' ? 'Заявка отправлена!' : 'Отправить заявку'}
            </button>
            <div className="mt-4 text-center text-xs text-slate-400">
              Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F172A] text-white py-16 border-t border-slate-800" id="footer">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#FACC15] rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-[#4C1D95]" size={20} />
              </div>
              <span className="font-['Montserrat'] font-bold text-xl tracking-tight">
                Mark <span className="text-[#FACC15]">Safe</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Профессиональное сопровождение маркировки «Честный Знак» для вашего бизнеса.
            </p>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-bold text-lg mb-6">Контакты</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:marksafe.team@yandex.ru" className="flex items-center gap-3 text-slate-300 hover:text-[#FACC15] transition-colors">
                  <Mail size={18} /> marksafe.team@yandex.ru
                </a>
              </li>
              <li>
                <a href="tel:+79581119404" className="flex items-center gap-3 text-slate-300 hover:text-[#FACC15] transition-colors">
                  <Phone size={18} /> +7 (958) 111-94-04
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-bold text-lg mb-6">Мы в соцсетях</h4>
            <div className="flex gap-4">
              <a href="https://t.me/marksafe_team" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#0088cc] transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#C13584] transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#FF0000] transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          © 2026 Mark Safe. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <TagCloud />
        <Services />
        <CalculatorSection />
        <Testimonials />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}