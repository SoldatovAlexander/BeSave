import { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, onSnapshot, getDocs, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Post } from '../types';
import { SYSTEM_STATS } from '../data';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { NewsGeneratorService } from '../services/newsGenerator';
import { calculateVerificationStatus } from '../lib/security';

const REAL_HEADLINES = [
  { title: "Утечка данных 120 тысяч клиентов российских банков", url: "https://frankmedia.ru/tag/hakery" },
  { title: "Хакеры украли более 40 млн рублей у клиентов банков РФ через NFCGate", url: "https://frankmedia.ru/tag/hakery" },
  { title: "Booking.com сообщил об утечке персональных данных клиентов", url: "https://frankmedia.ru/tag/hakery" },
  { title: "Более 200 млн пользователей Pornhub пострадали из-за утечки данных", url: "https://ru.euronews.com/tag/hacking" },
  { title: "В 2025 году объем утечек данных из компаний РФ вырос в полтора раза", url: "https://frankmedia.ru/tag/hakery" }
];

export default function Home() {
  const [news, setNews] = useState<Post[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshProgress, setRefreshProgress] = useState("");

  const handleRefreshNews = async () => {
    setIsRefreshing(true);
    setRefreshProgress("Очистка старых данных...");
    const gen = new NewsGeneratorService();
    
    try {
      // 1. Clean existing posts
      const q = query(collection(db, 'posts'));
      const snapshot = await getDocs(q);
      for (const d of snapshot.docs) {
        await deleteDoc(d.ref);
      }

      // 2. Generate new posts from real headlines
      let count = 1;
      for (const item of REAL_HEADLINES) {
        setRefreshProgress(`Генерация: ${item.title} (${count}/${REAL_HEADLINES.length})`);
        const post = await gen.generatePostFromHeadline(item.title, item.url);
        await gen.savePost(post);
        count++;
      }
      setRefreshProgress("Готово!");
      setTimeout(() => setRefreshProgress(""), 3000);
    } catch (e) {
      console.error(e);
      setRefreshProgress("Ошибка при обновлении");
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(20));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const posts: Post[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        const post = { id: doc.id, ...data } as Post;
        posts.push({
          ...post,
          verificationStatus: calculateVerificationStatus(post)
        });
      });
      setNews(posts);
    }, (error) => {
      console.error("Firestore Error: ", error);
    });
    return () => unsubscribe();
  }, []);

  const isPostFake = (post: Post) => post.verificationStatus === 'FAKE';

  const nonFakeNews = news.filter(post => !isPostFake(post));
  const fakeNews = news.filter(post => isPostFake(post));

  // Rule: Hero must not be fake
  const heroPost = nonFakeNews[0] || news[0];
  
  // Rule: Max 1 fake on home page
  const availableSideNonFake = nonFakeNews.filter(p => p.id !== heroPost?.id);
  const availableSideFake = fakeNews.filter(p => p.id !== heroPost?.id);

  let sidePosts: Post[] = [];
  if (availableSideFake.length > 0) {
    // Add 1 fake item if available
    sidePosts.push(availableSideFake[0]);
    // Fill the rest (up to 3 total) with non-fake
    sidePosts = [...sidePosts, ...availableSideNonFake.slice(0, 2)];
  } else {
    // All non-fake
    sidePosts = availableSideNonFake.slice(0, 3);
  }

  // Final check: if we have less than 3 side posts, try to fill from whatever is left
  if (sidePosts.length < 3) {
    const remaining = news.filter(p => p.id !== heroPost?.id && !sidePosts.find(s => s.id === p.id));
    sidePosts = [...sidePosts, ...remaining.slice(0, 3 - sidePosts.length)];
  }

  return (
    <div className="flex-1 w-full flex flex-col">
      {/* Hero Section */}
      <section className="bg-[#121212] mt-20 pt-20 pb-20 px-6 md:px-16 text-white overflow-hidden">
        <div className="max-w-[1700px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7 relative">

            {heroPost ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={heroPost.id}
                className="relative"
              >
                {/* Verification Status for Hero */}
                {heroPost.verificationStatus === 'FAKE' ? (
                  <div className="absolute -top-12 left-0 border-4 border-red-600 text-red-600 px-4 py-1 font-black text-xl uppercase tracking-widest rotate-[-5deg] select-none pointer-events-none z-10">
                    ФЕЙК / СЛУХ
                  </div>
                ) : heroPost.verificationStatus === 'CHECKING' ? (
                  <div className="absolute -top-10 left-0 flex items-center gap-2 bg-security-orange/20 text-security-orange px-3 py-1 border border-security-orange/30 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                    <span className="material-symbols-outlined text-[14px]">security</span>
                    ВЕРИФИЦИРОВАНО / МОНИТОРИНГ
                  </div>
                ) : (
                  <div className="absolute -top-10 left-0 flex items-center gap-2 bg-emerald-600/20 text-emerald-400 px-3 py-1 border border-emerald-600/30 text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                    <span className="material-symbols-outlined text-[14px]">verified</span>
                    VERIFIED / FINAL
                  </div>
                )}
                <Link to={`/blog#post-${heroPost.id}`}>
                  <h1 className="text-4xl md:text-6xl xl:text-7xl font-black font-headline tracking-tighter leading-[0.95] mb-8 uppercase hover:text-security-orange transition-colors cursor-pointer">
                    {heroPost.title}
                  </h1>
                </Link>
                <p className="text-lg md:text-xl text-zinc-400 max-w-xl font-sans leading-relaxed mb-12">
                  {heroPost.excerpt}
                </p>
              </motion.div>
            ) : null}
            <div className="flex items-center gap-6">
              <div className="flex gap-2">
                <button className="w-12 h-12 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 transition-colors">
                  <span className="material-symbols-outlined text-zinc-400">chevron_left</span>
                </button>
                <button className="w-12 h-12 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 transition-colors">
                  <span className="material-symbols-outlined text-zinc-400">chevron_right</span>
                </button>
              </div>
              <div className="flex-1 max-w-[200px] h-px bg-zinc-800 relative">
                <div className="absolute top-0 left-0 w-1/4 h-px bg-security-orange"></div>
              </div>
              <span className="text-[10px] font-mono text-zinc-600">01 / 04</span>
            </div>
          </div>
          
          <div className="lg:col-span-5 space-y-6">
            {sidePosts.map((item, idx) => (
              <Link to={`/blog#post-${item.id}`} key={item.id || idx} className="block">
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-zinc-900/50 border border-zinc-800/50 p-8 md:p-10 backdrop-blur-sm group cursor-pointer hover:border-zinc-600 transition-all relative"
                >
                  {/* Marker Plate for side posts */}
                  {item.verificationStatus === 'FAKE' ? (
                    <div className="absolute top-4 right-4 border-2 border-red-600 text-red-600 px-2 py-0.5 font-black text-[10px] uppercase tracking-tighter rotate-[-15deg] select-none pointer-events-none">
                      ФЕЙК / СЛУХ
                    </div>
                  ) : item.verificationStatus === 'CHECKING' ? (
                    <div className="absolute top-4 right-4 text-security-orange flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest">
                       <span className="material-symbols-outlined text-[12px]">security</span>
                       МОНИТОРИНГ
                    </div>
                  ) : (
                    <div className="absolute top-4 right-4 text-emerald-500 flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest">
                       <span className="material-symbols-outlined text-[12px]">verified</span>
                       FINAL
                    </div>
                  )}
                  
                  <div className="flex justify-between items-start mb-5">
                    <span className="text-security-orange text-[10px] font-black uppercase tracking-[0.2em]">{item.category || 'УТЕЧКА'}</span>
                    <span className="text-zinc-500 text-[11px] font-mono">
                      {item.createdAt ? 'Активно' : `${idx + 1}ч назад`}
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-headline font-bold text-zinc-100 leading-tight group-hover:text-security-orange transition-colors line-clamp-3">
                    {item.title}
                  </h3>
                </motion.div>
              </Link>
            ))}
            {news.length === 0 && Array.from({length: 3}).map((_, idx) => (
              <div key={idx} className="bg-zinc-900/50 border border-zinc-800/50 p-10 opacity-30 animate-pulse">
                <div className="h-2 w-12 bg-zinc-800 mb-6"></div>
                <div className="h-6 w-full bg-zinc-800"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro section overlapping hero slightly */}
      <section className="px-6 md:px-16 -mt-16 relative z-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-200 border border-zinc-200">
          <div className="bg-white p-12 lg:p-20 flex flex-col">
            <span className="material-symbols-outlined text-4xl mb-8 text-zinc-900">business</span>
            <h2 className="text-3xl font-black font-headline mb-6 text-zinc-950">Решения для компаний</h2>
            <p className="text-zinc-500 mb-10 leading-relaxed font-sans max-w-sm">
              Точка возврата для критических архивов, интеллектуальной собственности и резервных копий корпоративных сетей в полной изоляции.
            </p>
            <div className="mt-auto">
              <button className="bg-zinc-950 text-white px-8 py-4 text-xs font-bold uppercase tracking-widest flex items-center gap-3 hover:bg-security-orange transition-all">
                Хранилища для компаний
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="bg-white p-12 lg:p-20 flex flex-col">
            <span className="material-symbols-outlined text-4xl mb-8 text-zinc-900">verified_user</span>
            <h2 className="text-3xl font-black font-headline mb-6 text-zinc-950">Решения для частных лиц</h2>
            <p className="text-zinc-500 mb-10 leading-relaxed font-sans max-w-sm">
              Защита личных цифровых активов, крипто-ключей и важных документов. Ваш личный "черный ящик" в физическом мире.
            </p>
            <div className="mt-auto">
              <button className="border-2 border-zinc-200 text-zinc-950 px-8 py-4 text-xs font-bold uppercase tracking-widest flex items-center gap-3 hover:border-zinc-950 transition-all">
                Личное хранилище
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-zinc-50 border-y border-zinc-100 flex items-center justify-center">
        <div className="flex flex-wrap gap-8 md:gap-20 justify-center">
          <div className="flex items-center gap-3 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
             <span className="material-symbols-outlined text-zinc-600">verified</span>
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">Сертификация ISO 27001</span>
          </div>
          <div className="flex items-center gap-3 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
             <span className="material-symbols-outlined text-zinc-600">shield</span>
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">Гарантия физической безопасности</span>
          </div>
          <div className="flex items-center gap-3 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
             <span className="material-symbols-outlined text-zinc-600">lock_open</span>
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">Шифрование AES-256</span>
          </div>
        </div>
      </section>

      {/* Architecture Design */}
      <section className="py-24 md:py-40 px-6 md:px-16 overflow-hidden">
        <div className="max-w-[1400px] mx-auto relative">
           <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[20vw] font-black text-zinc-100 select-none z-0">03</div>
           <div className="relative z-10 max-w-2xl">
             <h2 className="text-4xl md:text-6xl font-black font-headline text-zinc-950 mb-10 leading-[1.1]">
               Холодное хранение данных под защитой: Архитектура безопасности
             </h2>
             <p className="text-zinc-500 text-lg leading-relaxed max-w-lg mb-20 font-sans">
               Мы исключили программные ошибки и хакерские атаки, внедрив физический контроль над каждым байтом информации.
             </p>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <div>
                 <div className="w-12 h-12 bg-zinc-100 flex items-center justify-center mb-6">
                   <span className="material-symbols-outlined text-zinc-400">air</span>
                 </div>
                 <h4 className="font-bold font-headline mb-4 text-zinc-950">Полный офлайн</h4>
                 <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                   Ваши данные хранятся на носителях, которые не имеют физического подключения к интернету или внутренним сетям.
                 </p>
                 <div className="mt-6 h-1 w-10 bg-security-orange/30"></div>
               </div>
               <div>
                 <div className="w-12 h-12 bg-zinc-100 flex items-center justify-center mb-6">
                   <span className="material-symbols-outlined text-zinc-400">local_shipping</span>
                 </div>
                 <h4 className="font-bold font-headline mb-4 text-zinc-950">Физическая доставка</h4>
                 <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                   Доступ к данным осуществляется только через защищенную курьерскую службу или личное посещение хранилища.
                 </p>
                 <div className="mt-6 h-1 w-10 bg-security-orange/30"></div>
               </div>
               <div>
                 <div className="w-12 h-12 bg-zinc-100 flex items-center justify-center mb-6">
                   <span className="material-symbols-outlined text-zinc-400">fingerprint</span>
                 </div>
                 <h4 className="font-bold font-headline mb-4 text-zinc-950">Стойкая аутентификация</h4>
                 <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                   Многофакторная аутентификация в физическом мире. И надежное шифрование ключей.
                 </p>
                 <div className="mt-6 h-1 w-10 bg-security-orange/30"></div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Realtime Status / Integrity */}
      <section className="py-24 bg-[#E0E4ED] px-6 md:px-16">
        <div className="max-w-[1200px] mx-auto bg-white p-12 md:p-20 flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1">
             <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-security-orange animate-pulse"></div>
                <span className="text-security-orange text-[9px] uppercase tracking-widest font-black">Статус системы</span>
             </div>
             <h2 className="text-4xl font-headline font-black text-zinc-950 mb-12">
               Система холодного хранения в реальном времени
             </h2>
             <div className="space-y-6">
               <div className="flex items-center gap-4 bg-zinc-50 p-6 border-l-4 border-security-orange">
                  <span className="material-symbols-outlined text-zinc-400">database</span>
                  <div>
                    <div className="text-[10px] text-zinc-400 uppercase font-black tracking-widest">Хранимые активы</div>
                    <div className="text-xl font-bold font-headline text-zinc-950">{SYSTEM_STATS.storedAssets}</div>
                  </div>
               </div>
               <div className="flex items-center gap-4 bg-zinc-50 p-6 border-l-4 border-zinc-200">
                  <span className="material-symbols-outlined text-zinc-400">near_me</span>
                  <div>
                    <div className="text-[10px] text-zinc-400 uppercase font-black tracking-widest">Локации узлов</div>
                    <div className="text-xl font-bold font-headline text-zinc-950">{SYSTEM_STATS.nodeLocations}</div>
                  </div>
               </div>
               
               <button 
                onClick={handleRefreshNews}
                disabled={isRefreshing}
                className="w-full mt-6 flex items-center justify-center gap-3 bg-zinc-950 text-white font-headline text-[11px] font-bold uppercase tracking-widest py-4 hover:bg-security-orange transition-all disabled:opacity-50"
               >
                 {isRefreshing ? (
                   <span className="material-symbols-outlined animate-spin">sync</span>
                 ) : (
                   <span className="material-symbols-outlined">refresh</span>
                 )}
                 {isRefreshing ? "Идет обновление..." : "Перезагрузить новости"}
               </button>
               {refreshProgress && (
                 <div className="mt-2 text-[10px] font-mono text-zinc-400 uppercase text-center animate-pulse">
                   {refreshProgress}
                 </div>
               )}
             </div>
          </div>
          
          <div className="relative flex-shrink-0">
              <div className="w-64 h-64 md:w-80 md:h-80 border-[20px] border-zinc-100 rounded-full flex items-center justify-center relative">
                <div className="text-center">
                   <div className="text-5xl md:text-6xl font-black font-headline text-zinc-950">99.9%</div>
                   <div className="text-xs text-zinc-400 font-bold uppercase tracking-widest mt-2">Целостность</div>
                </div>
                {/* SVG Ring for indicator */}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                   <circle 
                     cx="50%" 
                     cy="50%" 
                     r="calc(50% - 10px)" 
                     fill="none" 
                     stroke="#F97316" 
                     strokeWidth="20" 
                     strokeDasharray="1000" 
                     strokeDashoffset="250"
                     className="opacity-100" 
                   />
                </svg>
             </div>
             <div className="absolute bottom-0 right-0 bg-zinc-950 text-white px-4 py-2 text-[8px] font-black uppercase tracking-widest">
                Активная защита
             </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 md:py-48 px-6 md:px-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black font-headline text-zinc-950 mb-12">
            Ваши данные заслуживают настоящего покоя.
          </h2>
          <p className="text-zinc-500 text-lg mb-16 max-w-2xl mx-auto font-sans">
            Переходите на новый стандарт безопасности, где технологии защищены самой природой физического мира.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <button className="bg-security-orange text-white px-12 py-5 font-headline font-bold text-sm uppercase tracking-widest hover:scale-105 transition-transform">
              Начать защиту сейчас
            </button>
            <div className="flex items-center gap-3 text-zinc-400 group cursor-pointer">
              <span className="material-symbols-outlined group-hover:text-zinc-950 transition-colors">support_agent</span>
              <span className="text-xs font-bold uppercase tracking-widest group-hover:text-zinc-950 transition-colors">Консультация специалиста</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
