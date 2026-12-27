
import {
  ArrowUpRight,
  Fish,
  Waves,
  Microscope,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    number: "01",
    title: "Marine Biodiversity",
    description:
      "Discover fascinating marine species, coral reefs and underwater ecosystems.",
    label: "EXPLORE MARINE LIFE",
    image:
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=1000",
    icon: Fish,
    path: "/explore/marine-life",
  },
  {
    number: "02",
    title: "Ocean Threats",
    description:
      "Understand plastic pollution, climate change and the threats facing our oceans.",
    label: "DISCOVER THE THREATS",
    image:
      "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=1000",
    icon: Waves,
    path: "/explore/threats",
  },
  {
    number: "03",
    title: "Research & Innovation",
    description:
      "Explore scientific discoveries and technologies helping protect marine ecosystems.",
    label: "EXPLORE RESEARCH",
    image:
      "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1000",
    icon: Microscope,
    path: "/research",
  },
  {
    number: "04",
    title: "Conservation Actions",
    description:
      "Learn how conservation projects and everyday actions can protect ocean life.",
    label: "TAKE ACTION",
    image:
      "https://images.unsplash.com/photo-1468581264429-2548ef9eb732?w=1000",
    icon: UsersRound,
    path: "/conservation",
  },
];

function Home() {
  return (
    <main id="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            UN SUSTAINABLE DEVELOPMENT GOAL 14
          </span>

          <h1>
            Protect Our Oceans.
            <br />
            <span>Preserve Our Future.</span>
          </h1>

          <p>
            Explore the beauty of our blue planet, discover
            incredible marine life, and join the movement
            to protect our oceans for future generations.
          </p>

          <div className="hero-buttons">
            <Link to="/explore/marine-life" className="primary-btn">
              Explore Marine Life <ArrowUpRight size={18} />
            </Link>

            <a href="#explore" className="secondary-btn">
              Discover More
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h2>71%</h2>
              <p>Of Earth's surface covered by oceans</p>
            </div>

            <div>
              <h2>80%</h2>
              <p>Of marine life still unexplored</p>
            </div>

            <div>
              <h2>14</h2>
              <p>UN Goal: Life Below Water</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ocean-overview" id="explore">
        <div className="overview-heading">
          <div>
            <span className="section-tag">
              EXPLORE OUR BLUE PLANET
            </span>

            <h2>
              Discover Our <span>Blue Planet</span>
            </h2>

            <p>
              Dive into the fascinating world beneath the waves.
              Explore marine biodiversity, understand ocean threats,
              discover research and find ways to make a difference.
            </p>
          </div>

          
        </div>

        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.number}>
                <div
                  className="feature-image"
                  style={{
                    backgroundImage: `url("${feature.image}")`,
                  }}
                >
                  <span className="feature-number">
                    {feature.number}
                  </span>

                  <div className="feature-icon">
                    <Icon size={25} />
                  </div>
                </div>

                <div className="feature-content">
                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <Link to={feature.path} className="feature-link">
                      {feature.label}
                      <ArrowUpRight size={17} />
                    </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="overview-bottom">
          <span>OCEAN CONSERVATION</span>
          <span>MARINE BIODIVERSITY</span>
          <span>LIFE BELOW WATER</span>
        </div>
      </section>
    </main>
  );
}

export default Home;




