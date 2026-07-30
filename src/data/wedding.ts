import type { WeddingData } from "../types/wedding";
export const wedding: WeddingData = {
  groom: "Ishak",
  bride: "Maulidiya",

  weddingDate: new Date("2026-08-16T07:00:00+07:00"),
  weddingDateText: "Sunday, 16 August 2026",

  invitation:
    "Together with our beloved families, we joyfully invite you to celebrate our wedding and share this unforgettable moment with us.",

  story: [
  {
    icon: "❤️",
    title: "First Meeting",
    date: "January 2024",
    description: "",
  },
  {
    icon: "💍",
    title: "Engagement",
    date: "02 October 2025",
    description: "",
  },
  {
    icon: "🤍",
    title: "Wedding Day",
    date: "16 August 2026",
    description: "",
  },
],

ceremony: {
  date: "Sunday, 16 August 2026",
  time: "Aqad 9:00 AM WIB", "Reception 11:00 AM WIB",

  venue: "GOR Gramapuri Persada",

  address:
    "Sukajaya, Kec. Cibitung, Kabupaten Bekasi, Jawa Barat 17520, Indonesia",

  maps: "https://maps.app.goo.gl/mfMrapdj6bRamj87A",
},

  venue: {
    name: "",
    address: "",
    maps: "",
  },

  gift: {
  bank: "Bank Central Asia (BCA)",
  accountName: "Maulidiya Akbari",
  accountNumber: "3431778821",
},

  faq: [],
};
