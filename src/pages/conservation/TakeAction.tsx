import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Send,
  AlertTriangle,
  Trash2,
  Fish,
  Waves,
  MapPin,
  ArrowLeft
} from "lucide-react";

import { addReport } from "./reportStorage";
import "./CommunityReports.css";
import "./ReportSystem.css";

function TakeAction() {
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "Plastic Pollution",
    location: "",
    description: ""
  });

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.location.trim() ||
      !form.description.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    try {
      addReport({
        title: form.title.trim(),
        category: form.category,
        location: form.location.trim(),
        description: form.description.trim()
      });

      navigate("/conservation/community-reports", {
        state: { submitted: true }
      });
    } catch {
      setError("Unable to save the report. Please try again.");
    }
  }

  return (
    <main className="community-page report-system">

      <header className="rs-header">
        <span className="community-tag">
          TAKE ACTION - PROTECT OUR OCEANS
        </span>

        <h1>Report an Ocean Issue</h1>

        <p>
          Your observations can help protect marine life
          and create a healthier ocean environment.
        </p>
      </header>

      <section className="community-main rs-main">

        <div className="community-form-layout">

          <form
            className="community-form"
            onSubmit={handleSubmit}
          >
            <h2>Complaint Registration</h2>

            <label htmlFor="title">Report title</label>

            <input
              id="title"
              value={form.title}
              onChange={(e) =>
                setForm({
                  ...form,
                  title: e.target.value
                })
              }
              placeholder="e.g. Plastic waste near the beach"
              required
              maxLength={150}
            />

            <label htmlFor="category">
              Issue category
            </label>

            <select
              id="category"
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value
                })
              }
            >
              <option>Plastic Pollution</option>
              <option>Illegal Dumping</option>
              <option>Marine Wildlife</option>
              <option>Coral Reef Damage</option>
              <option>Oil Pollution</option>
              <option>Overfishing</option>
              <option>Other Environmental Concern</option>
            </select>

            <label htmlFor="location">
              Issue location
            </label>

            <input
              id="location"
              value={form.location}
              onChange={(e) =>
                setForm({
                  ...form,
                  location: e.target.value
                })
              }
              placeholder="Beach, city or coastal area"
              required
              maxLength={200}
            />

            <label htmlFor="description">
              Describe the issue
            </label>

            <textarea
              id="description"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value
                })
              }
              placeholder="Explain what happened..."
              rows={6}
              required
              maxLength={3000}
            />

            {error && (
              <p className="rs-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="community-submit"
            >
              Submit Report
              <Send size={18} />
            </button>

            <p className="community-disclaimer">
              Prototype: reports are saved in this browser
              and are not submitted to government authorities.
            </p>
          </form>

          <aside className="community-guidance">

            <AlertTriangle
              size={36}
              color="#39d8c5"
            />

            <h3>What should you report?</h3>

            <ul>
              <li>
                <Trash2 size={20} />
                Plastic waste and coastal pollution
              </li>

              <li>
                <Fish size={20} />
                Injured or threatened marine wildlife
              </li>

              <li>
                <Waves size={20} />
                Coral reef and habitat destruction
              </li>

              <li>
                <MapPin size={20} />
                Illegal dumping near coastal areas
              </li>
            </ul>

            <p>
              Provide accurate information and clear
              observations. Never put yourself in danger
              while collecting evidence.
            </p>

            <Link
              to="/conservation/community-reports"
              className="rs-link"
            >
              View Community Reports
            </Link>

          </aside>

        </div>

        <Link
          to="/conservation"
          className="rs-link"
        >
          <ArrowLeft size={18} />
          Back to Conservation
        </Link>

      </section>
    </main>
  );
}

export default TakeAction;
