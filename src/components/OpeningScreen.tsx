interface OpeningScreenProps {
  onOpen: () => void;
}

export default function OpeningScreen({
  onOpen,
}: OpeningScreenProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAF7F2]">

      <div className="text-center">

        <p className="uppercase tracking-[0.35em] text-[#C8A34D]">
          Wedding Invitation
        </p>

        <h1 className="mt-8 text-5xl font-semibold text-[#6D1F2A]">
          Ishak
        </h1>

        <div className="my-4 text-3xl text-[#C8A34D]">
          ♥
        </div>

        <h1 className="text-5xl font-semibold text-[#6D1F2A]">
          Maulidiya
        </h1>

        <button
          onClick={onOpen}
          className="mt-12 rounded-full border border-[#6D1F2A]
                     px-8 py-4
                     transition
                     hover:bg-[#6D1F2A]
                     hover:text-white"
        >
          Open Invitation
        </button>

      </div>

    </div>
  );
}