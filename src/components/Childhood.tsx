import { Heart } from "lucide-react";
import Section from "./Section";

import ishakChild from "../assets/kids/ishak-child.png";
import maulidiyaChild from "../assets/kids/maulidiya-child.png";

export default function Childhood() {
  return (
    <Section
      id="childhood"
      title="These Kids Are Getting Married"
      subtitle="Once Upon a Time"
    >
      <div className="mx-auto max-w-6xl">

        {/* Description */}

        <p className="mx-auto mb-16 max-w-2xl text-center leading-8 text-gray-600">
          From two different childhoods to one beautiful future.
          What once were two little dreams will soon become one beautiful family,
          by the will of Allah.
        </p>

        {/* Photos */}

        <div className="grid items-center gap-12 md:grid-cols-[1fr_auto_1fr]">

          {/* Groom */}

          <div className="text-center">

            <div
              className="mx-auto w-72 overflow-hidden rounded-t-[180px]
                         rounded-b-3xl border-4 border-[#C8A34D] bg-white shadow-xl"
            >
              <img
                src={ishakChild}
                alt="Young Ishak"
                className="h-[360px] w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>

            <h3 className="mt-8 text-3xl font-semibold text-[#6D1F2A]">
              Ishak
            </h3>

            <p className="mt-2 uppercase tracking-[0.35em] text-[#C8A34D]">
              Groom
            </p>

          </div>

          {/* Center */}

          <div className="flex flex-col items-center">

            <Heart
              size={42}
              className="fill-[#C8A34D] text-[#C8A34D]"
            />

            <div className="my-4 h-24 w-px bg-[#C8A34D]/40 md:hidden" />

          </div>

          {/* Bride */}

          <div className="text-center">

            <div
              className="mx-auto w-72 overflow-hidden rounded-t-[180px]
                         rounded-b-3xl border-4 border-[#C8A34D] bg-white shadow-xl"
            >
              <img
                src={maulidiyaChild}
                alt="Young Maulidiya"
                className="h-[360px] w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>

            <h3 className="mt-8 text-3xl font-semibold text-[#6D1F2A]">
              Maulidiya
            </h3>

            <p className="mt-2 uppercase tracking-[0.35em] text-[#C8A34D]">
              Bride
            </p>

          </div>

        </div>

        {/* Bottom Quote */}

        <div className="mx-auto mt-20 max-w-3xl rounded-[2rem] border border-[#C8A34D]/30 bg-white px-8 py-10 text-center shadow-md">

          <p className="text-lg italic text-gray-600">
            "Every beautiful journey begins with a small step."
          </p>

          <h3 className="mt-4 text-3xl font-semibold text-[#6D1F2A]">
            These Kids Are Getting Married
          </h3>

          <div className="mx-auto my-6 h-px w-24 bg-[#C8A34D]" />

          <p className="leading-8 text-gray-600">
            Different childhoods, different stories, different paths...
            Yet Allah wrote the same destination for both of us.
            <br />
            <span className="mt-4 inline-block font-medium text-[#6D1F2A]">
              Alhamdulillah, our journey is just beginning.
            </span>
          </p>

        </div>

      </div>
    </Section>
  );
}