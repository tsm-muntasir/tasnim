import React from "react";

export default function Layout({ tabs, activeTab, setActiveTab, onLogout, currentUser, children }) {
  return (
    <div className="container-fluid">
      <div className="row">
        <aside className="col-md-2 p-3 sidebar text-light">
          <h5 className="mb-4">Garments ERP</h5>
          <div className="small mb-3">
            <div>{currentUser?.full_name}</div>
            <div className="text-secondary">{currentUser?.email}</div>
          </div>
          <div className="nav flex-column gap-1">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab}
                className={`btn btn-sm text-start nav-link ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <button className="btn btn-outline-light btn-sm mt-4" onClick={onLogout}>
            Logout
          </button>
        </aside>
        <main className="col-md-10 p-4">{children}</main>
      </div>
    </div>
  );
}
