import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { Post } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { calculateVerificationStatus } from '../lib/security';

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [displayLimit, setDisplayLimit] = useState(10);
  const [hasMoreInDb, setHasMoreInDb] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const location = useLocation();

  useEffect(() => {
    // We fetch one more than the limit to check if there's actually more
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(displayLimit + 1));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newPosts: Post[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        const post = { id: doc.id, ...data } as Post;
        newPosts.push({
          ...post,
          verificationStatus: calculateVerificationStatus(post)
        });
      });
      
      if (newPosts.length > displayLimit) {
        setHasMoreInDb(true);
        setPosts(newPosts.slice(0, displayLimit));
      } else {
        setHasMoreInDb(false);
        setPosts(newPosts);
      }

      // Handle scrolling to hash if present
      if (location.hash && newPosts.length > 0) {
        setTimeout(() => {
          const id = location.hash.replace('#', '');
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Pulse effect to highlight
            element.classList.add('ring-4', 'ring-security-orange', 'ring-offset-8', 'transition-all', 'duration-1000');
            setTimeout(() => {
              element.classList.remove('ring-4', 'ring-security-orange', 'ring-offset-8');
            }, 3000);
          }
        }, 500);
      }
    }, (error) => {
      console.error("Firestore error:", error);
    });

    return () => unsubscribe();
  }, [displayLimit, location.hash]);

  if (posts.length === 0) {
    return <div className="w-full max-w-5xl mx-auto space-y-24 text-center py-20 text-secondary">Загрузка новостей... Пожалуйста, подождите.</div>;
  }

  const heroPost = posts.find(post => post.verificationStatus !== 'FAKE') || posts[0];
  const feedPosts = posts.filter(post => post.id !== heroPost?.id);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-24">
      {/* Featured / Hero Post */}
      <section id={`post-${heroPost.id}`} className="grid grid-cols-1 gap-10 scroll-mt-24">
        <div className="relative group overflow-hidden bg-surface-container-low min-h-[400px]">
          {heroPost.svgImage ? (
            <div className="w-full aspect-[21/9] [&>svg]:w-full [&>svg]:h-full [&>svg]:object-cover filter grayscale hover:grayscale-0 transition-all duration-700 opacity-90 group-hover:opacity-100 bg-zinc-900" dangerouslySetInnerHTML={{ __html: heroPost.svgImage }} />
          ) : heroPost.imageUrl ? (
            <img 
              className="w-full aspect-[21/9] object-cover filter grayscale hover:grayscale-0 transition-all duration-700 opacity-90 group-hover:opacity-100" 
              src={heroPost.imageUrl} 
              alt={heroPost.title} 
            />
          ) : (
            <div className="w-full aspect-[21/9] bg-zinc-800"></div>
          )}
          <div className="mt-10 max-w-3xl pr-4">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="bg-security-orange text-zinc-950 text-xs font-bold tracking-widest px-3 py-1 uppercase font-headline">
                {heroPost.category || 'Угроза'}
              </span>
              {heroPost.verificationStatus === 'FAKE' ? (
                <span className="flex items-center gap-1 text-red-500 text-[10px] font-bold tracking-widest uppercase bg-red-500/5 px-2 py-1 border border-red-500/20">
                  <span className="material-symbols-outlined text-[16px]">warning</span>
                  Фейк / Слух
                </span>
              ) : heroPost.verificationStatus === 'CHECKING' ? (
                <span className="flex items-center gap-1 text-security-orange text-[10px] font-bold tracking-widest uppercase bg-security-orange/5 px-2 py-1 border border-security-orange/20">
                  <span className="material-symbols-outlined text-[16px]">security</span>
                  ВЕРИФИЦИРОВАНО / МОНИТОРИНГ
                </span>
              ) : (
                <span className="flex items-center gap-1 text-emerald-500 text-[10px] font-bold tracking-widest uppercase bg-emerald-500/5 px-2 py-1 border border-emerald-500/20">
                  <span className="material-symbols-outlined text-[16px]">verified_user</span>
                  VERIFIED / FINAL
                </span>
              )}
              {heroPost.isAiTranslated && (
                <span className="flex items-center gap-1 text-secondary text-xs uppercase font-bold tracking-widest">
                  <span className="material-symbols-outlined text-[14px]">translate</span>
                  Переведено ИИ
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight font-headline text-primary mb-6 leading-[1.1]">
              {heroPost.title}
            </h1>
            <p className="text-lg text-secondary mb-8 leading-relaxed font-sans">
              {heroPost.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button 
                onClick={() => setSelectedPost(heroPost)}
                className="group inline-flex items-center gap-2 bg-zinc-950 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-security-orange transition-all"
              >
                Читать полностью
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
              </button>
              {heroPost.originalUrl && (
                <a href={heroPost.originalUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest hover:text-security-orange transition-colors">
                  Источник
                  <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Feed List */}
      <div className="space-y-16 lg:space-y-24">
        {feedPosts.map((post, index) => (
          <FeedItem key={post.id} post={post} index={index} onReadMore={() => setSelectedPost(post)} />
        ))}
      </div>

      {/* Show Full List Button */}
      {hasMoreInDb && (
        <div className="flex justify-center pt-12">
          <button 
            onClick={() => setDisplayLimit(100)}
            className="group flex items-center gap-3 bg-zinc-950 text-white px-8 py-4 font-headline text-[13px] font-bold uppercase tracking-[0.2em] hover:bg-security-orange transition-all duration-500"
          >
            Показать полный список
            <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-y-1">expand_more</span>
          </button>
        </div>
      )}

      {/* Full Post Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto relative p-8 md:p-12"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-950 transition-colors"
              >
                <span className="material-symbols-outlined text-[32px]">close</span>
              </button>

              <div className="max-w-2xl mx-auto">
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-security-orange text-white text-[10px] font-bold tracking-widest px-2 py-0.5 uppercase">
                    {selectedPost.category || 'Угроза'}
                  </span>
                  {selectedPost.verificationStatus === 'FAKE' ? (
                    <span className="flex items-center gap-1 text-red-500 text-[10px] font-bold tracking-widest uppercase">
                      <span className="material-symbols-outlined text-[16px]">warning</span>
                      Фейк / Слух
                    </span>
                  ) : selectedPost.verificationStatus === 'CHECKING' ? (
                    <span className="flex items-center gap-1 text-security-orange text-[10px] font-bold tracking-widest uppercase">
                      <span className="material-symbols-outlined text-[16px]">security</span>
                      АКТИВНЫЙ МОНИТОРИНГ
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-emerald-500 text-[10px] font-bold tracking-widest uppercase">
                      <span className="material-symbols-outlined text-[16px]">verified_user</span>
                      ВЕРИФИЦИРОВАНО
                    </span>
                  )}
                  <span className="text-zinc-400 text-[10px] font-bold tracking-widest uppercase">
                    {selectedPost.date || selectedPost.createdAt?.toDate().toLocaleDateString('ru-RU')}
                  </span>
                </div>
                
                {selectedPost.sourceLinks && selectedPost.sourceLinks.length > 0 && (
                  <div className="mb-6 flex flex-wrap gap-3">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest w-full">Источники:</span>
                    {selectedPost.sourceLinks.map((link, idx) => (
                      <a 
                        key={idx} 
                        href={link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[11px] text-security-orange hover:underline flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[14px]">link</span>
                        {new URL(link).hostname}
                      </a>
                    ))}
                  </div>
                )}

                {selectedPost.verificationNote && (
                  <div className={`mb-6 p-4 text-sm bg-zinc-50 border-l-4 ${selectedPost.isVerified === false ? 'border-red-500' : 'border-emerald-500'} italic font-headline text-zinc-600`}>
                    <span className="font-bold uppercase text-[10px] block mb-1 tracking-widest text-zinc-400">Заметка верификатора:</span>
                    {selectedPost.verificationNote}
                  </div>
                )}

                <h2 className="text-3xl md:text-5xl font-black font-headline text-zinc-950 mb-8 leading-[1.1]">
                  {selectedPost.title}
                </h2>

                <div className="prose prose-zinc max-w-none">
                  <div className="text-lg md:text-xl text-zinc-600 font-sans leading-relaxed mb-8 font-medium">
                    {selectedPost.excerpt}
                  </div>
                  <div className="text-zinc-600 font-sans leading-relaxed space-y-6 whitespace-pre-wrap">
                    {selectedPost.content || 'Полный текст новости не найден.'}
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-zinc-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  {selectedPost.originalUrl && (
                    <a 
                      href={selectedPost.originalUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-zinc-950 text-xs font-bold uppercase tracking-widest hover:text-security-orange transition-colors"
                    >
                      Читать оригинал источника
                      <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                    </a>
                  )}
                  <div className="flex items-center gap-4">
                    <button className="text-zinc-400 hover:text-zinc-950 transition-colors">
                      <span className="material-symbols-outlined">share</span>
                    </button>
                    <button className="text-zinc-400 hover:text-zinc-950 transition-colors">
                      <span className="material-symbols-outlined">bookmark_border</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FeedItem({ post, index, onReadMore }: { key?: string | number; post: Post; index: number; onReadMore: () => void }) {
  // Alternate layout pattern logic matching original HTML structure
  const isAltLayout = index % 2 === 1;

  return (
    <article id={`post-${post.id}`} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-start scroll-mt-24">
      <div className={`bg-surface-container-low overflow-hidden cursor-pointer ${isAltLayout ? 'md:order-2' : ''}`} onClick={onReadMore}>
        {post.svgImage ? (
           <div className="w-full aspect-[4/3] [&>svg]:w-full [&>svg]:h-full [&>svg]:object-cover grayscale hover:grayscale-0 transition-all duration-500 bg-zinc-900" dangerouslySetInnerHTML={{ __html: post.svgImage }} />
        ) : post.imageUrl ? (
           <img 
              className="w-full aspect-[4/3] object-cover grayscale hover:grayscale-0 transition-all duration-500" 
              src={post.imageUrl} 
              alt={post.title} 
           />
        ) : (
           <div className="w-full aspect-[4/3] bg-zinc-800"></div>
        )}
      </div>
      <div className={`${isAltLayout ? 'md:order-1' : ''}`}>
        <div className="flex items-center gap-4 mb-3">
          <span className="text-security-orange text-xs font-bold tracking-widest uppercase">{post.category || 'Угроза'}</span>
          {post.verificationStatus === 'FAKE' ? (
            <span className="flex items-center gap-1 text-red-500 text-[10px] font-bold tracking-widest uppercase bg-red-500/5 px-2 py-0.5 border border-red-500/20">
              <span className="material-symbols-outlined text-[14px]">warning</span>
              Фейк / Слух
            </span>
          ) : post.verificationStatus === 'CHECKING' ? (
            <span className="flex items-center gap-1 text-security-orange text-[10px] font-bold tracking-widest uppercase bg-security-orange/5 px-2 py-0.5 border border-security-orange/20">
              <span className="material-symbols-outlined text-[14px]">security</span>
              МОНИТОРИНГ
            </span>
          ) : (
            <span className="flex items-center gap-1 text-emerald-500 text-[10px] font-bold tracking-widest uppercase bg-emerald-500/5 px-2 py-0.5 border border-emerald-500/20">
              <span className="material-symbols-outlined text-[14px]">verified_user</span>
              FINAL
            </span>
          )}
        </div>
        <h2 className="text-2xl md:text-3xl font-semibold font-headline mb-4 text-primary leading-tight cursor-pointer hover:text-security-orange transition-colors" onClick={onReadMore}>
          {post.title}
        </h2>
        <p className="text-base text-secondary mb-6 line-clamp-3 font-sans leading-relaxed">
          {post.excerpt}
        </p>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={onReadMore}
            className="text-primary font-bold text-xs uppercase tracking-widest hover:text-security-orange transition-colors"
          >
            Подробнее
          </button>
          {post.originalUrl && (
            <a href={post.originalUrl} target="_blank" rel="noopener noreferrer" className="text-secondary font-bold text-xs uppercase tracking-widest hover:text-security-orange transition-colors flex items-center gap-1">
              Источник
              <span className="material-symbols-outlined text-[14px]">open_in_new</span>
            </a>
          )}
          {post.isAiTranslated && (
            <span className="flex items-center gap-1 text-zinc-300 text-[10px] font-bold tracking-widest uppercase">
              <span className="material-symbols-outlined text-[14px]">translate</span>
              ИИ
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
