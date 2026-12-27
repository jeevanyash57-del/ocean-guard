
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Users,
  Waves,
  ArrowUpRight,
  Leaf,
} from "lucide-react";

import "./ConservationHub.css";

const cards = [
  {
    title: "Marine Protection",
    description:
      "Learn how protected marine areas help preserve ocean ecosystems.",
    image:
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=1000",
    alt: "Colorful coral reef underwater",
    icon: ShieldCheck,
    link: "/conservation/marine-protection",
    label: "Explore",
  },
  {
    title: "Community Reports",
    description:
      "View registered complaints, track their progress and explore resolved issues.",
    image:
      "https://images.unsplash.com/photo-1530053969600-caed2596d242?w=1000",
    alt: "Ocean conservation and community",
    icon: Users,
    link: "/conservation/community-reports",
    label: "Explore",
  },
  {
    title: "Ocean Initiatives",
    description:
      "Discover projects and campaigns working to protect marine life.",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1000",
    alt: "Beautiful blue ocean waves",
    icon: Waves,
    link: "/conservation/ocean-initiatives",
    label: "Explore",
  },
  {
    title: "Take Action",
    description:
      "Report pollution and environmental issues to help protect our oceans.",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1000",
    alt: "Blue ocean viewed from above",
    icon: Leaf,
    link: "/conservation/take-action",
    label: "Report an Issue",
  },
];

function ConservationHub() {
  return (
    <main className="conservation-page">
      <section className="conservation-hero">
        <span className="section-tag">
          PROTECT OUR BLUE PLANET
        </span>

        <h1>
          Every Action Creates an Ocean of Change.
        </h1>

        <p>
          Explore conservation initiatives, protect marine
          habitats, and become part of a global movement
          for healthier oceans.
        </p>
      </section>

      <section className="conservation-content">
        <div className="conservation-heading">
          <span className="section-tag">OUR MISSION</span>
          <h2>Make a Difference</h2>
          <p>
            Discover ways to take action for our oceans.
            Every small step contributes to a healthier planet.
          </p>
        </div>

        <div className="conservation-grid">
          {[cards[0], cards[3], cards[2], cards[1]].map((card) => {
            const Icon = card.icon;

            return (
              <article
                className="conservation-card"
                key={card.title}
              >
                <div className="conservation-image-wrapper">
                  <img
                    className="conservation-image"
                    src={card.image}
                    alt={card.alt}
                  />
                </div>

                <div className="conservation-card-content">
                  <Icon
                    className="conservation-icon"
                    size={34}
                  />

                  <h3>{card.title}</h3>

                  <p>{card.description}</p>

                  <Link
                    className="conservation-link"
                    to={card.link}
                  >
                    {card.label}
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
            <div className="ch-back-home">
          <a href="/">
            <span aria-hidden="true">&#8592;</span>
            Back to Home
          </a>
        </div>
      </main>
  );
}

export default ConservationHub;


