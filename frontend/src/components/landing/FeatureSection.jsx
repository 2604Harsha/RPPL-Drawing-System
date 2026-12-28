import {
  FolderOpen,
  UploadCloud,
  ClipboardCheck,
  BadgeCheck,
  GitBranch,
  Activity,
} from "lucide-react";

const features = [
  {
    icon: FolderOpen,
    title: "Drawing Repository",
    description:
      "Centralized storage and organized access to engineering drawings.",
  },
  {
    icon: UploadCloud,
    title: "Drawing Submission",
    description:
      "Submit project drawings with drawing numbers, disciplines and metadata.",
  },
  {
    icon: ClipboardCheck,
    title: "Technical Review",
    description:
      "Review submitted drawings and provide technical observations.",
  },
  {
    icon: BadgeCheck,
    title: "Drawing Approval",
    description:
      "Manage approval decisions through defined approval workflows.",
  },
  {
    icon: GitBranch,
    title: "Revision Management",
    description:
      "Maintain drawing revisions and track changes across versions.",
  },
  {
    icon: Activity,
    title: "Lifecycle Tracking",
    description:
      "Monitor drawing status from initial submission to final approval.",
  },
];

export default function FeatureSection() {
  return (
    <section id="features" className="dms-section">
      <div className="dms-container">
        <div className="dms-section-heading">
          <span className="dms-tag">SYSTEM CAPABILITIES</span>
          <h2>Core DMS Features</h2>
          <p>
            Everything required to manage engineering
            drawings in one centralized platform.
          </p>
        </div>

        <div className="dms-feature-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="dms-feature-card">
              <div className="dms-feature-icon">
                <Icon size={25} />
              </div>

              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}