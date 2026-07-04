import Section from "./Section";
import StoryCard from "./StoryCard";
import { wedding } from "../data/wedding";

export default function Story() {
  return (
    <Section
      id="story"
      title="Our Journey"
      subtitle="Our Story"
    >
      <div className="grid gap-8 md:grid-cols-3">
        {wedding.story.map((item) => (
          <StoryCard
            key={item.title}
            icon={item.icon}
            title={item.title}
            date={item.date}
            description={item.description}
          />
        ))}
      </div>
    </Section>
  );
}