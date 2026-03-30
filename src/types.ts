export interface Artist {
  name: string;
  image: string;
}

export interface Event {
  id: string;
  title: string;
  category: string;
  tags: string[];
  image: string;
  date: string;
  time: string;
  location: string;
  address: string;
  description: string;
  price: string;
  isLive?: boolean;
  isTrending?: boolean;
  lineup?: Artist[];
}

export type Category = 'All Events' | 'Music' | 'Food' | 'Art' | 'Tech';
