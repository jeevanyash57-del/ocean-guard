import { Link } from "react-router-dom";
import "./OceanThreats.css";

const threats = [
  {
    title: "Plastic Pollution",
    image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800&auto=format&fit=crop",
    description: "Plastic waste harms marine wildlife, contaminates ocean ecosystems and disrupts the natural balance of marine life."
  },
  {
    title: "Climate Change",
    image: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=800&auto=format&fit=crop",
    description: "Rising ocean temperatures contribute to coral bleaching, rising sea levels and the loss of marine habitats."
  },
  {
    title: "Overfishing",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop",
    description: "Unsustainable fishing reduces marine populations, disrupts food chains and threatens ocean biodiversity."
  },
  {
    title: "Ocean Acidification",
    image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=800&auto=format&fit=crop",
    description: "Increasing carbon dioxide changes ocean chemistry, making survival difficult for corals and shell-forming organisms."
  },
  {
    title: "Oil Spills",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&auto=format&fit=crop",
    description: "Oil contamination damages coastal environments, threatens marine wildlife and disrupts fragile ecosystems."
  },
  {
    title: "Habitat Destruction",
    image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800&auto=format&fit=crop",
    description: "Coastal development, pollution and destructive human activities destroy essential marine habitats."
  }
];

function OceanThreats() {
  return (
    <main className="ot-page">

      <header className="ot-header">
        <span className="ot-label">
          UNDERSTAND - PROTECT - RESTORE
        </span>

        <h1>Threats Facing Our Oceans</h1>

        <p>
          Discover the environmental challenges threatening
          our blue planet and its extraordinary marine life.
        </p>
      </header>

      <section className="ot-grid">
        {threats.map((threat, index) => (
          <article className="ot-card" key={threat.title}>

            <div className="ot-image">
              <img
                src={threat.image}
                alt=""
                loading="lazy"
              />

              <span className="ot-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="ot-content">
              <h2>{threat.title}</h2>
              <p>{threat.description}</p>
            </div>

          </article>
        ))}
      </section>

      <div className="ot-bottom">
        <Link to="/" className="ot-back">
          Back to Home
        </Link>
      </div>

    </main>
  );
}

export default OceanThreats;
