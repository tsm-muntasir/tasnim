import React, { useEffect, useMemo, useState } from "react";
import Layout from "./components/Layout";
import LoginForm from "./components/LoginForm";
import DashboardPage from "./pages/DashboardPage";
import ModulePage from "./pages/ModulePage";
import { getCurrentUser } from "./api/client";
import { getAllowedTabs, getDashboardSections, getDisplayRoles } from "./rbac";

const configs = {
  Users: {
    endpoint: "/users",
    fields: [
      { name: "full_name", label: "Full Name" },
      { name: "email", label: "Email" },
      { name: "password", label: "Password", type: "password" },
      { name: "role_names", label: "Role Names (comma)" },
    ],
    transform: (f) => ({
      ...f,
      role_names: String(f.role_names || "")
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
    }),
  },
  Orders: {
    endpoint: "/orders",
    fields: [
      { name: "order_no", label: "Order No" },
      { name: "buyer_name", label: "Buyer" },
      { name: "style_code", label: "Style" },
      { name: "quantity", label: "Quantity", type: "number" },
      { name: "unit_price", label: "Unit Price", type: "number" },
      { name: "due_date", label: "Due Date", type: "date" },
      { name: "status", label: "Status", required: false },
      { name: "notes", label: "Notes", required: false },
    ],
  },
  Inventory: {
    endpoint: "/inventory",
    fields: [
      { name: "sku", label: "SKU" },
      { name: "name", label: "Item" },
      { name: "category", label: "Category" },
      { name: "unit", label: "Unit" },
      { name: "quantity_on_hand", label: "Qty On Hand", type: "number" },
      { name: "reorder_level", label: "Reorder Level", type: "number" },
    ],
  },
  Production: {
    endpoint: "/production",
    fields: [
      { name: "batch_no", label: "Batch No" },
      { name: "order_id", label: "Order ID", type: "number" },
      { name: "line_name", label: "Line" },
      { name: "planned_qty", label: "Planned Qty", type: "number" },
      { name: "produced_qty", label: "Produced Qty", type: "number", required: false },
      { name: "start_date", label: "Start Date", type: "date" },
      { name: "end_date", label: "End Date", type: "date", required: false },
      { name: "status", label: "Status", required: false },
    ],
  },
  Quality: {
    endpoint: "/quality",
    fields: [
      { name: "production_batch_id", label: "Batch ID", type: "number" },
      { name: "check_date", label: "Check Date", type: "date" },
      { name: "defect_type", label: "Defect Type" },
      { name: "defect_count", label: "Defect Count", type: "number" },
      { name: "severity", label: "Severity" },
      { name: "corrective_action", label: "Action", required: false },
      { name: "status", label: "Status", required: false },
    ],
  },
  Accounts: {
    endpoint: "/accounts",
    fields: [
      { name: "voucher_no", label: "Voucher No" },
      { name: "entry_date", label: "Entry Date", type: "date" },
      { name: "account_head", label: "Account Head" },
      { name: "entry_type", label: "Type" },
      { name: "amount", label: "Amount", type: "number" },
      { name: "description", label: "Description", required: false },
    ],
  },
};

function WrappedModule({ title }) {
  const config = useMemo(() => configs[title], [title]);
  const transform = config?.transform || ((x) => x);

  if (!config) {
    return <div className="alert alert-warning">Module not available for this role.</div>;
  }

  return <ModulePage title={title} endpoint={config.endpoint} fields={config.fields} transform={transform} />;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(localStorage.getItem("erp_token")));
  const [currentUser, setCurrentUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(false);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!isLoggedIn) return;
    let mounted = true;

    async function loadUser() {
      setLoadingUser(true);
      setAuthError("");
      try {
        const user = await getCurrentUser();
        if (mounted) setCurrentUser(user);
      } catch {
        localStorage.removeItem("erp_token");
        if (mounted) {
          setIsLoggedIn(false);
          setCurrentUser(null);
          setAuthError("Session expired. Please sign in again.");
        }
      } finally {
        if (mounted) setLoadingUser(false);
      }
    }

    loadUser();
    return () => {
      mounted = false;
    };
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <LoginForm onLoggedIn={() => setIsLoggedIn(true)} errorMessage={authError} />;
  }

  if (loadingUser || !currentUser) {
    return <div className="p-4">Loading dashboard...</div>;
  }

  const roleNames = (currentUser.roles || []).map((r) => r.name);
  const tabs = getAllowedTabs(roleNames);
  const roleLabels = getDisplayRoles(roleNames);
  const sections = getDashboardSections(roleNames);
  const selectedTab = tabs.includes(activeTab) ? activeTab : "Dashboard";

  let content = <DashboardPage roleTitle={sections.title} roleLabels={roleLabels} sections={sections} />;
  if (selectedTab !== "Dashboard") {
    content = <WrappedModule title={selectedTab} />;
  }

  return (
    <Layout
      tabs={tabs}
      activeTab={selectedTab}
      setActiveTab={setActiveTab}
      currentUser={currentUser}
      onLogout={() => {
        localStorage.removeItem("erp_token");
        setCurrentUser(null);
        setIsLoggedIn(false);
      }}
    >
      {content}
    </Layout>
  );
}
