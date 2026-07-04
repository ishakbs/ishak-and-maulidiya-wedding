import { useEffect, useState } from "react";
import Section from "./Section";
import { supabase } from "../lib/supabase";

type Guest = {
  id: string;
  name: string;
  attendance: string;
  message: string;
  created_at: string;
};

export default function GuestBook() {
  const [guests, setGuests] = useState<Guest[]>([]);

  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("attending");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchGuests();
  }, []);

  async function fetchGuests() {
    const { data, error } = await supabase
      .from("guestbook")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setGuests(data);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter your name.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from("guestbook")
      .insert([
        {
          name,
          attendance,
          message,
        },
      ])
      .select();

    setLoading(false);

    if (error) {
      console.error(error);
      alert("Something went wrong.");
      return;
    }

    if (data) {
      setGuests([...data, ...guests]);
    }

    setName("");
    setAttendance("attending");
    setMessage("");
  }

  return (
    <Section
      id="guestbook"
      title="Guest Book"
      subtitle="Leave Your Wishes"
    >
      <div className="mx-auto max-w-3xl">

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="mb-12 rounded-3xl bg-white p-8 shadow-sm"
        >
          <h3 className="mb-6 text-2xl font-semibold text-[#6D1F2A]">
            Send Your Wishes
          </h3>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-5 w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-[#6D1F2A]"
          />

          <div className="mb-5 grid grid-cols-2 gap-4">

            <button
              type="button"
              onClick={() => setAttendance("attending")}
              className={`rounded-xl border p-4 transition ${
                attendance === "attending"
                  ? "border-[#6D1F2A] bg-[#6D1F2A] text-white"
                  : "border-gray-300"
              }`}
            >
              💍 Attending
            </button>

            <button
              type="button"
              onClick={() => setAttendance("not_attending")}
              className={`rounded-xl border p-4 transition ${
                attendance === "not_attending"
                  ? "border-[#6D1F2A] bg-[#6D1F2A] text-white"
                  : "border-gray-300"
              }`}
            >
              🌹 Unable to Attend
            </button>

          </div>

          <textarea
            rows={5}
            placeholder="Write your wishes..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mb-6 w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-[#6D1F2A]"
          />

          <button
            disabled={loading}
            className="w-full cursor-pointer rounded-full bg-[#6D1F2A] py-4 text-white transition hover:bg-[#571923] disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Wishes"}
          </button>
        </form>

        {/* GUEST LIST */}

        <div className="space-y-5">

          {guests.map((guest) => (
            <div
              key={guest.id}
              className="rounded-3xl bg-white p-6 shadow-sm"
            >
              <div className="mb-3 flex items-center justify-between">

                <h3 className="text-xl font-semibold text-[#6D1F2A]">
                  {guest.name}
                </h3>

                <span
                  className={`rounded-full px-3 py-1 text-sm ${
                    guest.attendance === "attending"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {guest.attendance === "attending"
                    ? "Attending"
                    : "Unable to Attend"}
                </span>

              </div>

              <p className="leading-7 text-gray-600">
                {guest.message}
              </p>
            </div>
          ))}

        </div>

      </div>
    </Section>
  );
}