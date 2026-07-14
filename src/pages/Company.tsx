import { motion } from 'motion/react';

export default function Company() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-zinc-950 px-6 text-white">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[10px] font-black tracking-[0.3em] text-[#FF8A00] uppercase mb-4 block">О НАС</span>
          <h1 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter mb-12">
            Компания <br /> BeSave
          </h1>
          
          <div className="space-y-12">
            <p className="text-zinc-400 text-xl leading-relaxed font-medium">
              Мы создаем инструменты для абсолютного цифрового суверенитета в эпоху тотального надзора и уязвимостей.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-[#FF8A00] font-black uppercase tracking-widest text-xs mb-4">Наша миссия</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Обеспечить физическую неприкосновенность данных для частных лиц и организаций через технологии холодного хранения.
                </p>
              </div>
              <div>
                <h3 className="text-[#FF8A00] font-black uppercase tracking-widest text-xs mb-4">Наш подход</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Zero Trust Architecture. Мы не верим никому, включая самих себя, поэтому проектируем системы, где доступ есть только у владельца.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
