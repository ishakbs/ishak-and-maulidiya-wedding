import { CalendarDays, Clock3, MapPin } from "lucide-react";
import Section from "./Section";
import { wedding } from "../data/wedding";

export default function WeddingDetails() {
  return (
    <Section
      id="details"
      title="Wedding Details"
      subtitle="Save the Date"
    >
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <CalendarDays
            className="mx-auto text-[#C8A34D]"
            size={36}
          />

          <h3 className="mt-4 text-xl text-[#6D1F2A]">
            Date
          </h3>

          <p className="mt-2 text-gray-600">
            {wedding.ceremony.date}
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <Clock3
            className="mx-auto text-[#C8A34D]"
            size={36}
          />

          <h3 className="mt-4 text-xl text-[#6D1F2A]">
            Time
          </h3>

          <p className="mt-2 text-gray-600">
            {wedding.ceremony.time}
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <MapPin
            className="mx-auto text-[#C8A34D]"
            size={36}
          />

          <h3 className="mt-4 text-xl text-[#6D1F2A]">
            Venue
          </h3>

          <p className="mt-2 text-gray-600">
            {wedding.ceremony.venue}
          </p>

          <p className="text-sm text-gray-500">
            {wedding.ceremony.address}
          </p>
        </div>

      </div>
    </Section>
  );
}