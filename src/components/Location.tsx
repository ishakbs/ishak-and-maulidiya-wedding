import { ExternalLink, MapPin } from "lucide-react";
import Section from "./Section";
import { wedding } from "../data/wedding";

export default function Location() {
  return (
    <Section
      id="location"
      title="Location"
      subtitle="How to Get There"
    >
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 text-center shadow-sm">

        <MapPin
          size={42}
          className="mx-auto text-[#C8A34D]"
        />

        <h3 className="mt-6 text-3xl text-[#6D1F2A]">
          {wedding.ceremony.venue}
        </h3>

        <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-600">
          {wedding.ceremony.address}
        </p>

        <a
          href={wedding.ceremony.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 rounded-full
                     bg-[#6D1F2A]
                     px-8 py-4
                     text-white
                     transition-all
                     duration-300
                     hover:scale-105
                     hover:bg-[#7D1F2A]"
        >
          Open Google Maps

          <ExternalLink size={18} />
        </a>

      </div>
    </Section>
  );
}