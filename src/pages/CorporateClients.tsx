import { motion } from 'motion/react';
import { Shield, Key, Zap, Package, Server, Lock, Activity, Users, FileText, Globe } from 'lucide-react';

export default function CorporateClients() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="px-6 md:px-16 py-12 md:py-24 bg-[#F8F9FA]">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-zinc-200 text-zinc-600 text-[10px] font-bold tracking-[0.2em] px-3 py-1 uppercase mb-6">
              ХОЛОДНОЕ ХРАНЕНИЕ КОРПОРАТИВНОГО КЛАССА
            </span>
            <h1 className="text-5xl md:text-7xl font-black font-headline tracking-tighter leading-none mb-8 text-zinc-950 uppercase">
              Холодное хранение <br />
              <span className="text-zinc-800">корпоративного уровня</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 max-w-xl mb-12 font-medium leading-relaxed">
              Суверенная инфраструктура данных с полной гальванической развязкой (air-gapping). Безопасность, превосходящая банковские стандарты.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-zinc-950 text-white font-headline text-xs font-bold uppercase tracking-widest px-8 py-4 hover:bg-zinc-800 transition-all">
                ЗАПРОСИТЬ КОНСУЛЬТАЦИЮ
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
             <div className="aspect-[4/3] bg-zinc-900 overflow-hidden flex items-center justify-center relative border-[12px] border-zinc-200 shadow-2xl">
                {/* Simulated Vault Door */}
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950 opacity-50"></div>
                <div className="relative z-10 w-48 h-48 border-8 border-zinc-700 rounded-full flex items-center justify-center">
                   <div className="w-1 h-24 bg-zinc-700 rotate-0 absolute"></div>
                   <div className="w-1 h-24 bg-zinc-700 rotate-45 absolute"></div>
                   <div className="w-1 h-24 bg-zinc-700 rotate-90 absolute"></div>
                   <div className="w-1 h-24 bg-zinc-700 rotate-135 absolute"></div>
                </div>
                {/* Status Indicator */}
                <div className="absolute top-8 right-8 bg-white border border-zinc-200 p-4 shadow-lg min-w-[140px]">
                   <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full bg-orange-600"></div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-900">AIR-GAPPING (ИЗОЛЯЦИЯ)</span>
                   </div>
                   <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">АКТИВНО</div>
                </div>
                {/* Bottom Label */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2 text-orange-500">
                    <Shield size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest leading-none">СТАТУС: ЗАЩИЩЕНО TIER IV</span>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 md:px-16 py-24 bg-white">
        <div className="max-w-[1920px] mx-auto">
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-black font-headline mb-4 uppercase tracking-tight">Инфраструктура абсолютной защиты</h2>
            <div className="w-24 h-1 bg-red-600"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-12 bg-zinc-50 border border-zinc-100 group hover:border-zinc-300 transition-all">
              <div className="text-zinc-400 group-hover:text-zinc-950 transition-colors mb-8">
                <Globe size={32} strokeWidth={1} />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase font-headline">Физический Air-Gap</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Полное физическое отключение NAS от сети и электропитания на время хранения и транспортировки. Данные становятся недоступны для любых удаленных атак.
              </p>
            </div>
            <div className="p-12 bg-zinc-50 border border-zinc-100 group hover:border-zinc-300 transition-all">
              <div className="text-zinc-400 group-hover:text-zinc-950 transition-colors mb-8">
                <Key size={32} strokeWidth={1} />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase font-headline">Суверенитет ключей</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Ключи доступа хранятся исключительно у заказчика. Информация защищена от любых внутренних и внешних угроз, включая физическое изъятие.
              </p>
            </div>
            <div className="p-12 bg-zinc-50 border border-zinc-100 group hover:border-zinc-300 transition-all">
              <div className="text-zinc-400 group-hover:text-zinc-950 transition-colors mb-8">
                <Zap size={32} strokeWidth={1} />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase font-headline">Защита от EMP</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Хранилища экранированы по принципу клетки Фарадея, что защищает данные от электромагнитных импульсов любого происхождения.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NAS Section */}
      <section className="px-6 md:px-16 py-24 bg-[#EDF2F7]">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
           <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-black font-headline mb-8 uppercase tracking-tighter leading-none">
                Индивидуальные NAS-решения
              </h2>
              <p className="text-lg text-zinc-600 mb-10 leading-relaxed">
                Проектируем и внедряем кастомные модули локального хранения для корпораций. Каждое устройство оснащено аппаратным шифрованием и физическим ключом доступа.
              </p>
              <ul className="space-y-4">
                 {[
                   'Аппаратный AES-256',
                   'Биометрическая верификация',
                   'Индивидуальный дизайн корпуса'
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-sm font-bold text-zinc-800 uppercase tracking-wide">
                      <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                      {item}
                   </li>
                 ))}
              </ul>
           </div>
           <div className="order-1 lg:order-2">
              <div className="bg-[#D1D5DB] p-12 lg:p-20 rounded-lg shadow-inner flex items-center justify-center">
                 <div className="w-full max-w-md aspect-square bg-[#111827] rounded-xl shadow-2xl flex flex-col p-12 relative overflow-hidden">
                    <div className="flex gap-2 mb-auto">
                       <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                       <div className="w-1.5 h-1.5 bg-zinc-700 rounded-full"></div>
                    </div>
                    {/* Simulated drive bays */}
                    <div className="flex h-full gap-4 mt-8">
                       <div className="flex-1 border-2 border-zinc-800 rounded flex flex-col p-4 bg-zinc-900/50">
                          <div className="w-full h-1 bg-zinc-800 mb-auto"></div>
                          <div className="w-4 h-4 bg-zinc-800 self-center"></div>
                       </div>
                       <div className="flex-1 border-2 border-zinc-800 rounded flex flex-col p-4 bg-zinc-900/50">
                          <div className="w-full h-1 bg-zinc-800 mb-auto"></div>
                          <div className="w-4 h-4 bg-zinc-800 self-center"></div>
                       </div>
                    </div>
                    <div className="absolute top-12 right-12 text-[8px] text-zinc-600 uppercase font-bold tracking-widest vertical-text">
                       ИНДИВИДУАЛЬНО BeSave
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="px-6 md:px-16 py-24 bg-[#140F0D] text-white">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
           <div className="relative border border-zinc-800 p-8">
              <div className="aspect-[4/5] bg-zinc-900 relative grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
                 {/* Simulated security guard in cargo */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                 <div className="absolute bottom-12 left-12 right-12 flex flex-col items-center">
                    <div className="w-32 h-40 bg-zinc-800 border-2 border-zinc-700 mb-4 flex items-center justify-center">
                       <Users className="text-zinc-600" size={48} />
                    </div>
                    <div className="w-48 h-64 bg-zinc-700/20 backdrop-blur-md border border-white/10 rounded-t-full"></div>
                 </div>
              </div>
              {/* Corner markers */}
              <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-orange-600"></div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-orange-600"></div>
           </div>

           <div>
              <h2 className="text-4xl md:text-5xl font-black font-headline mb-8 uppercase tracking-tighter leading-none">
                Физическая охраняемая доставка
              </h2>
              <p className="text-lg text-zinc-400 mb-12 leading-relaxed">
                Для передачи критически важных данных и ключей доступа мы используем бронированные курьерские службы и сопровождение вооруженной охраны. Ваша информация никогда не попадает в публичные сети.
              </p>
              
              <div className="grid grid-cols-2 gap-12">
                 <div>
                    <div className="text-4xl font-black text-orange-500 mb-2">100%</div>
                    <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">ОФФЛАЙН ПЕРЕДАЧА</div>
                 </div>
                 <div>
                    <div className="text-4xl font-black text-orange-500 mb-2">Dual</div>
                    <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">ПРОТОКОЛ ХРАНЕНИЯ</div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Reliability Section */}
      <section className="px-6 md:px-16 py-24 bg-[#F1F4F9]">
        <div className="max-w-[1920px] mx-auto">
           <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-black font-headline mb-4 uppercase tracking-tight">Корпоративная надежность</h2>
              <p className="text-zinc-500 text-sm max-w-2xl mx-auto">
                Мы гарантируем доступность ваших данных и их неизменность на протяжении десятилетий.
              </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-12 flex gap-8 items-start border border-zinc-100">
                 <div className="bg-orange-50 p-4 shrink-0">
                    <Activity className="text-orange-600" size={24} />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold mb-3 uppercase font-headline">SLA 99.9%</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Юридически закрепленные гарантии времени отклика и доступности физических носителей в случае экстренного восстановления.
                    </p>
                 </div>
              </div>
              <div className="bg-white p-12 flex gap-8 items-start border border-zinc-100">
                 <div className="bg-zinc-100 p-4 shrink-0">
                    <Server className="text-zinc-600" size={24} />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold mb-3 uppercase font-headline">Бесконечное масштабирование</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      Архитектура "Vault-as-a-Service" позволяет расширять объем хранилища горизонтально без остановки рабочих процессов.
                    </p>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24">
              {[
                { icon: Package, title: 'Избыточность', desc: 'Тройное резервирование данных в географически удаленных локациях.' },
                { icon: Globe, title: 'Шифрование HW', desc: 'Собственные чипы шифрования, исключающие уязвимости на уровне ОС.' },
                { icon: Lock, title: 'Охрана 24/7', desc: 'Многоуровневый физический контроль доступа и биометрия.' },
                { icon: FileText, title: 'Аудит логов', desc: 'Неизменяемая история всех операций доступа к данным.' }
              ].map((feature, i) => (
                <div key={i} className="text-center md:text-left">
                   <div className="text-zinc-950 mb-4 flex justify-center md:justify-start">
                      <feature.icon size={20} />
                   </div>
                   <h4 className="text-xs font-black uppercase tracking-widest mb-3">{feature.title}</h4>
                   <p className="text-[10px] uppercase text-zinc-500 font-bold leading-relaxed tracking-wider">
                      {feature.desc}
                   </p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Certifications Bar */}
      <section className="px-6 md:px-16 py-12 border-y border-zinc-100 bg-zinc-50">
        <div className="max-w-[1920px] mx-auto flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-40">
           <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-950">СЕРТИФИЦИРОВАНО В 2024:</span>
           <div className="flex flex-wrap gap-4 text-[9px] font-bold uppercase tracking-widest">
              <div className="border border-zinc-400 px-4 py-2">ISO/IEC 27001</div>
              <div className="border border-zinc-400 px-4 py-2">SOC 2 TYPE II</div>
              <div className="border border-zinc-400 px-4 py-2">СООТВЕТСТВИЕ GDPR</div>
              <div className="border border-zinc-400 px-4 py-2">БЕЗОПАСНОСТЬ HIPAA</div>
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-16 py-24 md:py-32 bg-[#E1E7F1]">
        <div className="max-w-4xl mx-auto text-center">
           <h2 className="text-4xl md:text-6xl font-black font-headline mb-8 uppercase tracking-tighter leading-none">
             Готовы обеспечить бескомпромиссную безопасность?
           </h2>
           <p className="text-lg text-zinc-600 mb-12">
             Наши эксперты помогут разработать индивидуальный план холодного хранения для вашей корпорации.
           </p>
           
           <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
              <input 
                type="email" 
                placeholder="Ваша корпоративная почта" 
                className="flex-1 bg-white border-2 border-zinc-200 px-6 py-4 font-bold text-zinc-950 focus:outline-none focus:border-zinc-400 transition-all"
              />
              <button className="bg-zinc-950 text-white font-headline text-xs font-bold uppercase tracking-widest px-10 py-5 hover:bg-zinc-800 transition-all shrink-0">
                ПОЛУЧИТЬ ПРЕДЛОЖЕНИЕ
              </button>
           </div>
        </div>
      </section>
    </div>
  );
}
