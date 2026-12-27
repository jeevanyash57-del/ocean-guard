import { Link } from "react-router-dom";
import {
  Fish,
  Satellite,
  Bot,
  Microscope,
  Waves,
  FlaskConical,
  ArrowLeft
} from "lucide-react";
import "./ResearchCentre.css";

const research = [
  {
    title: "Marine Biodiversity",
    icon: Fish,
    description: "Understanding marine species, preserving biodiversity and protecting underwater ecosystems."
  },
  {
    title: "Satellite Monitoring",
    icon: Satellite,
    description: "Tracking ocean temperatures, sea levels, currents and environmental changes using satellite technology."
  },
  {
    title: "Underwater Robotics",
    icon: Bot,
    description: "Exploring deep-sea environments using advanced autonomous robots and underwater vehicles."
  },
  {
    title: "Coral Reef Restoration",
    icon: Microscope,
    description: "Rebuilding damaged coral reefs through scientific research, coral nurseries and restoration techniques."
  },
  {
    title: "Ocean Cleanup",
    icon: Waves,
    description: "Developing innovative technologies to remove plastic pollution and protect marine ecosystems."
  },
  {
    title: "Marine Biotechnology",
    icon: FlaskConical,
    description: "Discovering new medicines, sustainable materials and innovative solutions from marine organisms."
  }
];

function ResearchCentre() {
  return (
    <main className="ri-page">
      <div className="ri-background" />

      <div className="ri-container">

        <header className="ri-header">
          <span className="ri-label">
            SCIENCE - TECHNOLOGY - CONSERVATION
          </span>

          <h1>
            Research & <span>Innovation</span>
          </h1>

          <p>
            Discover the science shaping the future
            of our oceans.
          </p>
        </header>

        <section className="ri-grid">
          {research.map((item, index) => {
            const Icon = item.icon;

            return (
              <article className="ri-card" key={item.title}>

                <div className="ri-card-top">
                  <Icon size={48} strokeWidth={1.6} />

                  <span className="ri-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h2>{item.title}</h2>

                <p>{item.description}</p>

              </article>
            );
          })}
        </section>

        <div className="ri-bottom">
          <Link to="/" className="ri-back">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}

export default ResearchCentre;
