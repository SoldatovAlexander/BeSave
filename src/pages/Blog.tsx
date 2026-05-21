import Feed from '../components/Feed';

export default function Blog() {
  return (
    <main className="flex-1 mt-20 px-6 md:px-16 w-full max-w-[1920px] mx-auto overflow-x-hidden">
      <div className="pb-24 pt-12 lg:pt-16 uppercase tracking-widest text-[11px] font-bold text-zinc-400 mb-10 flex items-center gap-4">
        <span>Материалы BeSave</span>
        <div className="h-px flex-1 bg-zinc-100"></div>
        <span>Безопасность данных</span>
      </div>
      <div className="pb-24">
        <Feed />
      </div>
    </main>
  );
}
