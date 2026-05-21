import { motion } from 'motion/react';
import { Shield, Smartphone, Truck, Lock, Zap, HardDrive, CheckCircle, ChevronDown } from 'lucide-react';

export default function PrivateClients() {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden bg-zinc-950">
        {/* Background Image / Placeholder */}
        <div className="absolute inset-0 z-0 opacity-40">
           <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>
           <img 
            src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=2000" 
            alt="Security Background" 
            className="w-full h-full object-cover grayscale"
           />
        </div>

        <div className="container mx-auto px-6 relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-[#FF8A00] text-zinc-950 text-[10px] font-black tracking-[0.2em] px-3 py-1 uppercase mb-6">
              ЭЛИТНОЕ ХОЛОДНОЕ ХРАНИЛИЩЕ
            </span>
            <h1 className="text-5xl md:text-7xl font-black font-headline tracking-tighter leading-none mb-8 text-white uppercase">
              Персональное <br />
              хранилище данных
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-xl mb-12 font-medium leading-relaxed">
              Абсолютная суверенность вашей цифровой жизни. Физическая изоляция активов в защищенном периметре.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#FF8A00] text-zinc-950 font-headline text-xs font-black uppercase tracking-widest px-10 py-5 hover:bg-white transition-all">
                Оформить доступ
              </button>
              <button className="bg-zinc-800/50 backdrop-blur-md text-white font-headline text-xs font-bold uppercase tracking-widest px-10 py-5 hover:bg-zinc-700 transition-all border border-zinc-700/50">
                Узнать больше
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="bg-white/95 border border-zinc-200 p-8 shadow-2xl max-w-xs ml-auto">
               <div className="flex justify-between items-start mb-10">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">СТАТУС БЕЗОПАСНОСТИ</span>
                  <Shield className="text-[#FF8A00]" size={16} />
               </div>
               <div className="mb-4">
                  <div className="text-5xl font-black text-zinc-950 mb-1">98.4%</div>
                  <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Цифровой суверенитет</div>
               </div>
               <div className="w-full bg-zinc-100 h-1 mb-6">
                  <div className="bg-[#FF8A00] h-full w-[98.4%]"></div>
               </div>
               <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest leading-relaxed">
                  "Максимальный уровень защиты в гражданском сегменте"*
               </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="py-24 bg-zinc-50 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] text-[#FF8A00] uppercase mb-4 block">ПРОТОКОЛ</span>
              <h2 className="text-4xl font-headline font-black uppercase tracking-tighter text-zinc-950">Как это работает</h2>
            </div>
            <p className="text-zinc-500 text-sm max-w-md md:text-right font-medium leading-relaxed">
              Трехступенчатая система физической передачи и холодного хранения ваших наиболее ценных данных.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white border border-zinc-100 p-12 relative group hover:shadow-xl transition-all h-[400px] flex flex-col">
              <span className="text-7xl font-black text-zinc-100 absolute top-8 left-12 group-hover:text-zinc-200 transition-colors">01</span>
              <div className="relative z-10 mt-20">
                <h3 className="text-xl font-headline font-black uppercase mb-6">Заказ</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-auto">
                  Конфигурация персонального хранилища и выбор параметров шифрования. Мы подготавливаем устройство в стерильной зоне.
                </p>
              </div>
              <div className="mt-auto">
                 <Smartphone className="text-zinc-950" size={24} />
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-zinc-950 border border-zinc-900 p-12 relative group hover:shadow-xl transition-all h-[400px] flex flex-col text-white">
              <span className="text-7xl font-black text-zinc-900 absolute top-8 left-12 group-hover:text-zinc-800 transition-colors">02</span>
              <div className="relative z-10 mt-20">
                <h3 className="text-xl font-headline font-black uppercase mb-6">Доставка</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Курьерская служба специального назначения передает устройство лично в руки с подтверждением биометрии.
                </p>
              </div>
              <div className="mt-auto">
                 <Truck className="text-[#FF8A00]" size={24} />
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white border border-zinc-100 p-12 relative group hover:shadow-xl transition-all h-[400px] flex flex-col">
              <span className="text-7xl font-black text-zinc-100 absolute top-8 left-12 group-hover:text-zinc-200 transition-colors">03</span>
              <div className="relative z-10 mt-20">
                <h3 className="text-xl font-headline font-black uppercase mb-6">Хранение</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Ваше устройство находится в режиме Air-Gap. Никакого подключения к сети. Полная физическая изоляция.
                </p>
              </div>
              <div className="mt-auto">
                 <Lock className="text-zinc-950" size={24} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-24 px-6 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-headline font-black uppercase tracking-tighter text-zinc-950 mb-16 leading-none">
              Ваши преимущества
            </h2>
            
            <div className="space-y-12">
               <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-zinc-100 flex items-center justify-center shrink-0">
                     <Shield className="text-zinc-950" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-widest mb-2 font-headline">Абсолютная Приватность</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Ваши данные никогда не касаются облака. Вы — единственный владелец ключей доступа.
                    </p>
                  </div>
               </div>

               <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-zinc-100 flex items-center justify-center shrink-0">
                     <Zap className="text-zinc-950" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-widest mb-2 font-headline">Физический Air-Gap</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Защита от любых сетевых атак, вирусов-вымогателей и несанкционированного доступа извне.
                    </p>
                  </div>
               </div>

               <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 bg-zinc-100 flex items-center justify-center shrink-0">
                     <CheckCircle className="text-zinc-950" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-widest mb-2 font-headline">Без подписок</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Единоразовая покупка устройства. Никаких скрытых платежей или зависимости от сервисов.
                    </p>
                  </div>
               </div>
            </div>
          </div>

          <div className="relative">
             <div className="aspect-square bg-zinc-100 p-12 lg:p-20 overflow-hidden shadow-2xl relative">
                {/* Simulated Vault Door Image Placeholder */}
                <div className="absolute inset-0 z-0">
                   <img 
                    src="https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?auto=format&fit=crop&q=80&w=1000" 
                    alt="Vault" 
                    className="w-full h-full object-cover scale-110"
                   />
                   <div className="absolute inset-0 bg-zinc-950/20"></div>
                </div>
                <div className="relative z-10 w-full h-full border-4 border-white/20 flex flex-col justify-end p-8">
                   <div className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-2 opacity-50">ЛОКАЦИЯ: ПОДЗЕМЕЛЬЕ</div>
                   <div className="text-2xl font-headline font-black text-white uppercase tracking-tighter">НУЛЕВОЙ ДОСТУП К СЕТИ</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="bg-zinc-950 py-24 text-white px-6">
        <div className="container mx-auto">
          <div className="text-center mb-24">
            <span className="text-[10px] font-black tracking-[0.4em] text-[#FF8A00] uppercase mb-4 block">СПЕЦИФИКАЦИИ</span>
            <h2 className="text-4xl font-headline font-black uppercase tracking-tight">Техническая надежность</h2>
            <div className="w-24 h-1 bg-[#FF8A00] mx-auto mt-8"></div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
            <div className="text-center group">
              <div className="text-5xl font-black font-headline mb-4 group-hover:text-[#FF8A00] transition-colors">AES-256</div>
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Шифрование данных</div>
            </div>

            <div className="text-center group">
              <div className="text-5xl font-black font-headline mb-4 group-hover:text-[#FF8A00] transition-colors">RAID 10</div>
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Дублирование систем</div>
            </div>

            <div className="text-center group">
              <div className="text-5xl font-black font-headline mb-4 group-hover:text-[#FF8A00] transition-colors">2.5M</div>
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">MTBF ЧАСОВ</div>
            </div>

            <div className="text-center group">
              <div className="text-5xl font-black font-headline mb-4 group-hover:text-[#FF8A00] transition-colors">IP67</div>
              <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Класс защиты корпуса</div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl bg-[#F9FAFB] border border-zinc-100 p-12 md:p-20 shadow-sm">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-headline font-black uppercase mb-6 tracking-tighter">Готовы обеспечить безопасность?</h2>
            <p className="text-zinc-400 text-sm font-medium">Оставьте заявку, и наш специалист свяжется с вами для подбора персональной конфигурации.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Ваше имя</label>
              <input type="text" placeholder="Александр" className="w-full bg-white border-zinc-200 border-b-2 p-4 font-bold text-zinc-950 focus:outline-none focus:border-[#FF8A00] transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Email для связи</label>
              <input type="email" placeholder="example@security.ru" className="w-full bg-white border-zinc-200 border-b-2 p-4 font-bold text-zinc-950 focus:outline-none focus:border-[#FF8A00] transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Контактный номер</label>
              <input type="tel" placeholder="+7 (___) ___ - __ - __" className="w-full bg-white border-zinc-200 border-b-2 p-4 font-bold text-zinc-950 focus:outline-none focus:border-[#FF8A00] transition-all" />
            </div>
            <div className="space-y-2 relative">
              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Объем хранилища</label>
              <div className="relative">
                <select className="w-full bg-white border-zinc-200 border-b-2 p-4 pr-10 font-bold text-zinc-950 focus:outline-none focus:border-[#FF8A00] transition-all appearance-none cursor-pointer">
                  <option>2 ТБ - Персональный Базовый</option>
                  <option>8 ТБ - Персональный Про</option>
                  <option>32 ТБ - Экстремальное Хранилище</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={20} />
              </div>
            </div>
          </div>

          <button className="w-full bg-zinc-950 text-white font-headline text-xs font-black uppercase tracking-widest py-6 hover:bg-[#FF8A00] hover:text-zinc-950 transition-all">
            Запросить консультацию
          </button>
          
          <p className="mt-8 text-center text-[9px] text-zinc-400 font-bold uppercase tracking-widest">
            Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности и регламентом безопасности BeSave.
          </p>
        </div>
      </section>
    </div>
  );
}
