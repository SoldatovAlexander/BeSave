import { Post, Category } from './types';

export const HERO_POST: Post = {
  id: 'hero-1',
  title: 'Архитектура нулевого доверия в эпоху квантовых вычислений',
  excerpt: 'Почему современные стандарты шифрования могут стать уязвимыми уже через десятилетие и как BeSave строит защиту будущего уже сегодня.',
  category: 'Безопасность',
  date: '14 Июня 2024',
  imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdfYs_6saJ1aWjUbxm66NrAV25zDbcssUawm94fEUjx8r8LQz0-pIfSuyFJOeRSQjSpNMDancknxOkm-AZgrMM2H2pGhKkWsYkdz0zhZyjsVfAbT1BGMw5UIwUUkV8epmxXsKcaiAQwlpuzuXFvphus7V-ljY4ytDdoEI7d5jtqLaLkX7FhOeAI6deKBEHV3UMZHyv07XbjJ__wrTTjgeSoz-C0pCI_lKRUUthl5bc7KQM9WK4KMeb2LZ1Nll7-h7lbx0Ie7tprezk',
  isAiTranslated: true,
};

export const POSTS: Post[] = [
  {
    id: 'post-1',
    title: 'Эволюция холодного хранения: От HDD до ДНК',
    excerpt: 'Глубокое погружение в физические носители данных, которые мы используем для обеспечения вечной сохранности ваших активов.',
    category: 'Технологии',
    date: '12 Июня 2024',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQkuAW2Cv63Ez1cjQrq1SKs2-Astyls0UcNFZUHoa_BOFCNtDNSPc67gHDWPXcCtxHjxsiV_Rm38DBeIps7Gld2u4RPHBC2uvI61yWt8dVCxYwF70QehDtW0_SzRu4aI-aHgnMNUF1vjTKJ1KFbK_MvFo167T9iS0b0zzf5EZl82yW1-bDIQ6MFwGex3sPUFw9rfM4NXsEu2H6n9UEIhCSMLGix3On2_NmXaHrIOb7rYpxIgkhxJXDYMPaWlflv-vxO9u8gE1ScM3_',
    isAiTranslated: true,
  },
  {
    id: 'post-2',
    title: 'Новый интерфейс управления ключами',
    excerpt: 'Мы обновили наш клиентский портал. Теперь управление мультиподписями стало еще интуитивнее и безопаснее.',
    category: 'Обновления',
    date: '08 Июня 2024',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABFV0OGDjal2hNF6rpVkkdDNzYIowDMBIFv6AnwlLpt8DF_UepyfyN670LDpr5G3n1YiOXBErZsDyPYhFaRRk_9yZGVUuZpghvaZM4KDoR_EQhP1zI8A4uU7nYVEucNpZ5xyFRbB917h2mDb-_v0celKgf-pzNapXF4Km4cygNmRaVwHxJc2pYMlcPsGgaAaTadrGeAxVcJynNWmUcjzKtyhZ6lKUjqsEBYkcdQfrDbaihUMOyQjJJwt3iy4r6hD9swu2C0N598x6p',
    isAiTranslated: true,
  },
  {
    id: 'post-3',
    title: 'Анализ угроз: Социальная инженерия 2.0',
    excerpt: 'Как злоумышленники используют дипфейки для обхода биометрической аутентификации и как этому противостоять.',
    category: 'Кибербезопасность',
    date: '01 Июня 2024',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9RuOAa4Qox_LIrhUppLhkU5CjoKik1Vi9IFibSperwLzXvPnzPyJLVwtATgzU2cCAJbdVqWzqGDtsG6or6kiiS1MvAYbEy7ilYykeU-2IRPOFCF-B39Au8638uk28Y8dTyf3SwLC2ooDjTECjorGF-sBjINJYGgwIpx1qWqVsROkTnuzl-SUSWLVZXIw5wN2ljSSJpdGD7tjb-AUTBvcALM17zb9aXK-ry8eVcDygY_kVqIoCQG4vjS5qMNLPhChws2Svuv1iB0jT',
  }
];

export const CATEGORIES: Category[] = [
  { name: 'Кибербезопасность', count: 24 },
  { name: 'Технологические разборы', count: 18 },
  { name: 'Обновления компании', count: 12 },
  { name: 'Криптография', count: 9 },
];

export const TAGS = ['#ИИ', '#ШИФРОВАНИЕ', '#БЕЗОПАСНОСТЬ', '#ПРИВАТНОСТЬ', '#БЛОКЧЕЙН'];

export const SYSTEM_STATS = {
  storedAssets: '400 Тб',
  nodeLocations: '2 защищенных хранилища',
};
