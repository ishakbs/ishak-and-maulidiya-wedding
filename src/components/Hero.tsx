import { ChevronDown } from "lucide-react";
import { wedding } from "../data/wedding";
import heroDesktop from "../assets/hero.png";
import heroMobile from "../assets/mobile-floral-bg.png";


export default function Hero() {
  
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAF7F2] px-6"
    >
      {/* Mobile Background */}
      <img
        src={heroMobile}
        alt="Wedding background"
        className="absolute inset-0 h-full w-full object-cover md:hidden"
      />

      {/* Desktop Background */}
      <img
        src={heroDesktop}
        alt="Wedding background"
        className="absolute inset-0 hidden h-full w-full object-cover md:block"
      />
      {/* Decorative background circles */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#0F6A5B]/5 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C8A34D]/10 blur-3xl" />

      {/* Main content */}
      <div className="relative z-10 max-w-3xl text-center">
        <p className="mb-6 uppercase tracking-[0.4em] text-[#6D1F2A]">
          Wedding Invitation
        </p>

        {/* Bismillah */}

        <p className="mb-3 text-sm tracking-[0.2em] text-[#C8A34D] md:text-base">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>

        {/* Quran Verse */}

        <p
          dir="rtl"
          className="mx-auto max-w-2xl text-base leading-8 text-[#6D1F2A] md:text-xl md:leading-10"
        >
          ﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا
          لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً
          <br />
          إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ﴾
        </p>

        <p className="mb-3 mt-2 text-xs uppercase tracking-[0.25em] text-[#C8A34D]">
          Surah Ar-Rum (30:21)
        </p>

        <h1 className="text-5xl font-semibold text-[#6D1F2A] md:text-7xl">
          {wedding.groom}
        </h1>
        <h4>Putra ke-1 dari Bpk. Ibrahim Bousbia Salah dan Ibu Nadia Zouari Ahmed</h4>

        <div className="my-4 text-3xl text-[#C8A34D]">&</div>

        <h1 className="text-5xl font-semibold text-[#6D1F2A] md:text-7xl">
          {wedding.bride}
        </h1>
        <h4>Putri ke-3 dari Bpk. Achsin Santosa dan Ibu Susi Nasta</h4>

        <div className="mx-auto my-8 h-px w-28 bg-[#C8A34D]" />

        

        <p className="mt-10 text-lg tracking-[0.25em] text-[#6D1F2A]">
          {wedding.weddingDateText}
        </p>

        

        <div className="mt-16 flex justify-center">
        <ChevronDown
            size={36}
            className="animate-bounce text-[#C8A34D]"
        />
        </div>
      </div>
    </section>
  );
}
