
import { Link } from "react-router-dom";
import {
  Waves,
  Fish,
  Heart,
  Globe,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import "./MarineLife.css";

function MarineLife() {
  return (
    <div className="marine-page">
      <header className="marine-header">
        <Link to="/" className="marine-back">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <h1>Marine Biodiversity</h1>
        <p>Discover the incredible life beneath our oceans.</p>
      </header>

      <section className="marine-hero">
        <div className="marine-hero-content">
          <span>EXPLORE THE BLUE PLANET</span>
          <h2>Discover Life Beneath the Waves.</h2>
          <p>
            Explore fascinating marine species, beautiful coral
            reefs and incredible underwater ecosystems.
          </p>
        </div>
      </section>

      <section className="marine-intro">
        <h2>What is Marine Biodiversity?</h2>
        <p>
          Marine biodiversity is the variety of life found in
          oceans and seas. It includes fish, whales, dolphins,
          sharks, sea turtles, corals and countless other organisms.
          Every species plays an important role in maintaining
          healthy ocean ecosystems.
        </p>
      </section>

      <section className="marine-species">
        <h2>Explore Marine Life</h2>
        <p>Discover some amazing creatures of the ocean.</p>

        <div className="marine-grid">
          <article className="marine-card">
            <img src="https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=900" alt="Coral reef" />
            <div>
              <h3>Coral Reefs</h3>
              <p>
                Coral reefs provide shelter and food for thousands
                of marine species and support rich underwater ecosystems.
              </p>
            </div>
          </article>

          <article className="marine-card">
            <img src="https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=900" alt="Whale" />
            <div>
              <h3>Whales</h3>
              <p>
                Whales are magnificent marine mammals that
                contribute to the health and balance of ocean ecosystems.
              </p>
            </div>
          </article>

          <article className="marine-card">
            <img src="https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=900" alt="Sea turtle" />
            <div>
              <h3>Sea Turtles</h3>
              <p>
                Sea turtles help maintain healthy marine habitats
                and play important roles in ocean food webs.
              </p>
            </div>
          </article>

          <article className="marine-card">
            <img src="https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=900" alt="Shark" />
            <div>
              <h3>Sharks</h3>
              <p>
                Sharks are important ocean predators that help
                maintain balance in marine food chains.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="marine-importance">
        <h2>Why Marine Biodiversity Matters</h2>
        <div className="importance-grid">
          <div><Waves /><h3>Ocean Balance</h3><p>Maintains healthy marine food webs.</p></div>
          <div><Globe /><h3>Climate Regulation</h3><p>Oceans help regulate Earth's climate.</p></div>
          <div><Heart /><h3>Human Survival</h3><p>Millions depend on oceans for food and livelihoods.</p></div>
          <div><Fish /><h3>Species Protection</h3><p>Protecting biodiversity helps species survive.</p></div>
        </div>
      </section>

      <section className="marine-threats">
        <h2>Threats to Marine Biodiversity</h2>
        <ul>
          <li>Plastic pollution and ocean waste</li>
          <li>Climate change and rising ocean temperatures</li>
          <li>Overfishing and destructive fishing practices</li>
          <li>Coral bleaching and habitat destruction</li>
          <li>Ocean acidification</li>
        </ul>
      </section>

      <section className="marine-action">
        <ShieldCheck size={45} />
        <h2>Protect Our Marine Life</h2>
        <p>
          Reduce plastic waste, support marine conservation
          and help protect our blue planet.
        </p>
        <Link to="/conservation">Join Conservation ↗</Link>
      </section>

      <footer className="marine-footer">
        OCEANGUARD • ONE PLANET. ONE OCEAN. ONE FUTURE.
      </footer>
    </div>
  );
}

export default MarineLife;
