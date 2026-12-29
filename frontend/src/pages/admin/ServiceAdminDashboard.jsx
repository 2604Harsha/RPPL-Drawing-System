import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  DraftingCompass, LayoutDashboard, Users, ShieldCheck,
  FolderKanban, ScrollText, Settings, LogOut, Search,
  Bell, UserPlus, Activity, Menu, X, CheckCircle2,
  Clock, MoreVertical, Server, LoaderCircle, Files,
  GitBranch, ClipboardCheck, History, Send,
  ChartNoAxesCombined, PanelLeftClose, PanelLeftOpen,
  FilePenLine, FileCheck2, ChevronDown, RefreshCw,
} from "lucide-react";

import {
  PieChart, Pie, Cell, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, LineChart, Line,
} from "recharts";

import {
  fetchAdminStats,
  fetchUsers,
  createUser,
} from "../../services/adminService";

import "../../styles/ServiceAdminDashboard.css";

const BASE = "/dashboard/service_admin";

const menuGroups = [
  {
    title: "MAIN MENU",
    items: [
      { label: "Dashboard", path: BASE, icon: LayoutDashboard },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { label: "Users", path: `${BASE}/users`, icon: Users },
      { label: "Roles & Permissions", path: `${BASE}/roles`, icon: ShieldCheck },
      { label: "Projects", path: `${BASE}/projects`, icon: FolderKanban },
      { label: "Drawing Management", path: `${BASE}/drawings`, icon: Files },
    ],
  },
  {
    title: "WORKFLOW",
    items: [
      { label: "Workflow Management", path: `${BASE}/workflows`, icon: GitBranch },
      { label: "Review & Approvals", path: `${BASE}/approvals`, icon: ClipboardCheck },
      { label: "Revision History", path: `${BASE}/revisions`, icon: History },
      { label: "Transmittals", path: `${BASE}/transmittals`, icon: Send },
    ],
  },
  {
    title: "MONITORING",
    items: [
      { label: "Reports & Analytics", path: `${BASE}/reports`, icon: ChartNoAxesCombined },
      { label: "Audit Logs", path: `${BASE}/audit-logs`, icon: ScrollText },
    ],
  },
  {
    title: "CONFIGURATION",
    items: [
      { label: "System Settings", path: `${BASE}/settings`, icon: Settings },
    ],
  },
];

const roles = [
  "service_admin", "manager", "coordinator", "designer", "client",
];

const COLORS = ["#246bb0", "#f5b921", "#73a9df", "#0f3f6c", "#a6c8eb"];

const initialUser = {
  employee_id: "",
  full_name: "",
  email: "",
  password: "",
  role: "designer",
  department: "Structural",
};

const formatRole = (role = "") =>
  role.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

export default function ServiceAdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentUser = JSON.parse(
    sessionStorage.getItem("dms_user") || "{}"
  );

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    total_users: 0,
    active_users: 0,
    inactive_users: 0,
    role_counts: {},
  });

  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState("");
  const [newUser, setNewUser] = useState(initialUser);

  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      setApiError("");

      try {
        const [statsData, usersData] = await Promise.all([
          fetchAdminStats(),
          fetchUsers({
            search: searchQuery,
            role: roleFilter,
          }),
        ]);

        if (!cancelled) {
          setStats(statsData);
          setUsers(usersData);
        }
      } catch (err) {
        if (!cancelled) {
          setApiError(err.message || "Unable to load dashboard.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    const timer = setTimeout(loadDashboard, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery, roleFilter, refreshKey]);

  const handleLogout = async () => {
    const token = sessionStorage.getItem("dms_access_token");

    try {
      await fetch("http://127.0.0.1:8000/api/v1/auth/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      sessionStorage.removeItem("dms_access_token");
      sessionStorage.removeItem("dms_user");
      navigate("/login");
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      await createUser({
        employee_id: newUser.employee_id.trim(),
        full_name: newUser.full_name.trim(),
        email: newUser.email.trim().toLowerCase(),
        password: newUser.password,
        role: newUser.role,
        department: newUser.department.trim() || null,
      });

      setNewUser(initialUser);
      setShowAddModal(false);
      setSuccess("User created successfully.");
      setRefreshKey((key) => key + 1);

      setTimeout(() => setSuccess(""), 4000);
    } catch (err) {
      setSubmitError(err.message || "Unable to create user.");
    } finally {
      setSubmitting(false);
    }
  };

  const toggleSidebar = () => {
    if (window.innerWidth <= 860) {
      setMobileOpen((open) => !open);
    } else {
      setCollapsed((value) => !value);
    }
  };

  const roleData = roles.map((role) => ({
    name: formatRole(role),
    value: stats.role_counts?.[role] || 0,
  }));

  const accountData = [
    { name: "Active", value: stats.active_users || 0 },
    { name: "Inactive", value: stats.inactive_users || 0 },
  ];

  const kpis = [
    {
      label: "Total Users",
      value: stats.total_users,
      icon: Users,
      detail: "Registered accounts",
    },
    {
      label: "Active Users",
      value: stats.active_users,
      icon: CheckCircle2,
      detail: "Enabled accounts",
    },
    {
      label: "Inactive Users",
      value: stats.inactive_users,
      icon: Clock,
      detail: "Disabled accounts",
    },
    {
      label: "Total Roles",
      value: roles.length,
      icon: ShieldCheck,
      detail: "Configured role types",
    },
  ];

  return (
    <div className={`sa-shell ${collapsed ? "sa-collapsed" : ""}`}>
      <div className="sa-blueprint-bg" aria-hidden="true" />

      {mobileOpen && (
        <div
          className="sa-sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`sa-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sa-brand">
          <div className="sa-logo">
            <DraftingCompass size={25} />
          </div>

          <div className="sa-brand-text">
            <strong>RPPL DMS</strong>
            <span>Service Admin Console</span>
          </div>

          <button
            className="sa-mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sa-nav">
          {menuGroups.map((group) => (
            <div className="sa-nav-group" key={group.title}>
              <div className="sa-nav-heading">{group.title}</div>

              {group.items.map((item) => {
                const Icon = item.icon;

                const active =
                  item.path === BASE
                    ? location.pathname === BASE
                    : location.pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    title={item.label}
                    className={`sa-nav-item ${active ? "active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon size={19} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sa-sidebar-footer">
          <div className="sa-sidebar-account">
            <div className="sa-avatar">
              {(currentUser.full_name || "A").charAt(0).toUpperCase()}
            </div>

            <div className="sa-account-text">
              <strong>{currentUser.full_name || "Service Admin"}</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button
            className="sa-logout-btn"
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="sa-main">
        <header className="sa-topbar">
          <div className="sa-topbar-left">
            <button
              className="sa-icon-btn"
              onClick={toggleSidebar}
              aria-label="Toggle sidebar"
            >
              {collapsed ? (
                <PanelLeftOpen size={21} />
              ) : (
                <PanelLeftClose size={21} />
              )}
            </button>

            <div>
              <h1>Admin Dashboard</h1>
              <p>RPPL DMS / Dashboard</p>
            </div>
          </div>

          <div className="sa-topbar-right">
            <button
              className="sa-btn-gold"
              onClick={() => {
                setSubmitError("");
                setShowAddModal(true);
              }}
            >
              <UserPlus size={17} />
              <span>Add User</span>
            </button>

            <div className="sa-notification-wrap">
              <button
                className="sa-icon-btn"
                aria-label="Notifications"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={19} />
              </button>

              {showNotifications && (
                <div className="sa-notification-panel">
                  <strong>Notifications</strong>
                  <p>No new notifications.</p>
                </div>
              )}
            </div>

            <div className="sa-profile-pill">
              <div className="sa-avatar">
                {(currentUser.full_name || "A").charAt(0).toUpperCase()}
              </div>

              <div className="sa-profile-meta">
                <strong>{currentUser.full_name || "Service Admin"}</strong>
                <span>Service Administrator</span>
              </div>
            </div>
          </div>
        </header>

        <main className="sa-content">
          <div className="sa-overview-header">
            <div>
              <h2>Dashboard Overview</h2>
              <p>Monitor users, roles and system activities.</p>
            </div>

            <button
              className="sa-btn-ghost"
              onClick={() => setRefreshKey((key) => key + 1)}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {apiError && (
            <div className="sa-error" role="alert">{apiError}</div>
          )}

          {success && (
            <div className="sa-success" role="status">{success}</div>
          )}

          {/* KPI CARDS */}
          <section className="sa-kpi-grid">
            {kpis.map(({ label, value, icon: Icon, detail }) => (
              <div className="sa-glass-card sa-kpi-card" key={label}>
                <div>
                  <span className="sa-kpi-label">{label}</span>
                  <div className="sa-kpi-value">
                    {loading ? "—" : value ?? 0}
                  </div>
                  <span className="sa-kpi-trend">{detail}</span>
                </div>

                <div className="sa-kpi-icon">
                  <Icon size={23} />
                </div>
              </div>
            ))}
          </section>

          {/* LIVE USER CHARTS */}
          <section className="sa-chart-grid">
            <div className="sa-glass-card sa-chart-panel">
              <div className="sa-chart-heading">
                <div>
                  <h3>User Role Distribution</h3>
                  <p>Registered users by role</p>
                </div>
                <Users size={21} />
              </div>

              <div className="sa-chart-body">
                <ResponsiveContainer width="100%" height={270}>
                  <PieChart>
                    <Pie
                      data={roleData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="52%"
                      outerRadius="78%"
                      paddingAngle={3}
                    >
                      {roleData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="sa-glass-card sa-chart-panel">
              <div className="sa-chart-heading">
                <div>
                  <h3>Account Status</h3>
                  <p>Active and inactive accounts</p>
                </div>
                <Activity size={21} />
              </div>

              <div className="sa-chart-body">
                <ResponsiveContainer width="100%" height={270}>
                  <BarChart data={accountData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#dce8f5" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="value" name="Users" radius={[8, 8, 0, 0]}>
                      <Cell fill="#246bb0" />
                      <Cell fill="#f5b921" />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          {/* USER MANAGEMENT */}
          <section className="sa-glass-card sa-table-panel">
            <div className="sa-panel-header">
              <div>
                <h2>Recent Users</h2>
                <p>Manage registered DMS accounts</p>
              </div>

              <div className="sa-filters">
                <div className="sa-search-box">
                  <Search size={16} />
                  <input
                    placeholder="Search name, ID, email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <select
                  className="sa-select"
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <option value="all">All Roles</option>
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {formatRole(role)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sa-table-wrap">
              <table className="sa-table">
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Name & Email</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="sa-empty-row">
                        <LoaderCircle size={18} className="sa-spin" />
                        {" "}Loading users...
                      </td>
                    </tr>
                  ) : users.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="sa-empty-row">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id}>
                        <td className="sa-mono">{user.employee_id}</td>
                        <td>
                          <div className="sa-user-cell">
                            <strong>{user.full_name}</strong>
                            <span>{user.email}</span>
                          </div>
                        </td>
                        <td>
                          <span className="sa-role-chip">
                            {formatRole(user.role)}
                          </span>
                        </td>
                        <td>{user.department || "—"}</td>
                        <td>
                          <span className={`sa-status-badge ${
                            user.is_active ? "active" : "invited"
                          }`}>
                            {user.is_active ? "Active" : "Inactive"}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

      {/* CREATE USER MODAL */}
      {showAddModal && (
        <div
          className="sa-modal-backdrop"
          onClick={() => !submitting && setShowAddModal(false)}
        >
          <div
            className="sa-glass-card sa-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sa-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sa-modal-header">
              <h2 id="sa-modal-title">Add New User</h2>
              <button
                className="sa-close-btn"
                onClick={() => setShowAddModal(false)}
                disabled={submitting}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <form className="sa-modal-form" onSubmit={handleAddUser}>
              {[
                ["employee_id", "Employee ID", "text", "EMP-045"],
                ["full_name", "Full Name", "text", "Enter full name"],
                ["email", "Email Address", "email", "name@rithwikprojects.com"],
                ["password", "Temporary Password", "password", "Minimum 8 characters"],
              ].map(([key, label, type, placeholder]) => (
                <label key={key}>
                  {label}
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={newUser[key]}
                    minLength={key === "password" ? 8 : undefined}
                    required
                    onChange={(e) =>
                      setNewUser({ ...newUser, [key]: e.target.value })
                    }
                  />
                </label>
              ))}

              <div className="sa-modal-row">
                <label>
                  Role
                  <select
                    value={newUser.role}
                    onChange={(e) =>
                      setNewUser({ ...newUser, role: e.target.value })
                    }
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {formatRole(role)}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Department
                  <input
                    value={newUser.department}
                    onChange={(e) =>
                      setNewUser({ ...newUser, department: e.target.value })
                    }
                  />
                </label>
              </div>

              {submitError && (
                <div className="sa-error" role="alert">{submitError}</div>
              )}

              <div className="sa-modal-actions">
                <button
                  type="button"
                  className="sa-btn-ghost"
                  disabled={submitting}
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="sa-btn-gold"
                  disabled={submitting}
                >
                  {submitting ? "Creating..." : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}