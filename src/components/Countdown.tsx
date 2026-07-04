import Section from "./Section";
import TimeCard from "./TimeCard";
import { wedding } from "../data/wedding";
import useCountdown from "../hooks/useCountdown";

export default function Countdown() {
  const { days, hours, minutes, seconds } = useCountdown(
    wedding.weddingDate
  );

  return (
    <Section
      id="countdown"
      title="Until the wedding day"
      subtitle="Counting Down"
    >
      <div className="flex flex-wrap justify-center gap-10">

        <TimeCard value={days} label="Days" />
        <TimeCard value={hours} label="Hours" />
        <TimeCard value={minutes} label="Minutes" />
        <TimeCard value={seconds} label="Seconds" />

      </div>
    </Section>
  );
}