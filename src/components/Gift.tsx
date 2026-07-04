import { useState } from "react";
import { Copy, Check, Landmark } from "lucide-react";
import Section from "./Section";
import { wedding } from "../data/wedding";

export default function Gift() {
  const [copied, setCopied] = useState(false);

  async function copyAccount() {
    await navigator.clipboard.writeText(
      wedding.gift.accountNumber
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <Section
      id="gift"
      title="Wedding Gift"
      subtitle="With Gratitude"
    >
      <div className="mx-auto max-w-3xl">

        <div className="rounded-[2rem] bg-white p-10 shadow-sm">

          <p className="mx-auto max-w-xl text-center leading-8 text-gray-600">
            Your presence, prayers, and blessings are the greatest gifts we
            could ever ask for.
          </p>

          <p className="mx-auto mt-6 max-w-xl text-center leading-8 text-gray-600">
            If you wish to express your love through a wedding gift,
            you may do so using the cashless payment details below.
            Thank you for your kindness and generosity.
          </p>

          <div className="mx-auto my-10 h-px w-24 bg-[#C8A34D]" />

          <div className="rounded-3xl border border-[#C8A34D]/20 bg-[#FAF7F2] p-8">

            <div className="flex items-center gap-3">

              <Landmark
                size={30}
                className="text-[#6D1F2A]"
              />

              <div>
                <h3 className="text-2xl font-semibold text-[#6D1F2A]">
                  {wedding.gift.bank}
                </h3>

                <p className="text-gray-500">
                  Bank Transfer
                </p>
              </div>

            </div>

            <div className="mt-8">

              <p className="text-sm uppercase tracking-[0.3em] text-[#C8A34D]">
                Account Name
              </p>

              <h3 className="mt-2 text-2xl text-[#6D1F2A]">
                {wedding.gift.accountName}
              </h3>

            </div>

            <div className="mt-8">

              <p className="text-sm uppercase tracking-[0.3em] text-[#C8A34D]">
                Account Number
              </p>

              <h2 className="mt-2 break-all text-4xl font-semibold tracking-widest text-[#6D1F2A]">
                {wedding.gift.accountNumber}
              </h2>

            </div>

            <button
              onClick={copyAccount}
              className="mt-10 flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#6D1F2A] py-4 text-white transition hover:bg-[#571923]"
            >
              {copied ? (
                <>
                  <Check size={20} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={20} />
                  Copy Account Number
                </>
              )}
            </button>

          </div>

        </div>

      </div>
    </Section>
  );
}