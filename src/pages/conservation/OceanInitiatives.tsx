import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Waves,
  Trash2,
  Sprout,
  Users,
  Trees,
  Fish,
  Radar,
  Globe,
  Anchor,
  ArrowUpRight,
  ArrowLeft,
  ClipboardList,
  CheckCircle2,
  Clock,
  Activity,
  Recycle,
  HandHeart
} from "lucide-react";

import { getReports } from "./reportStorage";
import "./OceanInitiatives.css";

const initiatives = [
  {
    icon: Trash2,
    title: "Ocean Plastic Cleanup",
    description: "Removing floating plastic waste and preventing pollution from entering rivers and oceans through collection systems and responsible waste management.",
    focus: "Pollution Reduction",
    image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=900&fit=crop"
  },
  {
    icon: Sprout,
    title: "Coral Reef Restoration",
    description: "Restoring damaged coral ecosystems through coral nurseries, scientific research and carefully managed rehabilitation programs.",
    focus: "Ecosystem Recovery",
    image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=900&fit=crop"
  },
  {
    icon: Users,
    title: "Coastal Cleanup Campaigns",
    description: "Bringing communities together to remove coastal waste, document pollution and encourage responsible environmental practices.",
    focus: "Community Participation",
    image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=900&fit=crop"
  },
  {
    icon: Trees,
    title: "Mangrove Restoration",
    description: "Restoring coastal forests that provide wildlife habitats, store carbon and protect shorelines against erosion and storms.",
    focus: "Coastal Resilience"
  },
  {
    icon: Fish,
    title: "Marine Wildlife Conservation",
    description: "Protecting threatened marine animals through habitat conservation, population monitoring and professional wildlife rescue programs.",
    focus: "Species Protection",
    image: "https://images.unsplash.com/photo-1518467166778-b88f373ffec7?w=900&fit=crop"
  },
  {
    icon: Radar,
    title: "Smart Ocean Monitoring",
    description: "Using satellites, underwater sensors, autonomous vehicles and artificial intelligence to understand ocean health and identify environmental threats.",
    focus: "Technology and Research"
  }
];

const globalProjects = [
  {
    name: "The Ocean Cleanup",
    category: "Plastic Pollution",
    description: "Develops technologies to remove floating ocean plastic and intercept plastic waste in rivers before it reaches the sea.",
    website: "https://theoceancleanup.com/"
  },
  {
    name: "International Coastal Cleanup",
    category: "Community Action",
    description: "A global volunteer movement organized by Ocean Conservancy to remove marine litter and document sources of coastal pollution.",
    website: "https://oceanconservancy.org/"
  },
  {
    name: "Coral Restoration Foundation",
    category: "Reef Restoration",
    description: "Supports coral reef recovery through coral cultivation, restoration, scientific research and public education.",
    website: "https://www.coralrestoration.org/"
  },
  {
    name: "UNEP Clean Seas",
    category: "Global Awareness",
    description: "Encourages governments, businesses and individuals to address marine plastic pollution and reduce unnecessary plastic consumption.",
    website: "https://www.unep.org/beatpollution/clean-seas"
  }
];

const indianProjects = [
  {
    icon: Anchor,
    title: "Deep Ocean Mission",
    description: "India's initiative for deep-sea exploration, marine biodiversity research, ocean observation and advanced underwater technology."
  },
  {
    icon: Waves,
    title: "Swachh Sagar, Surakshit Sagar",
    description: "A coastal cleanup and awareness campaign encouraging public participation in reducing marine litter and protecting India's coastline."
  },
  {
    icon: Trees,
    title: "MISHTI Initiative",
    description: "Promotes mangrove restoration and conservation to strengthen coastal ecosystems, biodiversity and climate resilience."
  },
  {
    icon: Globe,
    title: "Blue Flag Beaches",
    description: "An international certification program that promotes beach cleanliness, environmental education, safety and sustainable tourism, including participating beaches in India."
  }
];

const navigation = [
  { label: "Overview", id: "oi-overview" },
  { label: "Global Projects", id: "oi-global" },
  { label: "Indian Initiatives", id: "oi-india" },
  { label: "Community Impact", id: "oi-community" }
];

function OceanInitiatives() {
  const [active, setActive] = useState("oi-overview");

  const [impact, setImpact] = useState({
    total: 0,
    reviewing: 0,
    resolved: 0
  });

  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    function refreshImpact() {
      try {
        const reports = getReports();

        setImpact({
          total: reports.length,
          reviewing: reports.filter(
            r => r.status === "Under Review"
          ).length,
          resolved: reports.filter(
            r => r.status === "Resolved"
          ).length
        });

        setStorageError(false);
      } catch {
        setStorageError(true);
      }
    }

    refreshImpact();

    window.addEventListener("storage", refreshImpact);
    window.addEventListener("focus", refreshImpact);

    return () => {
      window.removeEventListener("storage", refreshImpact);
      window.removeEventListener("focus", refreshImpact);
    };
  }, []);

  const resolutionRate = impact.total
    ? Math.round(impact.resolved / impact.total * 100)
    : 0;

  const stats = [
    {
      icon: ClipboardList,
      value: impact.total,
      label: "Issues Reported"
    },
    {
      icon: Clock,
      value: impact.reviewing,
      label: "Under Review"
    },
    {
      icon: CheckCircle2,
      value: impact.resolved,
      label: "Issues Resolved"
    },
    {
      icon: Activity,
      value: resolutionRate + "%",
      label: "Resolution Rate"
    }
  ];

  useEffect(() => {
    let frame = 0;

    function updateActiveSection() {
      const menu = document.querySelector(".oi-navigation");
      const offset = (menu?.getBoundingClientRect().bottom ?? 70) + 40;

      let current = "oi-overview";

      for (const item of navigation) {
        const section = document.getElementById(item.id);

        if (section && section.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }

      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
      ) {
        current = "oi-community";
      }

      setActive(current);
    }

    function handleScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  function goToSection(id: string) {
    setActive(id);

    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth"
    });
  }

  return (
    <main className="oi-page">

      <section className="oi-hero">
        <div className="oi-hero-content">

          <div className="oi-eyebrow">
            <span />
            CONSERVATION IN ACTION
          </div>

          <h1>
            Ocean
            <span>Initiatives.</span>
          </h1>

          <p>
            Discover the projects and people working
            towards a healthier, more sustainable ocean.
          </p>

        </div>
      </section>

      <nav className="oi-navigation"
           aria-label="Ocean Initiatives sections">

        {navigation.map(item => (
          <button
            type="button"
            key={item.id}
            className={active === item.id ? "active" : ""}
            onClick={() => goToSection(item.id)}
          >
            {item.label}
          </button>
        ))}

      </nav>

      <div className="oi-container">

        <section className="oi-section" id="oi-overview">

          <span className="oi-tag">
            01 / CONSERVATION IN ACTION
          </span>

          <h2>Making a Difference</h2>

          <p className="oi-intro">
            Explore six major conservation approaches
            addressing the challenges facing our oceans.
          </p>

          <div className="oi-grid">

            {initiatives.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="oi-card" key={item.title}>

                  <div
                    className="oi-card-image"
                    style={item.image ? {
                      backgroundImage:
                        `linear-gradient(0deg, rgba(4,25,35,.35), transparent), url("${item.image}")`
                    } : undefined}
                  >
                    <span className="oi-number">
                      0{index + 1}
                    </span>

                    <Icon size={42} strokeWidth={1.5} />
                  </div>

                  <div className="oi-card-content">

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <div className="oi-focus">
                      <small>CONSERVATION FOCUS</small>
                      <strong>{item.focus}</strong>
                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        </section>

        <section className="oi-section" id="oi-global">

          <span className="oi-tag">
            02 / INTERNATIONAL CONSERVATION
          </span>

          <h2>Global Projects & Campaigns</h2>

          <p className="oi-intro">
            Real-world organizations working towards
            healthier marine ecosystems.
          </p>

          <div className="oi-project-grid">

            {globalProjects.map((project, index) => (
              <article className="oi-project" key={project.name}>

                <div className="oi-project-top">
                  <Globe size={30} />
                  <span>0{index + 1}</span>
                </div>

                <span className="oi-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oi-external"
                >
                  Official Website
                  <ArrowUpRight size={18} />
                </a>

              </article>
            ))}

          </div>

        </section>

        <section className="oi-section" id="oi-india">

          <span className="oi-tag">
            03 / NATIONAL CONSERVATION
          </span>

          <h2>India's Ocean Initiatives</h2>

          <p className="oi-intro">
            Exploring India's contribution to marine
            research, coastal protection and sustainable
            ocean development.
          </p>

          <div className="oi-india-grid">

            {indianProjects.map(item => {
              const Icon = item.icon;

              return (
                <article className="oi-india-card"
                         key={item.title}>

                  <div className="oi-icon">
                    <Icon size={32} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                </article>
              );
            })}

          </div>

        </section>

        <section className="oi-section" id="oi-community">

          <span className="oi-tag">
            04 / COMMUNITY PARTICIPATION
          </span>

          <h2>Our Community Impact</h2>

          <p className="oi-intro">
            Track environmental complaints registered
            through OceanGuard.
          </p>

          {storageError ? (
            <p role="alert">
              Unable to load community report statistics.
            </p>
          ) : (
            <div className="oi-stats">

              {stats.map(stat => {
                const Icon = stat.icon;

                return (
                  <article key={stat.label}>
                    <Icon size={32} />
                    <strong>{stat.value}</strong>
                    <p>{stat.label}</p>
                  </article>
                );
              })}

            </div>
          )}

          <p className="oi-note">
            Statistics reflect reports and demo status
            updates stored in this browser, not verified
            environmental outcomes.
          </p>

          <div className="oi-progress">

            <div className="oi-progress-heading">
              <h3>Complaint Resolution Progress</h3>
              <strong>{resolutionRate}%</strong>
            </div>

            <div className="oi-progress-track"
                 role="progressbar"
                 aria-label="Complaint resolution"
                 aria-valuenow={resolutionRate}
                 aria-valuemin={0}
                 aria-valuemax={100}>

              <div style={{ width: resolutionRate + "%" }} />

            </div>

            <p>
              {impact.resolved} of {impact.total}
              {" "}registered complaints marked as resolved.
            </p>

          </div>

        </section>

        <section className="oi-action">

          <HandHeart size={52} />

          <span className="oi-tag">
            EVERY ACTION MATTERS
          </span>

          <h2>Small Actions. Greater Impact.</h2>

          <p>
            Become part of the movement to protect
            our oceans for future generations.
          </p>

          <div className="oi-action-grid">

            <div>
              <Recycle size={30} />
              <span>Reduce Plastic Usage</span>
            </div>

            <div>
              <Users size={30} />
              <span>Participate in Cleanups</span>
            </div>

            <div>
              <Fish size={30} />
              <span>Support Marine Conservation</span>
            </div>

            <div>
              <ClipboardList size={30} />
              <span>Report Environmental Issues</span>
            </div>

          </div>

          <div className="oi-buttons">

            <Link
              to="/conservation/take-action"
              className="oi-primary"
            >
              Report an Issue
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/conservation/community-reports"
              className="oi-secondary"
            >
              View Community Reports
            </Link>

          </div>

        </section>

        <Link to="/conservation" className="oi-back">
          <ArrowLeft size={20} />
          Back to Conservation
        </Link>

      </div>

    </main>
  );
}

export default OceanInitiatives;


