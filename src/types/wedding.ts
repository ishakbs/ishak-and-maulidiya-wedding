export interface StoryItem {
  icon: string;
  title: string;
  date: string;
  description: string;
}

export interface Venue {
  name: string;
  address: string;
  maps: string;
}

export interface Ceremony {
  date: string;
  time: string;
  venue: string;
  address: string;
  maps: string;
}


export interface Gift {
  bank: string;
  accountName: string;
  accountNumber: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface WeddingData {
  groom: string;
  bride: string;

  weddingDate: Date;
  weddingDateText: string;

  invitation: string;

  story: StoryItem[];

  ceremony: Ceremony;


  venue: Venue;

  gift: Gift;

  faq: FAQItem[];
}
