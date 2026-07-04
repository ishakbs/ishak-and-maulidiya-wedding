type TimeCardProps = {
  value: number;
  label: string;
};

export default function TimeCard({
  value,
  label,
}: TimeCardProps) {
  return (
    <div className="flex w-32 flex-col items-center rounded-2xl border border-[#C8A34D]/20 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">

      <span className="text-5xl font-bold text-[#6D1F2A]">
        {String(value).padStart(2, "0")}
      </span>

      <span className="mt-3 uppercase tracking-[0.2em] text-xs text-gray-500">
        {label}
      </span>

    </div>
  );
}