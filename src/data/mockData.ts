import { Category, Story, UserProfile } from '../types';

export const categories: Category[] = [
  { id: 'all', label: 'For You' },
  { id: 'business', label: 'Business' },
  { id: 'tech', label: 'Tech' },
  { id: 'politics', label: 'Politics' },
  { id: 'sports', label: 'Sports' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'health', label: 'Health' },
];

export const stories: Story[] = [
  {
    id: '1',
    title: 'Markets shrug off rate-cut delay as tech rally extends into fifth week',
    excerpt:
      'Investors brushed aside hawkish signals from the central bank, with mega-cap technology names continuing to drive index gains.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80',
    category: 'Business',
    author: 'Aditi Shah',
    authorAvatar: 'https://i.pravatar.cc/150?img=47',
    readTimeMin: 6,
    publishedAt: '2h ago',
    views: 14200,
    featured: true,
  },
  {
    id: '2',
    title: 'India bets big on semiconductor manufacturing with new $10B incentive',
    excerpt:
      'The cabinet cleared three new fab proposals as part of a sweeping push to onshore chip production.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80',
    category: 'Tech',
    author: 'Rohan Mehta',
    authorAvatar: 'https://i.pravatar.cc/150?img=12',
    readTimeMin: 4,
    publishedAt: '4h ago',
    views: 9800,
    trending: true,
  },
  {
    id: '3',
    title: 'How a small Bengaluru startup is rewriting EV battery economics',
    excerpt:
      'A new sodium-ion cell design promises to halve battery costs while keeping energy density competitive.',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&q=80',
    category: 'Tech',
    author: 'Priya Iyer',
    authorAvatar: 'https://i.pravatar.cc/150?img=32',
    readTimeMin: 7,
    publishedAt: '6h ago',
    views: 5400,
    trending: true,
  },
  {
    id: '4',
    title: 'World Cup qualifiers: India edges past Qatar in stoppage-time thriller',
    excerpt:
      'A late header from the captain sealed three crucial points in front of a sold-out home crowd.',
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=1200&q=80',
    category: 'Sports',
    author: 'Vikram Kapoor',
    authorAvatar: 'https://i.pravatar.cc/150?img=15',
    readTimeMin: 3,
    publishedAt: '8h ago',
    views: 21100,
    trending: true,
  },
  {
    id: '5',
    title: 'Parliament passes long-awaited data protection amendments',
    excerpt:
      'The bill introduces stricter consent requirements and new penalties for cross-border data transfers.',
    image: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200&q=80',
    category: 'Politics',
    author: 'Neha Banerjee',
    authorAvatar: 'https://i.pravatar.cc/150?img=49',
    readTimeMin: 5,
    publishedAt: '10h ago',
    views: 7600,
  },
  {
    id: '6',
    title: 'Box office: Indie drama outperforms blockbuster in opening weekend',
    excerpt:
      'Word-of-mouth turned a modest release into the surprise winner of the festive window.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80',
    category: 'Entertainment',
    author: 'Sana Khan',
    authorAvatar: 'https://i.pravatar.cc/150?img=23',
    readTimeMin: 4,
    publishedAt: '12h ago',
    views: 4300,
  },
  {
    id: '7',
    title: 'New study links seven-hour sleep window to lower long-term inflammation',
    excerpt:
      'Researchers tracked 14,000 adults over a decade to identify the sleep duration sweet spot.',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1200&q=80',
    category: 'Health',
    author: 'Dr. Kavya Nair',
    authorAvatar: 'https://i.pravatar.cc/150?img=44',
    readTimeMin: 6,
    publishedAt: '1d ago',
    views: 11200,
  },
  {
    id: '8',
    title: 'Quarterly earnings: SaaS leaders post mixed results amid AI spending surge',
    excerpt:
      'Margins compressed across the board as cloud bills climb, but revenue beat expectations.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
    category: 'Business',
    author: 'Arjun Verma',
    authorAvatar: 'https://i.pravatar.cc/150?img=8',
    readTimeMin: 5,
    publishedAt: '1d ago',
    views: 6900,
  },
];

export const userProfile: UserProfile = {
  name: 'Kartikay Gupta',
  handle: '@kartikay',
  email: 'kartikay@example.com',
  avatar: 'https://i.pravatar.cc/300?img=68',
  bio: 'Product designer & news junkie. Building thoughtful interfaces.',
  stats: {
    saved: 42,
    reading: 7,
    following: 18,
  },
};
