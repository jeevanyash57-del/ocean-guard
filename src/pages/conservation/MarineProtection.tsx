import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Fish,
  Waves,
  Sprout,
  Trash2,
  Thermometer,
  Globe,
  MapPin,
  Users,
  Activity,
  Search,
  ArrowLeft,
  ArrowUpRight,
  ShieldAlert
} from "lucide-react";

import "./MarineProtection.css";

const protectionAreas = [
  {
    icon: ShieldCheck,
    title: "Habitat Protection",
    description: "Protecting coral reefs, mangroves, seagrass beds and breeding grounds from destructive human activities.",
    impact: "Preserves essential marine habitats and supports biodiversity."
  },
  {
    icon: Fish,
    title: "Species Conservation",
    description: "Protecting endangered marine animals such as sea turtles, dugongs, sharks and marine mammals.",
    impact: "Supports population recovery and maintains balanced food chains."
  },
  {
    icon: Waves,
    title: "Sustainable Fishing",
    description: "Managing fishing activities, reducing accidental catches and preventing overexploitation of marine resources.",
    impact: "Maintains healthy fish populations and coastal livelihoods."
  },
  {
    icon: Sprout,
    title: "Ecosystem Restoration",
    description: "Restoring damaged coral reefs, mangrove forests and seagrass habitats through scientific conservation methods.",
    impact: "Improves ecosystem resilience and natural coastal protection."
  },
  {
    icon: Trash2,
    title: "Pollution Prevention",
    description: "Reducing plastic waste, untreated sewage, oil contamination and harmful chemicals entering the oceans.",
    impact: "Improves water quality and protects marine organisms."
  },
  {
    icon: Thermometer,
    title: "Climate Resilience",
    description: "Reducing local environmental pressures while addressing ocean warming, acidification and climate change.",
    impact: "Helps marine ecosystems adapt to changing conditions."
  }
];

const protectedTypes = [
  {
    number: "01",
    title: "No-Take Marine Reserves",
    description: "Areas where fishing, harvesting and resource extraction are prohibited. These restrictions allow marine populations and habitats to recover naturally."
  },
  {
    number: "02",
    title: "Marine Sanctuaries",
    description: "Designated areas that protect important marine wildlife, sensitive habitats and natural or cultural resources. Regulations vary according to conservation objectives."
  },
  {
    number: "03",
    title: "Multiple-Use Protected Areas",
    description: "Protected regions where regulated fishing, tourism, scientific research and other compatible activities may coexist with conservation."
  }
];

const locations = [
  {
    name: "Gulf of Mannar",
    country: "Tamil Nadu, India",
    description: "An important marine conservation region supporting coral reefs, seagrass meadows, dugongs and diverse marine organisms.",
    focus: "Coral reefs and dugong conservation"
  },
  {
    name: "Mahatma Gandhi Marine National Park",
    country: "Andaman Islands, India",
    description: "Protects tropical island ecosystems, coral reefs, marine turtles and a wide variety of reef-associated species.",
    focus: "Island biodiversity and coral protection"
  },
  {
    name: "Great Barrier Reef",
    country: "Australia",
    description: "A vast coral reef ecosystem managed through marine park zoning, scientific monitoring and conservation programs.",
    focus: "Reef conservation and climate resilience"
  },
  {
    name: "Galapagos Marine Reserve",
    country: "Ecuador",
    description: "Protects distinctive marine ecosystems supporting sharks, sea lions, marine iguanas and migratory species.",
    focus: "Marine biodiversity and species protection"
  }
];

const process = [
  {
    icon: Search,
    title: "Identify Vulnerable Ecosystems",
    description: "Scientists study marine biodiversity, habitat conditions and environmental threats."
  },
  {
    icon: MapPin,
    title: "Establish Protected Zones",
    description: "Authorities designate important marine regions and establish conservation objectives."
  },
  {
    icon: ShieldCheck,
    title: "Enforce Protection Measures",
    description: "Regulations manage fishing, pollution, habitat disturbance and harmful activities."
  },
  {
    icon: Activity,
    title: "Monitor Ecosystem Recovery",
    description: "Researchers track species populations, water quality and habitat health."
  },
  {
    icon: Users,
    title: "Community Participation",
    description: "Local communities contribute through responsible practices, environmental reporting and conservation programs."
  }
];

function MarineProtection() {
  return (
    <main className="mp-page">

      <section className="mp-hero">
        <div className="mp-hero-content">

          <span className="mp-tag">
            OCEANGUARD / MARINE CONSERVATION
          </span>

          <h1>
            Protecting Life
            <br />
            <span>Beneath the Waves</span>
          </h1>

          <p>
            Preserving marine biodiversity, restoring
            underwater ecosystems and securing the
            future of our oceans.
          </p>

          <a href="#marine-overview" className="mp-button">
            Discover Marine Protection
            <ArrowUpRight size={20} />
          </a>

        </div>
      </section>

      <div className="mp-container">

        <section className="mp-stats">

          <article>
            <Globe size={32} />
            <strong>71%</strong>
            <p>Earth's surface covered by oceans</p>
          </article>

          <article>
            <ShieldCheck size={32} />
            <strong>30%</strong>
            <p>Global marine conservation target by 2030</p>
          </article>

          <article>
            <Fish size={32} />
            <strong>25%</strong>
            <p>Marine species supported by coral reefs, approximately</p>
          </article>

        </section>

        <section className="mp-section" id="marine-overview">

          <span className="mp-tag">01 / UNDERSTANDING CONSERVATION</span>

          <h2>What are Marine Protected Areas?</h2>

          <div className="mp-overview">

            <div className="mp-overview-text">

              <p>
                Marine Protected Areas (MPAs) are designated
                ocean regions where human activities are
                managed or restricted to conserve marine
                biodiversity and protect natural ecosystems.
              </p>

              <p>
                These areas provide important habitats for
                marine organisms, support fish population
                recovery and help maintain healthy ocean
                ecosystems.
              </p>

              <p>
                Effective marine protection requires scientific
                monitoring, strong regulations, community
                participation and long-term management.
              </p>

            </div>

            <aside className="mp-benefits">
              <ShieldCheck size={40} />

              <h3>Why Protection Matters</h3>

              <ul>
                <li>Preserves marine biodiversity</li>
                <li>Supports fish population recovery</li>
                <li>Protects vulnerable habitats</li>
                <li>Strengthens coastal resilience</li>
                <li>Supports sustainable livelihoods</li>
              </ul>
            </aside>

          </div>

        </section>

        <section className="mp-section">

          <span className="mp-tag">02 / CONSERVATION PRIORITIES</span>

          <h2>Key Areas of Marine Protection</h2>

          <p className="mp-intro">
            Six essential approaches to maintaining healthy
            and resilient marine ecosystems.
          </p>

          <div className="mp-grid">

            {protectionAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="mp-card" key={item.title}>

                  <div className="mp-card-top">
                    <Icon size={44} strokeWidth={1.6} />
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="mp-impact">
                    <strong>Conservation Impact</strong>
                    <p>{item.impact}</p>
                  </div>

                </article>
              );
            })}

          </div>

        </section>

        <section className="mp-section">

          <span className="mp-tag">03 / PROTECTION STRATEGIES</span>

          <h2>Types of Marine Protected Areas</h2>

          <div className="mp-types">

            {protectedTypes.map((item) => (
              <article className="mp-type" key={item.title}>

                <span className="mp-type-number">
                  {item.number}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

              </article>
            ))}

          </div>

        </section>

        <section className="mp-section">

          <span className="mp-tag">04 / REAL-WORLD CONSERVATION</span>

          <h2>Marine Protection Around the World</h2>

          <p className="mp-intro">
            Explore important marine conservation regions
            in India and across the globe.
          </p>

          <div className="mp-location-grid">

            {locations.map((item) => (
              <article className="mp-location" key={item.name}>

                <span className="mp-country">
                  <MapPin size={18} />
                  {item.country}
                </span>

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <div className="mp-impact">
                  <strong>Conservation Focus</strong>
                  <p>{item.focus}</p>
                </div>

              </article>
            ))}

          </div>

        </section>

        <section className="mp-section">

          <span className="mp-tag">05 / CONSERVATION PROCESS</span>

          <h2>How Marine Protection Works</h2>

          <div className="mp-timeline">

            {process.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="mp-step" key={item.title}>

                  <div className="mp-step-icon">
                    <Icon size={30} />
                  </div>

                  <div>
                    <span className="mp-tag">
                      STEP 0{index + 1}
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>
                  </div>

                </article>
              );
            })}

          </div>

        </section>

        <section className="mp-action">

          <ShieldAlert size={56} />

          <span className="mp-tag">
            YOUR ACTION MAKES A DIFFERENCE
          </span>

          <h2>Be a Guardian of Our Oceans</h2>

          <p>
            Witnessed marine pollution, illegal dumping,
            habitat destruction or harmful activities?
            Take action and report the issue.
          </p>

          <div className="mp-actions">

            <Link
              to="/conservation/take-action"
              className="mp-button"
            >
              Report an Issue
              <ArrowUpRight size={20} />
            </Link>

            <Link
              to="/conservation/community-reports"
              className="mp-outline"
            >
              View Community Reports
            </Link>

          </div>

        </section>

        <section className="mp-sources">
          <h3>Information and Resources</h3>

          <a href="https://oceanservice.noaa.gov/"
             target="_blank" rel="noopener noreferrer">
            NOAA National Ocean Service
          </a>

          <a href="https://www.cbd.int/gbf/targets/3"
             target="_blank" rel="noopener noreferrer">
            Global Biodiversity Framework - Target 3
          </a>

          <a href="https://www.protectedplanet.net/"
             target="_blank" rel="noopener noreferrer">
            Protected Planet
          </a>
        </section>

        <Link to="/conservation" className="mp-back">
          <ArrowLeft size={20} />
          Back to Conservation
        </Link>

      </div>
    </main>
  );
}

export default MarineProtection;
