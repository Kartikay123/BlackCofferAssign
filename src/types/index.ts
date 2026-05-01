export type Category = {
  id: string;
  label: string;
};

export type Story = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  authorAvatar: string;
  readTimeMin: number;
  publishedAt: string;
  views: number;
  trending?: boolean;
  featured?: boolean;
};

export type UserProfile = {
  name: string;
  handle: string;
  email: string;
  avatar: string;
  bio: string;
  stats: {
    saved: number;
    reading: number;
    following: number;
  };
};
