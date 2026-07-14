import { motion } from 'motion/react';

export default function Privacy() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-white px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[10px] font-black tracking-[0.3em] text-[#FF8A00] uppercase mb-4 block">ПРАВОВАЯ ИНФОРМАЦИЯ</span>
          <h1 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter text-zinc-950 mb-12">
            Политика <br /> конфиденциальности
          </h1>
          
          <div className="prose prose-zinc max-w-none">
            <p className="text-zinc-500 leading-relaxed mb-8">
              Ваша приватность — это основа нашей философии. BeSave не собирает, не хранит и не анализирует ваши личные данные за пределами технически необходимых параметров для обеспечения работы сервиса холодного хранения.
            </p>
            <div className="h-px bg-zinc-100 w-full mb-12"></div>
            <p className="text-zinc-400 italic">Раздел находится в стадии наполнения юридической документацией.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
