const ROLE_DETAILS = {
  admin: {
    label: "Admin",
    modules: ["Users", "Orders", "Inventory", "Production", "Quality", "Accounts"],
    overview: [
      "Total Orders (Pending, In-Progress, Completed)",
      "Total Customers",
      "Total Products / Inventory Status",
      "Total Employees / Roles",
      "Revenue, Profit, and Expenses Charts",
    ],
    quickActions: [
      "Create/Update/Delete Users (assign roles)",
      "Add/Edit Products",
      "Add/Edit Suppliers",
      "Add/Edit Customers",
      "Configure System Settings",
    ],
    reports: [
      "Sales Reports (Daily/Weekly/Monthly)",
      "Inventory Reports",
      "Employee Performance Reports",
      "Production Reports",
    ],
    notifications: ["Low stock alerts", "Pending approvals"],
  },
  production_manager: {
    label: "Production Manager",
    modules: ["Production", "Inventory", "Quality"],
    overview: [
      "Daily Production Targets vs Achieved",
      "Work Order Status (Pending, In-progress, Completed)",
      "Inventory Status (Raw Materials)",
      "Machine Status (if integrated)",
    ],
    quickActions: [
      "Update Production Status",
      "Allocate tasks to workers",
      "Request raw materials",
    ],
    reports: ["Production Efficiency", "Material Consumption Reports", "Worker Performance"],
  },
  sales_manager: {
    label: "Sales Manager",
    modules: ["Orders"],
    overview: [
      "Orders Overview (Pending, In-progress, Delivered)",
      "Top Customers / Clients",
      "Monthly Revenue / Sales Chart",
      "Product-wise Sales Summary",
    ],
    quickActions: [
      "Create new Sales Orders",
      "Update Order Status",
      "Assign Orders to Sales Executives",
    ],
    reports: ["Sales Performance", "Customer Purchase History", "Revenue Trends"],
    notifications: ["New Customer registration alerts", "Pending approvals for discount requests"],
  },
  inventory_manager: {
    label: "Inventory Manager",
    modules: ["Inventory"],
    overview: [
      "Raw Material Stock Status",
      "Finished Goods Stock Status",
      "Low Stock Alerts",
      "Incoming / Outgoing Shipments",
    ],
    quickActions: [
      "Add/Edit Stock",
      "Record Incoming/Outgoing Stock",
      "Generate Stock Transfer Requests",
    ],
    reports: [
      "Stock Movement Report",
      "Expiry / Damaged Stock Reports",
      "Supplier-wise Material Usage",
    ],
  },
  accountant: {
    label: "Accountant / Finance",
    modules: ["Accounts"],
    overview: [
      "Total Revenue & Expenses",
      "Outstanding Payments / Receivables",
      "Pending Bills",
      "Profit & Loss Summary",
    ],
    quickActions: [
      "Add / Update Payment Records",
      "Generate Invoices",
      "Process Vendor Payments",
    ],
    reports: ["Financial Statements", "Customer Payment History", "Cash Flow Reports"],
  },
  sales_executive: {
    label: "Sales Executive",
    modules: ["Orders"],
    overview: ["Assigned Orders", "Customer List", "Sales Targets & Achievements"],
    quickActions: ["Update Order Status", "Add Customer Feedback"],
    reports: ["Personal Sales Report", "Target Achievement Chart"],
  },
  worker: {
    label: "Worker / Operator",
    modules: ["Production"],
    overview: ["Assigned Tasks / Work Orders", "Pending Tasks"],
    quickActions: ["Update Task Status (Started, Completed)", "Report Issues / Defects"],
    reports: ["Daily Productivity"],
  },
};

const FALLBACK_TAB_ORDER = ["Dashboard", "Users", "Orders", "Inventory", "Production", "Quality", "Accounts"];

export function getRoleDetails(roleName) {
  return ROLE_DETAILS[roleName];
}

export function getDisplayRoles(roleNames) {
  return roleNames.map((roleName) => getRoleDetails(roleName)?.label || roleName);
}

export function getAllowedTabs(roleNames) {
  const modules = new Set();
  roleNames.forEach((roleName) => {
    const details = getRoleDetails(roleName);
    if (!details) return;
    details.modules.forEach((moduleName) => modules.add(moduleName));
  });

  const tabs = ["Dashboard", ...FALLBACK_TAB_ORDER.filter((tab) => tab !== "Dashboard" && modules.has(tab))];
  return tabs;
}

export function getDashboardSections(roleNames) {
  const firstKnownRole = roleNames.find((roleName) => Boolean(getRoleDetails(roleName)));
  const role = firstKnownRole ? getRoleDetails(firstKnownRole) : null;

  if (!role) {
    return {
      title: "Dashboard",
      overview: ["No dashboard mapped for this role yet."],
      quickActions: [],
      reports: [],
      notifications: [],
    };
  }

  return {
    title: role.label,
    overview: role.overview || [],
    quickActions: role.quickActions || [],
    reports: role.reports || [],
    notifications: role.notifications || [],
  };
}
