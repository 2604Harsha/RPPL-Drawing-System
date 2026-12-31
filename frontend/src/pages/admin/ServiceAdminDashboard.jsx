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
  X,
  CheckCircle2,
  Clock,
  LoaderCircle,
  Files,
  GitBranch,
  ClipboardCheck,
  History,
  Send,
  ChartNoAxesCombined,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  RefreshCw,
  FileCheck2,
  FileClock,
  FileWarning,
  Building2,
  PencilRuler,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from "recharts";

import {
  fetchAdminStats,
  fetchUsers,
  createUser,
} from "../../services/adminService";

import "../../styles/ServiceAdminDashboard.css";

const BASE = "/dashboard/service_admin";

// Industrial DMS chart palette: steel blue, safety amber, approval green,
// muted lavender and technical blue-grey.
const COLORS = [
  "#7896AD",
  "#D7A04B",
  "#83AA91",
  "#A39DBF",
  "#A7C4D5",
];

const BAR_SIZE = 50;
const BAR_CATEGORY_GAP = "35%";

const roles = [
  "service_admin",
  "client",
  "coordinator",
  "manager",
  "designer",
  "checker",
  "approver",
];

const initialUser = {
  employee_id: "",
  full_name: "",
  email: "",
  password: "",
  role: "designer",
  department: "Structural",
};

const emptyStats = {
  total_users: 0,
  active_users: 0,
  inactive_users: 0,
  role_counts: {},
};

const formatRole = (role = "") =>
  role.replaceAll("_", " ").replace(/\b\w/g, (character) => character.toUpperCase());

const menuGroups = [
  {
    title: "MANAGEMENT",
    items: [
      { label: "Users", path: `${BASE}/users`, icon: Users },
      { label: "Roles & Permissions", path: `${BASE}/roles`, icon: ShieldCheck },
      { label: "Projects", path: `${BASE}/projects`, icon: Building2 },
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

// ======================================================
// REUSABLE COMPONENTS
// ======================================================

function KpiCard({ label, value = 0, detail, icon: Icon }) {
  return (
    <div className="sa-kpi-card">
      <div>
        <span className="sa-kpi-label">{label}</span>
        <div className="sa-kpi-value">
          {typeof value === "number" ? value.toLocaleString("en-IN") : value}
        </div>
        {detail && <span className="sa-kpi-trend">{detail}</span>}
      </div>

      <div className="sa-kpi-icon">{Icon && <Icon size={23} />}</div>
    </div>
  );
}

function PageHeader({ title, description, children }) {
  return (
    <div className="sa-overview-header">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}

function EmptyChart({ message = "No data available" }) {
  return (
    <div className="sa-empty-row" style={{ minHeight: 240 }}>
      <div>
        <ChartNoAxesCombined size={30} />
        <p>{message}</p>
      </div>
    </div>
  );
}

function EmptyTableRow({ colSpan = 5, message = "No records available." }) {
  return (
    <tr>
      <td colSpan={colSpan} className="sa-empty-row">
        {message}
      </td>
    </tr>
  );
}

// ======================================================
// DASHBOARD OVERVIEW
// ======================================================

function OverviewPage() {
  const overviewKpis = [
    {
      label: "Total Projects",
      value: 0,
      detail: "Registered projects",
      icon: FolderKanban,
    },
    {
      label: "Total Drawings",
      value: 0,
      detail: "Across all projects",
      icon: Files,
    },
    {
      label: "Pending Reviews",
      value: 0,
      detail: "Awaiting verification",
      icon: FileClock,
    },
    {
      label: "Approved Drawings",
      value: 0,
      detail: "Approved and released",
      icon: CheckCircle2,
    },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard Overview"
        description="Monitor construction projects, drawing submissions and engineering document workflows."
      />

      <section className="sa-kpi-grid">
        {overviewKpis.map((item) => (
          <KpiCard key={item.label} {...item} />
        ))}
      </section>

      <section className="sa-chart-grid">
        <div className="sa-card sa-chart-panel">
          <div className="sa-chart-heading">
            <div>
              <h3>Drawing Status Distribution</h3>
              <p>Overall drawing lifecycle status</p>
            </div>
            <Files size={21} />
          </div>
          <div className="sa-chart-body">
            <EmptyChart message="No drawing status data available." />
          </div>
        </div>

        <div className="sa-card sa-chart-panel">
          <div className="sa-chart-heading">
            <div>
              <h3>Project Drawing Workload</h3>
              <p>Number of drawings by project</p>
            </div>
            <FolderKanban size={21} />
          </div>
          <div className="sa-chart-body">
            <EmptyChart message="No project workload data available." />
          </div>
        </div>
      </section>

      <section className="sa-card sa-table-panel">
        <div className="sa-panel-header">
          <div>
            <h2>Recent Project Activity</h2>
            <p>Project-wise drawing summary</p>
          </div>
        </div>

        <div className="sa-table-wrap">
          <table className="sa-table">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Total Drawings</th>
                <th>Project Status</th>
              </tr>
            </thead>
            <tbody>
              <EmptyTableRow colSpan={3} />
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

// ======================================================
// ADMIN ACCOUNT STATISTICS
// ======================================================

function AdminAccountStatisticsPage({
  stats,
  users,
  loading,
  searchQuery,
  setSearchQuery,
  roleFilter,
  setRoleFilter,
  roleData,
  accountData,
  refresh,
}) {
  return (
    <>
      <PageHeader
        title="Admin Account Statistics"
        description="Monitor registered DMS accounts, account status and role distribution."
      >
        <button className="sa-btn-ghost" onClick={refresh} disabled={loading}>
          <RefreshCw size={16} />
          Refresh
        </button>
      </PageHeader>

      <section className="sa-kpi-grid">
        <KpiCard
          label="Total Users"
          value={stats.total_users || 0}
          detail="Registered accounts"
          icon={Users}
        />
        <KpiCard
          label="Active Users"
          value={stats.active_users || 0}
          detail="Enabled accounts"
          icon={CheckCircle2}
        />
        <KpiCard
          label="Inactive Users"
          value={stats.inactive_users || 0}
          detail="Disabled accounts"
          icon={Clock}
        />
        <KpiCard
          label="Configured Roles"
          value={roles.length}
          detail="Available role types"
          icon={ShieldCheck}
        />
      </section>

      <section className="sa-chart-grid">
        <div className="sa-card sa-chart-panel">
          <div className="sa-chart-heading">
            <div>
              <h3>User Role Distribution</h3>
              <p>Registered accounts by role</p>
            </div>
            <Users size={21} />
          </div>

          <div className="sa-chart-body">
            {roleData.length === 0 ? (
              <EmptyChart message="No user role data available." />
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={roleData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius="50%"
                    outerRadius="75%"
                    paddingAngle={3}
                  >
                    {roleData.map((item, index) => (
                      <Cell
                        key={item.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="sa-card sa-chart-panel">
          <div className="sa-chart-heading">
            <div>
              <h3>Account Status</h3>
              <p>Active and inactive user accounts</p>
            </div>
            <Activity size={21} />
          </div>

          <div className="sa-chart-body">
            {accountData.length === 0 ? (
              <EmptyChart message="No account status data available." />
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={accountData}
                  barSize={BAR_SIZE}
                  barCategoryGap={BAR_CATEGORY_GAP}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar
                    dataKey="value"
                    name="Users"
                    barSize={BAR_SIZE}
                    radius={[5, 5, 0, 0]}
                  >
                    {accountData.map((item, index) => (
                      <Cell
                        key={item.name}
                        fill={index === 0 ? "#83AA91" : "#D7A04B"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </section>

      <section className="sa-card sa-table-panel">
        <div className="sa-panel-header">
          <div>
            <h2>Registered DMS Users</h2>
            <p>Search and filter user accounts</p>
          </div>

          <div className="sa-filters">
            <div className="sa-search-box">
              <Search size={16} />
              <input
                placeholder="Search name, ID, email..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </div>

            <select
              className="sa-select"
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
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
                    <LoaderCircle size={18} />
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <EmptyTableRow colSpan={5} message="No users found." />
              ) : (
                users.map((user) => (
                  <tr key={user.id}>
                    <td className="sa-mono">{user.employee_id || "—"}</td>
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
                      <span
                        className={`sa-status-badge ${
                          user.is_active ? "active" : "invited"
                        }`}
                      >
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
    </>
  );
}

// ======================================================
// PROJECT STATISTICS
// ======================================================

function ProjectStatisticsPage() {
  const [filter, setFilter] = useState("all");

  // Connect this array to your project statistics API when available.
  const projectStats = [];

  const filteredProjects =
    filter === "all"
      ? projectStats
      : projectStats.filter((project) => String(project.id) === filter);

  const total = filteredProjects.reduce(
    (sum, item) => sum + (item.total || 0),
    0
  );

  const approved = filteredProjects.reduce(
    (sum, item) => sum + (item.approved || 0),
    0
  );

  const pending = filteredProjects.reduce(
    (sum, item) => sum + (item.pending || 0),
    0
  );

  const preparation = filteredProjects.reduce(
    (sum, item) => sum + (item.preparation || 0),
    0
  );

  const fullyApproved = filteredProjects.filter(
    (item) => item.total > 0 && item.approved === item.total
  ).length;

  return (
    <>
      <PageHeader
        title="Project Statistics"
        description="Monitor project-wise drawing progress, workload and performance."
      >
        <select
          className="sa-select"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">All Projects</option>
          {projectStats.map((project) => (
            <option key={project.id} value={String(project.id)}>
              {project.name}
            </option>
          ))}
        </select>
      </PageHeader>

      <section className="sa-kpi-grid">
        <KpiCard
          label="Total Projects"
          value={filteredProjects.length}
          detail="Projects displayed"
          icon={FolderKanban}
        />
        <KpiCard
          label="Total Drawings"
          value={total}
          detail="Across selected projects"
          icon={Files}
        />
        <KpiCard
          label="Approved Drawings"
          value={approved}
          detail="Approved drawings"
          icon={CheckCircle2}
        />
        <KpiCard
          label="Pending Drawings"
          value={pending}
          detail="Awaiting review"
          icon={Clock}
        />
        <KpiCard
          label="Under Preparation"
          value={preparation}
          detail="Being developed"
          icon={PencilRuler}
        />
        <KpiCard
          label="Fully Approved Projects"
          value={fullyApproved}
          detail="All drawings approved"
          icon={CheckCircle2}
        />
      </section>

      <section className="sa-card sa-chart-panel">
        <div className="sa-chart-heading">
          <div>
            <h3>Project-wise Drawing Progress</h3>
            <p>Approved, pending and preparation drawings</p>
          </div>
          <ChartNoAxesCombined size={21} />
        </div>

        <div className="sa-chart-body">
          {filteredProjects.length === 0 ? (
            <EmptyChart message="No project statistics available." />
          ) : (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={filteredProjects}
                barSize={BAR_SIZE}
                barCategoryGap={BAR_CATEGORY_GAP}
                margin={{ top: 15, right: 15, left: 0, bottom: 45 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="name"
                  angle={-15}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="approved"
                  name="Approved"
                  stackId="a"
                  fill="#83AA91"
                />
                <Bar
                  dataKey="pending"
                  name="Pending"
                  stackId="a"
                  fill="#D7A04B"
                />
                <Bar
                  dataKey="preparation"
                  name="Preparation"
                  stackId="a"
                  fill="#7896AD"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      <section className="sa-card sa-table-panel">
        <div className="sa-panel-header">
          <div>
            <h2>Project Performance Details</h2>
            <p>Detailed drawing progress by project</p>
          </div>
        </div>

        <div className="sa-table-wrap">
          <table className="sa-table">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Total</th>
                <th>Approved</th>
                <th>Pending</th>
                <th>Preparation</th>
                <th>Completion</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.length === 0 ? (
                <EmptyTableRow colSpan={6} />
              ) : (
                filteredProjects.map((project) => {
                  const completion = project.total
                    ? Math.round((project.approved / project.total) * 100)
                    : 0;

                  return (
                    <tr key={project.id}>
                      <td><strong>{project.name}</strong></td>
                      <td>{project.total || 0}</td>
                      <td>{project.approved || 0}</td>
                      <td>{project.pending || 0}</td>
                      <td>{project.preparation || 0}</td>
                      <td>
                        <div className="sa-user-cell">
                          <strong>{completion}%</strong>
                          <div className="sa-progress-track">
                            <div
                              className="sa-progress-fill"
                              style={{ width: `${completion}%` }}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

// ======================================================
// DRAWING STATISTICS
// ======================================================

function DrawingStatisticsPage() {
  const [period, setPeriod] = useState("This Year");

  // Connect these datasets to your drawing statistics API when available.
  const monthlyData = [];
  const disciplineStats = [];
  const revisionStats = [];

  const drawingKpis = [
    { label: "Total Drawings", value: 0, icon: Files },
    { label: "Approved", value: 0, icon: FileCheck2 },
    { label: "Pending Checker", value: 0, icon: ClipboardCheck },
    { label: "Pending Approver", value: 0, icon: ShieldCheck },
    { label: "Under Revision", value: 0, icon: History },
    { label: "Overdue", value: 0, icon: FileWarning },
  ];

  return (
    <>
      <PageHeader
        title="Drawing Statistics"
        description="Analyze drawing submissions, revisions, technical checks and approvals."
      >
        <select
          className="sa-select"
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
        >
          <option>This Year</option>
          <option>Last 6 Months</option>
          <option>Last 3 Months</option>
        </select>
      </PageHeader>

      <section className="sa-kpi-grid">
        {drawingKpis.map((item) => (
          <KpiCard
            key={item.label}
            {...item}
            detail="Drawing records"
          />
        ))}
      </section>

      <section className="sa-chart-grid">
        <div className="sa-card sa-chart-panel">
          <div className="sa-chart-heading">
            <div>
              <h3>Monthly Drawing Submissions</h3>
              <p>Submitted versus approved drawings</p>
            </div>
            <Activity size={21} />
          </div>

          <div className="sa-chart-body">
            {monthlyData.length === 0 ? (
              <EmptyChart message="No monthly drawing data available." />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="submitted"
                    name="Submitted"
                    stroke="#7896AD"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="approved"
                    name="Approved"
                    stroke="#83AA91"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="sa-card sa-chart-panel">
          <div className="sa-chart-heading">
            <div>
              <h3>Discipline Distribution</h3>
              <p>Drawings by engineering discipline</p>
            </div>
            <DraftingCompass size={21} />
          </div>

          <div className="sa-chart-body">
            {disciplineStats.length === 0 ? (
              <EmptyChart message="No discipline data available." />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={disciplineStats}
                  layout="vertical"
                  barSize={BAR_SIZE}
                  barCategoryGap={BAR_CATEGORY_GAP}
                  margin={{ left: 10, right: 15 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="name" width={85} />
                  <Tooltip />
                  <Bar
                    dataKey="drawings"
                    name="Drawings"
                    fill="#7896AD"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </section>

      <section className="sa-card sa-chart-panel">
        <div className="sa-chart-heading">
          <div>
            <h3>Drawing Revision Distribution</h3>
            <p>Drawing revision volume across the system</p>
          </div>
          <History size={21} />
        </div>

        <div className="sa-chart-body">
          {revisionStats.length === 0 ? (
            <EmptyChart message="No revision data available." />
          ) : (
            <ResponsiveContainer width="100%" height={270}>
              <BarChart
                data={revisionStats}
                barSize={BAR_SIZE}
                barCategoryGap={BAR_CATEGORY_GAP}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="revision" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar
                  dataKey="count"
                  name="Drawings"
                  fill="#D7A04B"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      <section className="sa-card sa-table-panel">
        <div className="sa-panel-header">
          <div>
            <h2>Discipline Drawing Summary</h2>
            <p>Drawing volume by discipline</p>
          </div>
        </div>

        <div className="sa-table-wrap">
          <table className="sa-table">
            <thead>
              <tr>
                <th>Discipline</th>
                <th>Total Drawings</th>
                <th>Distribution</th>
              </tr>
            </thead>
            <tbody>
              {disciplineStats.length === 0 ? (
                <EmptyTableRow colSpan={3} />
              ) : (
                disciplineStats.map((item) => (
                  <tr key={item.name}>
                    <td><strong>{item.name}</strong></td>
                    <td>{(item.drawings || 0).toLocaleString("en-IN")}</td>
                    <td>{item.percentage || 0}%</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

// ======================================================
// MAIN SERVICE ADMIN DASHBOARD
// ======================================================

export default function ServiceAdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentUser = (() => {
    try {
      return JSON.parse(sessionStorage.getItem("dms_user") || "{}");
    } catch {
      return {};
    }
  })();

  const pathname = location.pathname.replace(/\/+$/, "") || BASE;

  const isOverview = pathname === BASE;
  const isAccountStatistics = pathname === `${BASE}/account-statistics`;
  const isProjectStatistics = pathname === `${BASE}/project-statistics`;
  const isDrawingStatistics = pathname === `${BASE}/drawing-statistics`;

  const pageTitle = isOverview
    ? "Dashboard Overview"
    : isAccountStatistics
    ? "Admin Account Statistics"
    : isProjectStatistics
    ? "Project Statistics"
    : isDrawingStatistics
    ? "Drawing Statistics"
    : "Admin Dashboard";

  // Sidebar
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(true);

  // Notifications
  const [showNotifications, setShowNotifications] = useState(false);

  // Admin account data
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(emptyStats);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  // Add user
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState("");
  const [newUser, setNewUser] = useState(initialUser);
  const [refreshKey, setRefreshKey] = useState(0);

  // Keep dashboard submenu open for dashboard routes.
  useEffect(() => {
    if (
      isOverview ||
      isAccountStatistics ||
      isProjectStatistics ||
      isDrawingStatistics
    ) {
      setDashboardOpen(true);
    }
  }, [
    isOverview,
    isAccountStatistics,
    isProjectStatistics,
    isDrawingStatistics,
  ]);

  // Load administrator statistics and user records.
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
          setStats({
            ...emptyStats,
            ...(statsData || {}),
            role_counts: statsData?.role_counts || {},
          });

          setUsers(Array.isArray(usersData) ? usersData : []);
        }
      } catch (error) {
        if (!cancelled) {
          setApiError(error.message || "Unable to load admin data.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    const timer = window.setTimeout(loadDashboard, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [searchQuery, roleFilter, refreshKey]);

  // Logout
  const handleLogout = async () => {
    const token = sessionStorage.getItem("dms_access_token");

    try {
      await fetch("http://127.0.0.1:8000/api/v1/auth/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      sessionStorage.removeItem("dms_access_token");
      sessionStorage.removeItem("dms_user");
      navigate("/login");
    }
  };

  // Create user
  const handleAddUser = async (event) => {
    event.preventDefault();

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

      window.setTimeout(() => {
        setSuccess("");
      }, 4000);
    } catch (error) {
      setSubmitError(error.message || "Unable to create user.");
    } finally {
      setSubmitting(false);
    }
  };

  // Sidebar toggle
  const toggleSidebar = () => {
    if (window.innerWidth <= 860) {
      setMobileOpen((open) => !open);
    } else {
      setCollapsed((value) => !value);
    }
  };

  // Account chart data
  const roleData = Object.entries(stats.role_counts || {})
    .filter(([, value]) => Number(value) > 0)
    .map(([role, value]) => ({
      name: formatRole(role),
      value: Number(value),
    }));

  const accountData = [
    { name: "Active", value: Number(stats.active_users || 0) },
    { name: "Inactive", value: Number(stats.inactive_users || 0) },
  ].filter((item) => item.value > 0);

  const accountPageProps = {
    stats,
    users,
    loading,
    searchQuery,
    setSearchQuery,
    roleFilter,
    setRoleFilter,
    roleData,
    accountData,
    refresh: () => setRefreshKey((key) => key + 1),
  };

  // Dashboard submenu
  const dashboardItems = [
    {
      label: "Overview",
      path: BASE,
      icon: LayoutDashboard,
      active: isOverview,
    },
    {
      label: "Admin Account Statistics",
      path: `${BASE}/account-statistics`,
      icon: Users,
      active: isAccountStatistics,
    },
    {
      label: "Project Statistics",
      path: `${BASE}/project-statistics`,
      icon: FolderKanban,
      active: isProjectStatistics,
    },
    {
      label: "Drawing Statistics",
      path: `${BASE}/drawing-statistics`,
      icon: ChartNoAxesCombined,
      active: isDrawingStatistics,
    },
  ];

  return (
    <div className={`sa-shell ${collapsed ? "sa-collapsed" : ""}`}>
      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div
          className="sa-sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sa-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sa-brand">
          <div className="sa-logo">
            <DraftingCompass size={25} />
          </div>

          <div className="sa-brand-text">
            <strong>RPPL DMS</strong>
            <span>Engineering Document Control</span>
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
          {/* Dashboard dropdown */}
          <div className="sa-nav-group">
            <button
              type="button"
              className={`sa-nav-item sa-dashboard-toggle ${
                isOverview ||
                isAccountStatistics ||
                isProjectStatistics ||
                isDrawingStatistics
                  ? "active"
                  : ""
              }`}
              onClick={() => setDashboardOpen((open) => !open)}
              aria-expanded={dashboardOpen}
              title="Dashboard"
            >
              <LayoutDashboard size={19} />
              <span>Dashboard</span>
              <ChevronDown
                size={16}
                className={`sa-dropdown-chevron ${dashboardOpen ? "open" : ""}`}
              />
            </button>

            {dashboardOpen && (
              <div className="sa-dashboard-submenu">
                {dashboardItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      title={item.label}
                      className={`sa-nav-item sa-submenu-item ${
                        item.active ? "active" : ""
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <Icon size={17} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Other navigation groups */}
          {menuGroups.map((group) => (
            <div className="sa-nav-group" key={group.title}>
              <div className="sa-nav-heading">{group.title}</div>

              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.path ||
                  pathname.startsWith(`${item.path}/`);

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

        {/* Sidebar footer */}
        <div className="sa-sidebar-footer">
          <div className="sa-sidebar-account">
            <div className="sa-avatar">
              {(currentUser.full_name || "A").charAt(0).toUpperCase()}
            </div>

            <div className="sa-account-text">
              <strong>{currentUser.full_name || "Administrator"}</strong>
              <span>System Administrator</span>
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

      {/* Main content */}
      <div className="sa-main">
        {/* Sticky topbar */}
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
              <h1>{pageTitle}</h1>
              <p>RPPL DMS / Dashboard / {pageTitle}</p>
            </div>
          </div>

          <div className="sa-topbar-right">
            {/* Add user */}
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

            {/* Notifications */}
            <div className="sa-notification-wrap">
              <button
                className="sa-icon-btn"
                aria-label="Notifications"
                aria-expanded={showNotifications}
                onClick={() => setShowNotifications((value) => !value)}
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

            {/* Profile */}
            <div className="sa-profile-pill">
              <div className="sa-avatar">
                {(currentUser.full_name || "A").charAt(0).toUpperCase()}
              </div>

              <div className="sa-profile-meta">
                <strong>{currentUser.full_name || "Administrator"}</strong>
                <span>System Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="sa-content">
          {apiError && (
            <div className="sa-error" role="alert">
              {apiError}
            </div>
          )}

          {success && (
            <div className="sa-success" role="status">
              {success}
            </div>
          )}

          {isOverview && <OverviewPage />}

          {isAccountStatistics && (
            <AdminAccountStatisticsPage {...accountPageProps} />
          )}

          {isProjectStatistics && <ProjectStatisticsPage />}

          {isDrawingStatistics && <DrawingStatisticsPage />}

          {!isOverview &&
            !isAccountStatistics &&
            !isProjectStatistics &&
            !isDrawingStatistics && (
              <section className="sa-card sa-table-panel sa-module-placeholder">
                <h2>{pageTitle}</h2>
                <p>This DMS module has not been connected yet.</p>
              </section>
            )}
        </main>
      </div>

      {/* Add user modal */}
      {showAddModal && (
        <div
          className="sa-modal-backdrop"
          onClick={() => !submitting && setShowAddModal(false)}
        >
          <div
            className="sa-card sa-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sa-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sa-modal-header">
              <h2 id="sa-modal-title">Add New DMS User</h2>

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
                ["employee_id", "Employee ID", "text", "Enter employee ID"],
                ["full_name", "Full Name", "text", "Enter full name"],
                ["email", "Email Address", "email", "Enter email address"],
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
                    onChange={(event) =>
                      setNewUser((previous) => ({
                        ...previous,
                        [key]: event.target.value,
                      }))
                    }
                  />
                </label>
              ))}

              <div className="sa-modal-row">
                <label>
                  Role
                  <select
                    value={newUser.role}
                    onChange={(event) =>
                      setNewUser((previous) => ({
                        ...previous,
                        role: event.target.value,
                      }))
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
                    onChange={(event) =>
                      setNewUser((previous) => ({
                        ...previous,
                        department: event.target.value,
                      }))
                    }
                  />
                </label>
              </div>

              {submitError && (
                <div className="sa-error" role="alert">
                  {submitError}
                </div>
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
                  {submitting ? (
                    <>
                      <LoaderCircle size={16} />
                      Creating...
                    </>
                  ) : (
                    "Create User"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
