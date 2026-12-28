import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  DraftingCompass,
  LayoutDashboard,
  Users,
  ShieldCheck,
  FolderKanban,
  ScrollText,
  Settings,
  LogOut,
  Search,
  Bell,
  UserPlus,
  Activity,
  Menu,
  X,
  CheckCircle2,
  Clock,
  MoreVertical,
  Server,
  LoaderCircle,
} from "lucide-react";

import {
  fetchAdminStats,
  fetchUsers,
  createUser,
} from "../../services/adminService";

import "../../styles/serviceAdminDashboard.css";

const navItems = [
  { label: "Dashboard", path: "/dashboard/service_admin", icon: LayoutDashboard },
  { label: "Users", path: "/dashboard/service_admin/users", icon: Users },
  { label: "Roles & Permissions", path: "/dashboard/service_admin/roles", icon: ShieldCheck },
  { label: "Projects", path: "/dashboard/service_admin/projects", icon: FolderKanban },
  { label: "Audit Logs", path: "/dashboard/service_admin/audit-logs", icon: ScrollText },
  { label: "System Settings", path: "/dashboard/service_admin/settings", icon: Settings },
];

const recentLogs = [
  { id: 1, action: "New role permissions updated for Designer", user: "Service Admin", time: "10 mins ago" },
  { id: 2, action: "SMTP email relay verified successfully", user: "System", time: "2 hrs ago" },
  { id: 3, action: "Database health check passed", user: "System", time: "Today" },
];

export default function ServiceAdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = JSON.parse(sessionStorage.getItem("dms_user") || "{}");

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Live backend state
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    total_users: 0,
    active_users: 0,
    inactive_users: 0,
    role_counts: {},
  });
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  // Add User Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [newUser, setNewUser] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    password: "",
    role: "designer",
    department: "Structural",
  });

  // Load stats and users from backend whenever filters change
  useEffect(() => {
    let cancelled = false;

    async function loadDashboard() {
      setLoading(true);
      setApiError("");
      try {
        const [statsData, usersData] = await Promise.all([
          fetchAdminStats(),
          fetchUsers({ search: searchQuery, role: roleFilter }),
        ]);

        if (!cancelled) {
          setStats(statsData);
          setUsers(usersData);
        }
      } catch (err) {
        if (!cancelled) {
          setApiError(err.message || "Failed to load dashboard data.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDashboard();
    return () => {
      cancelled = true;
    };
  }, [searchQuery, roleFilter]);

  const handleLogout = async () => {
    const token = sessionStorage.getItem("dms_access_token");
    try {
      await fetch("http://127.0.0.1:8000/api/v1/auth/logout", {
        method: "POST",
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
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
    setSubmitError("");
    setSubmitting(true);

    try {
      await createUser({
        employee_id: newUser.employee_id.trim(),
        full_name: newUser.full_name.trim(),
        email: newUser.email.trim().toLowerCase(),
        password: newUser.password,
        role: newUser.role,
        department: newUser.department.trim() || null,
      });

      setNewUser({
        employee_id: "",
        full_name: "",
        email: "",
        password: "",
        role: "designer",
        department: "Structural",
      });
      setShowAddModal(false);

      // Refresh live stats & user table
      const [statsData, usersData] = await Promise.all([
        fetchAdminStats(),
        fetchUsers({ search: searchQuery, role: roleFilter }),
      ]);
      setStats(statsData);
      setUsers(usersData);
    } catch (err) {
      setSubmitError(err.message || "Unable to create user.");
    } finally {
      setSubmitting(false);
    }
  };

  const roleCounts = stats.role_counts || {};
  const totalUsersCount = stats.total_users || 0;

  return (
    <div className="sa-shell">
      <div className="sa-blueprint-bg" aria-hidden="true" />

      {/* SIDEBAR */}
      <aside className={`sa-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sa-brand">
          <div className="sa-logo">
            <DraftingCompass size={22} />
          </div>
          <div className="sa-brand-text">
            <strong>RPPL DMS</strong>
            <span>Service Admin Console</span>
          </div>
          <button
            className="sa-mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sa-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={`sa-nav-item ${isActive ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="sa-sidebar-footer">
          <div className="sa-sidebar-status">
            <span className="sa-dot-online" />
            <span>API & SMTP Online</span>
          </div>
          <button className="sa-logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="sa-main">
        {/* TOPBAR */}
        <header className="sa-topbar">
          <div className="sa-topbar-left">
            <button
              className="sa-mobile-menu"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>
            <div>
              <h1>Service Admin Overview</h1>
              <p>Manage users, roles, projects & system health</p>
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
              <UserPlus size={16} />
              <span>Add User</span>
            </button>

            <button className="sa-icon-btn" aria-label="Notifications">
              <Bell size={18} />
              <span className="sa-notif-badge">3</span>
            </button>

            <div className="sa-profile-pill">
              <div className="sa-avatar">
                {(currentUser.full_name || "A").charAt(0).toUpperCase()}
              </div>
              <div className="sa-profile-meta">
                <strong>{currentUser.full_name || "Service Admin"}</strong>
                <span>{currentUser.email || "admin@rithwikprojects.com"}</span>
              </div>
            </div>
          </div>
        </header>

        {/* DASHBOARD BODY */}
        <main className="sa-content">
          {apiError && (
            <div
              className="sa-glass-card"
              style={{
                padding: "12px 16px",
                borderColor: "rgba(248, 113, 113, 0.5)",
                color: "#fca5a5",
                fontSize: "13px",
              }}
              role="alert"
            >
              {apiError}
            </div>
          )}

          {/* KPI CARDS */}
          <section className="sa-kpi-grid">
            <div className="sa-glass-card sa-kpi-card">
              <div>
                <span className="sa-kpi-label">Total Users</span>
                <div className="sa-kpi-value">{stats.total_users}</div>
                <span className="sa-kpi-trend positive">Live from DB</span>
              </div>
              <div className="sa-kpi-icon">
                <Users size={22} />
              </div>
            </div>

            <div className="sa-glass-card sa-kpi-card">
              <div>
                <span className="sa-kpi-label">Active Users</span>
                <div className="sa-kpi-value">{stats.active_users}</div>
                <span className="sa-kpi-trend positive">Enabled accounts</span>
              </div>
              <div className="sa-kpi-icon">
                <CheckCircle2 size={22} />
              </div>
            </div>

            <div className="sa-glass-card sa-kpi-card">
              <div>
                <span className="sa-kpi-label">Inactive Users</span>
                <div className="sa-kpi-value">{stats.inactive_users}</div>
                <span className="sa-kpi-trend neutral">Disabled accounts</span>
              </div>
              <div className="sa-kpi-icon">
                <Activity size={22} />
              </div>
            </div>

            <div className="sa-glass-card sa-kpi-card">
              <div>
                <span className="sa-kpi-label">System Health</span>
                <div className="sa-kpi-value">100%</div>
                <span className="sa-kpi-trend positive">PostgreSQL · OK</span>
              </div>
              <div className="sa-kpi-icon">
                <Server size={22} />
              </div>
            </div>
          </section>

          {/* LOWER GRID: USER TABLE + SIDE PANELS */}
          <section className="sa-workspace-grid">
            {/* USER MANAGEMENT TABLE */}
            <div className="sa-glass-card sa-table-panel">
              <div className="sa-panel-header">
                <h2>User Management</h2>

                <div className="sa-filters">
                  <div className="sa-search-box">
                    <Search size={16} />
                    <input
                      type="text"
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
                    <option value="service_admin">Service Admin</option>
                    <option value="manager">Manager</option>
                    <option value="coordinator">Coordinator</option>
                    <option value="designer">Designer</option>
                    <option value="client">Client</option>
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
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="6" className="sa-empty-row">
                          <LoaderCircle
                            size={18}
                            style={{
                              verticalAlign: "middle",
                              marginRight: "8px",
                            }}
                          />
                          Loading users...
                        </td>
                      </tr>
                    ) : users.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="sa-empty-row">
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
                              {user.role.replace("_", " ")}
                            </span>
                          </td>
                          <td>{user.department || "—"}</td>
                          <td>
                            <span
                              className={`sa-status-badge ${
                                user.is_active ? "active" : "invited"
                              }`}
                            >
                              {user.is_active ? (
                                <CheckCircle2 size={13} />
                              ) : (
                                <Clock size={13} />
                              )}
                              {user.is_active ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td>
                            <button
                              className="sa-row-action"
                              aria-label={`Actions for ${user.full_name}`}
                            >
                              <MoreVertical size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* RIGHT SIDEBAR PANELS */}
            <div className="sa-side-stack">
              <div className="sa-glass-card sa-side-panel">
                <h3>Role Distribution</h3>
                <div className="sa-role-bars">
                  {[
                    "manager",
                    "designer",
                    "coordinator",
                    "client",
                    "service_admin",
                  ].map((role) => {
                    const count = roleCounts[role] || 0;
                    const pct = totalUsersCount
                      ? Math.round((count / totalUsersCount) * 100)
                      : 0;
                    return (
                      <div key={role} className="sa-bar-item">
                        <div className="sa-bar-label">
                          <span>{role.replace("_", " ")}</span>
                          <strong>{count}</strong>
                        </div>
                        <div className="sa-bar-track">
                          <div
                            className="sa-bar-fill"
                            style={{ width: `${count > 0 ? Math.max(pct, 6) : 0}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="sa-glass-card sa-side-panel">
                <h3>Recent Audit Activity</h3>
                <div className="sa-log-list">
                  {recentLogs.map((log) => (
                    <div key={log.id} className="sa-log-item">
                      <span className="sa-log-dot" />
                      <div>
                        <p>{log.action}</p>
                        <span>
                          {log.user} · {log.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* ADD USER MODAL */}
      {showAddModal && (
        <div
          className="sa-modal-backdrop"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="sa-glass-card sa-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sa-modal-header">
              <h2>Add New User</h2>
              <button
                className="sa-mobile-close show"
                onClick={() => setShowAddModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form className="sa-modal-form" onSubmit={handleAddUser}>
              <label>
                Employee ID
                <input
                  type="text"
                  placeholder="e.g., EMP-045"
                  value={newUser.employee_id}
                  onChange={(e) =>
                    setNewUser({ ...newUser, employee_id: e.target.value })
                  }
                  required
                />
              </label>

              <label>
                Full Name
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={newUser.full_name}
                  onChange={(e) =>
                    setNewUser({ ...newUser, full_name: e.target.value })
                  }
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  placeholder="name@rithwikprojects.com"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  required
                />
              </label>

              <label>
                Temporary Password (min 8 chars)
                <input
                  type="password"
                  placeholder="Enter initial password"
                  minLength={8}
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                  required
                />
              </label>

              <div className="sa-modal-row">
                <label>
                  Role
                  <select
                    value={newUser.role}
                    onChange={(e) =>
                      setNewUser({ ...newUser, role: e.target.value })
                    }
                  >
                    <option value="service_admin">Service Admin</option>
                    <option value="manager">Manager</option>
                    <option value="coordinator">Coordinator</option>
                    <option value="designer">Designer</option>
                    <option value="client">Client</option>
                  </select>
                </label>

                <label>
                  Department
                  <input
                    type="text"
                    value={newUser.department}
                    onChange={(e) =>
                      setNewUser({ ...newUser, department: e.target.value })
                    }
                  />
                </label>
              </div>

              {submitError && (
                <p
                  role="alert"
                  style={{
                    color: "#fca5a5",
                    fontSize: "12px",
                    margin: "2px 0 0",
                  }}
                >
                  {submitError}
                </p>
              )}

              <div className="sa-modal-actions">
                <button
                  type="button"
                  className="sa-btn-ghost"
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