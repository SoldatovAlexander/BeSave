import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="w-full mt-24 bg-zinc-50 pt-24 pb-12 border-t border-zinc-900/10">
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-12 px-6 md:px-16 max-w-[1920px] mx-auto">
        <div className="col-span-2">
          <div className="flex items-center mb-8">
            <Logo className="h-14 md:h-16 w-auto" />
          </div>
          <p className="font-headline text-[13px] leading-relaxed text-zinc-500 max-w-xs">
             Ведущий мировой эксперт в области холодного хранения цифровых активов и защиты данных.
          </p>
        </div>

        <div>
          <h5 className="font-bold text-zinc-950 mb-6 font-headline text-[13px]">Решения</h5>
          <ul className="space-y-4 font-headline text-[13px]">
            <li><Link className="text-zinc-500 hover:text-security-orange transition-all underline underline-offset-8" to="/private-clients">Личное хранилище</Link></li>
            <li><Link className="text-zinc-500 hover:text-security-orange transition-all underline underline-offset-8" to="/corporate-clients">Корпоративное хранилище</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-zinc-950 mb-6 font-headline text-[13px]">Компания</h5>
          <ul className="space-y-4 font-headline text-[13px]">
            <li><Link className="text-zinc-500 hover:text-security-orange transition-all underline underline-offset-8" to="/company">О нас</Link></li>
            <li><a className="text-zinc-500 hover:text-security-orange transition-all underline underline-offset-8" href="#">Безопасность</a></li>
            <li><a className="text-zinc-500 hover:text-security-orange transition-all underline underline-offset-8" href="#">Соответствие</a></li>
            <li><a className="text-zinc-500 hover:text-security-orange transition-all underline underline-offset-8" href="#">Контакты</a></li>
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h5 className="font-bold text-zinc-950 mb-6 font-headline text-[13px]">Конфиденциальность</h5>
          <ul className="space-y-4 font-headline text-[13px]">
            <li><Link className="text-zinc-500 hover:text-security-orange transition-all underline underline-offset-8" to="/privacy">Политика конфиденциальности</Link></li>
            <li><a className="text-zinc-500 hover:text-security-orange transition-all underline underline-offset-8" href="#">Условия использования</a></li>
            <li><a className="text-zinc-500 hover:text-security-orange transition-all underline underline-offset-8" href="#">Политика сбора и использования данных</a></li>
          </ul>
        </div>

        <div className="col-span-full pt-12 flex flex-col md:flex-row justify-between items-center text-zinc-500 border-t border-zinc-900/5 mt-12 gap-6">
          <span className="font-headline text-[13px] text-center md:text-left">© 2024 BeSave. Все данные зашифрованы.</span>
          <div className="flex gap-6">
            <span className="material-symbols-outlined text-[18px] opacity-100 hover:text-security-orange transition-colors cursor-pointer">share</span>
            <span className="material-symbols-outlined text-[18px] opacity-100 hover:text-security-orange transition-colors cursor-pointer">lock</span>
            <span className="material-symbols-outlined text-[18px] opacity-100 hover:text-security-orange transition-colors cursor-pointer">shield</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
