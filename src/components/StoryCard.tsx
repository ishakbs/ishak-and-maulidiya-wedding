type StoryCardProps = {
  icon: string;
  title: string;
  date: string;
  description: string;
};

export default function StoryCard({
  icon,
  title,
  date,
  description,
}: StoryCardProps) {
  return (
    <div
      className="
        rounded-3xl
        border border-[#C8A34D]/20
        bg-white
        p-8
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      <div className="text-4xl">{icon}</div>

      <h3 className="mt-6 text-2xl text-[#6D1F2A]">
        {title}
      </h3>

      <p className="mt-2 uppercase tracking-[0.2em] text-sm text-[#C8A34D]">
        {date}
      </p>

      <p className="mt-6 leading-8 text-gray-600">
        {description}
      </p>
    </div>
  );
}