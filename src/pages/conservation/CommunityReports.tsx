import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  ClipboardList,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
  CalendarDays,
  Plus,
  ArrowLeft
} from "lucide-react";

import {
  getReports,
  updateReportStatus
} from "./reportStorage";

import type {
  Report,
  ReportStatus
} from "./reportStorage";

import "./CommunityReports.css";
import "./ReportSystem.css";

const filters = [
  "All Reports",
  "Registered",
  "Under Review",
  "Resolved"
] as const;

type Filter = typeof filters[number];

function CommunityReports() {
  const location = useLocation();

  const [error, setError] = useState("");

  const [reports, setReports] = useState<Report[]>(() => {
    try {
      return getReports();
    } catch {
      return [];
    }
  });

  const [filter, setFilter] =
    useState<Filter>("All Reports");

  const [demoMode, setDemoMode] = useState(false);

  const registered = reports.filter(
    (r) => r.status === "Registered"
  ).length;

  const reviewing = reports.filter(
    (r) => r.status === "Under Review"
  ).length;

  const resolved = reports.filter(
    (r) => r.status === "Resolved"
  ).length;

  const filteredReports = reports.filter(
    (r) =>
      filter === "All Reports" ||
      r.status === filter
  );

  const stats = [
    {
      label: "Total Reports",
      value: reports.length,
      icon: ClipboardList
    },
    {
      label: "Registered",
      value: registered,
      icon: FileText
    },
    {
      label: "Under Review",
      value: reviewing,
      icon: Clock3
    },
    {
      label: "Resolved",
      value: resolved,
      icon: CheckCircle2
    }
  ];

  function changeStatus(
    id: string,
    status: ReportStatus
  ) {
    try {
      setReports(updateReportStatus(id, status));
      setError("");
    } catch {
      setError("Unable to update report status.");
    }
  }

  return (
    <main className="community-page report-system">

      <header className="rs-header">

        <span className="community-tag">
          COMMUNITY POWER - OCEAN PROTECTION
        </span>

        <h1>Community Reports</h1>

        <p>
          Track registered environmental complaints
          and monitor their resolution progress.
        </p>

        <Link
          to="/conservation/take-action"
          className="community-button"
        >
          <Plus size={20} />
          Register New Complaint
        </Link>

      </header>

      <section className="rs-dashboard">

        {location.state?.submitted && (
          <div className="rs-success" role="status">
            <CheckCircle2 size={22} />
            Your complaint has been registered successfully.
          </div>
        )}

        <div className="rs-stats">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                className="community-stat"
                key={stat.label}
              >
                <Icon size={30} />
                <h2>{stat.value}</h2>
                <p>{stat.label}</p>
              </div>
            );
          })}

        </div>

        <div className="rs-toolbar">

          <div className="rs-filters">

            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={
                  filter === item
                    ? "rs-filter active"
                    : "rs-filter"
                }
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}

          </div>

          <label className="rs-demo">
            <input
              type="checkbox"
              checked={demoMode}
              onChange={(e) =>
                setDemoMode(e.target.checked)
              }
            />
            Demo status management
          </label>

        </div>

        <p className="community-disclaimer">
          Local prototype: reports are stored in this
          browser. Demo status management is not an
          authenticated administrator feature.
        </p>

        {error && (
          <p className="rs-error" role="alert">
            {error}
          </p>
        )}

        <div className="reports-list rs-reports">

          {filteredReports.map((report) => (
            <article
              className="report-card"
              key={report.id}
            >

              <div className="report-card-top">

                <span className="report-category">
                  {report.category}
                </span>

                <span
                  className={
                    "report-status " +
                    report.status
                      .toLowerCase()
                      .replaceAll(" ", "-")
                  }
                >
                  {report.status}
                </span>

              </div>

              <span className="rs-id">
                Report ID: {report.id}
              </span>

              <h3>{report.title}</h3>

              <p>{report.description}</p>

              <div className="report-meta">

                <span>
                  <MapPin size={16} />
                  {report.location}
                </span>

                <span>
                  <CalendarDays size={16} />
                  {report.date}
                </span>

              </div>

              {demoMode && (
                <div className="rs-status-control">

                  <label htmlFor={report.id}>
                    Update status (demo)
                  </label>

                  <select
                    id={report.id}
                    value={report.status}
                    onChange={(e) =>
                      changeStatus(
                        report.id,
                        e.target.value as ReportStatus
                      )
                    }
                  >
                    <option>Registered</option>
                    <option>Under Review</option>
                    <option>Resolved</option>
                  </select>

                </div>
              )}

            </article>
          ))}

        </div>

        {filteredReports.length === 0 && (
          <div className="rs-empty">

            <ClipboardList size={50} />

            <h2>No reports found</h2>

            <p>
              There are currently no complaints
              in this category.
            </p>

            <Link
              to="/conservation/take-action"
              className="rs-link"
            >
              Register a Complaint
            </Link>

          </div>
        )}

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

export default CommunityReports;
