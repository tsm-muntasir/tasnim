import React from "react";

function SectionCard({ title, items }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="col-md-6">
      <div className="card p-3 shadow-sm h-100">
        <h6>{title}</h6>
        <ul className="mb-0">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function DashboardPage({ roleTitle, roleLabels, sections }) {
  return (
    <div>
      <h3>{roleTitle} Dashboard</h3>
      <p className="text-muted mb-4">Roles: {roleLabels.join(", ")}</p>
      <div className="row g-3">
        <SectionCard title="Overview Panels" items={sections.overview} />
        <SectionCard title="Quick Actions" items={sections.quickActions} />
        <SectionCard title="Reports & Analytics" items={sections.reports} />
        <SectionCard title="Notifications" items={sections.notifications} />
      </div>
    </div>
  );
}
