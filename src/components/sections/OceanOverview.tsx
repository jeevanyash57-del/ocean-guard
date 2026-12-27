
import {
  Fish,
  AlertTriangle,
  Microscope,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Marine Biodiversity",
    description:
      "Discover fascinating marine species, coral reefs and incredible ecosystems beneath the waves.",
    label: "EXPLORE MARINE LIFE",
    icon: Fish,
    image:
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=900",
  },
  {
    number: "02",
    title: "Ocean Threats",
    description:
      "Understand plastic pollution, ocean warming, acidification and the impact of human activities.",
    label: "UNDERSTAND THE THREATS",
    icon: AlertTriangle,
    image:
      "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=900",
  },
  {
    number: "03",
    title: "Research & Innovation",
    description:
      "Explore scientific discoveries, ocean technologies, research papers and valuable resources.",
    label: "DISCOVER RESEARCH",
    icon: Microscope,
image:
  "https://www.oceanography.com/storage/canvas/images/KFRrQVAnIbF1Ms3Ey4It5KaKrtTGjmXpCv8DrNcr.webp",
  },
  {
    number: "04",
    title: "Conservation Actions",
    description:
      "Learn about marine protection, restoration projects and community-led conservation initiatives.",
    label: "TAKE ACTION",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900",
  },
];

function OceanOverview() {
  return (
    <section className="ocean-overview" id="explore">

      <div className="overview-heading">
        <div>
          <span className="section-tag">
            DISCOVER OUR BLUE PLANET
          </span>

          <h2>
            The Ocean Has
            <span> More to Reveal.</span>
          </h2>

          <p>
            Explore the different dimensions of ocean health,
            scientific knowledge and sustainable conservation.
          </p>
        </div>

        <div className="overview-number">
          <span>01 / 04</span>
          <small>EXPLORE THE OCEAN</small>
        </div>
      </div>

      <div className="feature-grid">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              className="feature-card"
              key={feature.number}
            >
              <div
                className="feature-image"
                style={{
                  backgroundImage: `linear-gradient(180deg, transparent 25%, rgba(3,20,31,.95) 100%), url(${feature.image})`,
                }}
              >
                <span className="feature-number">
                  {feature.number}
                </span>

                <div className="feature-icon">
                  <Icon size={23} />
                </div>
              </div>

              <div className="feature-content">
                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <a href="#explore" className="feature-link">
                  {feature.label}
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="overview-bottom">
        <span>
          OCEAN KNOWLEDGE • SCIENCE • ACTION
        </span>

        <span>
          ONE PLANET. ONE OCEAN. ONE FUTURE.
        </span>
      </div>

    </section>
  );
}

export default OceanOverview;
