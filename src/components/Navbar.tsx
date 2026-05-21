import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-[100] bg-white/90 backdrop-blur-sm border-b border-zinc-900/10 ease-out duration-200">
      <div className="flex justify-between items-center px-6 md:px-16 py-4 w-full max-w-[1920px] mx-auto">
        <div className="flex items-center">
          <Link to="/">
            <Logo className="h-12 md:h-14 w-auto" />
          </Link>
        </div>
        <div className="flex items-center gap-6 md:gap-10">
          <div className="hidden md:flex items-center gap-8 font-headline tracking-tight font-medium text-sm">
            <Link className="text-zinc-500 hover:text-zinc-950 transition-colors duration-300" to="/">Главная</Link>
            <Link className="text-zinc-500 hover:text-zinc-950 transition-colors duration-300" to="/private-clients">Частным клиентам</Link>
            <Link className="text-zinc-500 hover:text-zinc-950 transition-colors duration-300" to="/corporate-clients">Корпоративным клиентам</Link>
            <Link className="text-zinc-950 border-b border-zinc-900 pb-1 hover:text-zinc-950 transition-colors duration-300" to="/blog">Блог</Link>
          </div>
          <button className="bg-primary text-surface-container-lowest px-6 py-2 text-xs font-bold tracking-wider uppercase rounded hover:bg-zinc-800 transition-colors shrink-0">
            Защитить данные
          </button>
        </div>
      </div>
    </nav>
  );
}
