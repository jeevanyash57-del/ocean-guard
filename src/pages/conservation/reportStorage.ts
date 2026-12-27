export type ReportStatus = "Registered" | "Under Review" | "Resolved";

export type Report = {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  status: ReportStatus;
  date: string;
};

const KEY = "oceanguard_reports_v1";

export function getReports(): Report[] {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function saveReports(reports: Report[]) {
  localStorage.setItem(KEY, JSON.stringify(reports));
}

export function addReport(data: Omit<Report, "id" | "status" | "date">) {
  const report: Report = {
    ...data,
    id: "OG-" + crypto.randomUUID(),
    status: "Registered",
    date: new Date().toLocaleDateString("en-IN")
  };

  saveReports([report, ...getReports()]);
  return report;
}

export function updateReportStatus(id: string, status: ReportStatus) {
  const reports = getReports().map(r =>
    r.id === id ? { ...r, status } : r
  );

  saveReports(reports);
  return reports;
}
