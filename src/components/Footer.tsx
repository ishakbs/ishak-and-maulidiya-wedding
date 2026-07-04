import { Heart } from "lucide-react";
import { wedding } from "../data/wedding";

export default function Footer() {
  return (
    <footer className="bg-[#6D1F2A] px-6 py-20 text-white">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">

        <Heart
          size={32}
          className="fill-[#C8A34D] text-[#C8A34D]"
        />

        <h2 className="mt-8 text-4xl">
          Thank You
        </h2>

        <p className="mt-6 max-w-xl leading-8 text-white/80">
          Your presence, prayers, and blessings mean more to us than words can
          express. Thank you for celebrating this special day with us.
        </p>

        <div className="mt-12 h-px w-24 bg-[#C8A34D]" />

        <h3 className="mt-10 text-3xl">
          {wedding.groom} &amp; {wedding.bride}
        </h3>

        <p className="mt-3 tracking-[0.2em] text-[#C8A34D]">
          {wedding.weddingDateText}
        </p>

        <p className="mt-12 text-sm text-white/60">
          With love and gratitude.
        </p>

      </div>
    </footer>
  );
}