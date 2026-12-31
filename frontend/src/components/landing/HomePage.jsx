import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  DraftingCompass,
  FolderOpen,
  FileUp,
  ClipboardCheck,
  BadgeCheck,
  GitBranch,
  Activity,
  ArrowRight,
  LogIn,
  Layers3,
  Building2,
  FileCheck2,
  ShieldCheck,
  CheckCircle2,
  ScanLine,
  FileText,
  Workflow,
  ArrowDown,
  MessageSquareText,
  RotateCcw,
  Zap,
  Target,
  History,
  LockKeyhole,
  Fingerprint,
  HelpCircle,
  ChevronDown,
  ArrowUp,
} from "lucide-react";

import rithwikLogo from "../../assets/images/Rithwik_logo.jpg";

import "../../styles/landing.css";

/* =========================================
   CORE FEATURES
========================================= */

const features = [
  {
    icon: FolderOpen,
    title: "Drawing Repository",
    description:
      "Centralized storage for engineering drawings across projects.",
  },
  {
    icon: FileUp,
    title: "Drawing Submission",
    description:
      "Submit drawings with project and discipline details.",
  },
  {
    icon: ClipboardCheck,
    title: "Technical Review",
    description:
      "Review drawings and provide technical observations.",
  },
  {
    icon: BadgeCheck,
    title: "Drawing Approval",
    description:
      "Manage drawing approval through defined workflows.",
  },
  {
    icon: GitBranch,
    title: "Revision Management",
    description:
      "Maintain revision history and drawing versions.",
  },
  {
    icon: Activity,
    title: "Lifecycle Tracking",
    description:
      "Track drawing status from submission to final release.",
  },
];

/* =========================================
   PLATFORM BENEFITS
========================================= */

const benefits = [
  {
    icon: FolderOpen,
    title: "Centralized Repository",
    description:
      "Access engineering drawings from a single centralized platform.",
  },
  {
    icon: Zap,
    title: "Faster Workflows",
    description:
      "Streamline drawing submissions, technical reviews and approvals.",
  },
  {
    icon: GitBranch,
    title: "Revision Control",
    description:
      "Maintain organized drawing revisions and document versions.",
  },
  {
    icon: History,
    title: "Complete Traceability",
    description:
      "Track drawing activities throughout the document lifecycle.",
  },
  {
    icon: Target,
    title: "Improved Accuracy",
    description:
      "Reduce documentation errors through structured review processes.",
  },
  {
    icon: Workflow,
    title: "Better Collaboration",
    description:
      "Connect engineering teams through coordinated digital workflows.",
  },
];

/* =========================================
   DOCUMENT CONTROL
========================================= */

const controlPoints = [
  {
    icon: LockKeyhole,
    title: "Access Control",
    description:
      "Controlled access to engineering documents.",
  },
  {
    icon: GitBranch,
    title: "Version Management",
    description:
      "Maintain drawing revision history.",
  },
  {
    icon: Fingerprint,
    title: "Document Traceability",
    description:
      "Track drawing activities and changes.",
  },
  {
    icon: ShieldCheck,
    title: "Approval Control",
    description:
      "Manage structured drawing approvals.",
  },
];

/* =========================================
   FREQUENTLY ASKED QUESTIONS
========================================= */

const faqs = [
  {
    question: "What is RPPL DMS?",
    answer:
      "RPPL DMS is a centralized Drawing Management System for managing engineering drawings, technical reviews, approvals and revisions.",
  },
  {
    question: "How do I submit a drawing?",
    answer:
      "Log in to RPPL DMS and use the drawing submission option to upload your engineering drawing with the required project and discipline details.",
  },
  {
    question: "How can I track my drawing status?",
    answer:
      "You can track the progress of your submitted drawings through the drawing management dashboard.",
  },
  {
    question: "Can I submit a revised drawing?",
    answer:
      "Revised drawings can be submitted through the revision workflow, subject to your access permissions.",
  },
  {
    question: "What happens if a drawing requires changes?",
    answer:
      "Review comments are provided, and the drawing can be revised and resubmitted for technical review.",
  },
  {
    question: "How can I access RPPL DMS?",
    answer:
      "Select Login to DMS and sign in using your authorized credentials.",
  },
];

/* =========================================
   WORKFLOW NODE COMPONENT
========================================= */

function WorkflowNode({
  icon: Icon,
  step,
  title,
  description,
  variant = "",
}) {
  return (
    <div className={`dms-tree-node ${variant}`}>
      <div className="dms-tree-icon">
        <Icon size={23} />
      </div>

      <div className="dms-tree-content">
        {step && <span>{step}</span>}

        <h3>{title}</h3>

        <p>{description}</p>
      </div>
    </div>
  );
}

/* =========================================
   ENGINEERING BLUEPRINT
========================================= */

function EngineeringBlueprint() {
  return (
    <div className="dms-hero-visual">
      <div className="dms-blueprint">
        <div className="dms-blueprint-top">
          <div className="dms-blueprint-title">
            <DraftingCompass size={20} />
            <span>RPPL ENGINEERING</span>
          </div>

          <span className="dms-drawing-live">
            <span className="dms-live-dot" />
            BLUEPRINT
          </span>
        </div>

        <div className="dms-drawing-area">
          <svg
            viewBox="0 0 500 360"
            className="dms-drawing"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Architectural building blueprint"
          >
            <defs>
              <pattern
                id="drawingGrid"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M20 0 H0 V20"
                  fill="none"
                  stroke="#8bd8ff"
                  strokeWidth="0.5"
                  opacity="0.25"
                />
              </pattern>

              <linearGradient
                id="buildingFill"
                x1="0"
                y1="0"
                x2="1"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#42b7f5"
                  stopOpacity="0.25"
                />

                <stop
                  offset="100%"
                  stopColor="#1a70ba"
                  stopOpacity="0.08"
                />
              </linearGradient>

              <filter id="blueprintGlow">
                <feGaussianBlur
                  stdDeviation="2"
                  result="blur"
                />

                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect
              width="500"
              height="360"
              fill="url(#drawingGrid)"
            />

            {/* Ground grid */}

            <g
              stroke="#80cfff"
              strokeWidth="1"
              opacity="0.35"
            >
              <path d="M25 290 L265 350 L475 245" />
              <path d="M65 270 L305 330" />
              <path d="M105 250 L345 310" />
              <path d="M145 230 L385 290" />
              <path d="M185 210 L425 270" />
              <path d="M225 190 L465 250" />
              <path d="M25 290 L235 185" />
              <path d="M85 305 L295 200" />
              <path d="M145 320 L355 215" />
              <path d="M205 335 L415 230" />
            </g>

            {/* Building structure */}

            <g
              stroke="#c0ecff"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path
                d="M110 100 L290 145 L405 85 L225 40 Z"
                fill="url(#buildingFill)"
              />

              <path
                d="M110 100 L290 145 L290 285 L110 240 Z"
                fill="url(#buildingFill)"
              />

              <path
                d="M290 145 L405 85 L405 225 L290 285 Z"
                fill="url(#buildingFill)"
              />
            </g>

            {/* Roof details */}

            <g
              stroke="#a8e5ff"
              strokeWidth="1.4"
              opacity="0.9"
            >
              <path d="M125 100 L290 141 L389 89 L225 48 Z" />
              <path d="M165 113 L280 53" />
              <path d="M215 125 L330 65" />
              <path d="M150 80 L330 125" />
              <path d="M190 60 L370 105" />

              <path
                d="M185 80 L250 96 L290 75 L225 59 Z"
                fill="#247db5"
                fillOpacity="0.5"
              />
            </g>

            {/* Front elevation */}

            <g stroke="#a8e5ff" strokeWidth="1.7">
              <path d="M110 135 L290 180" />
              <path d="M110 170 L290 215" />
              <path d="M110 205 L290 250" />
              <path d="M155 111 V251" />
              <path d="M200 123 V263" />
              <path d="M245 134 V274" />
            </g>

            {/* Side elevation */}

            <g stroke="#a8e5ff" strokeWidth="1.7">
              <path d="M290 180 L405 120" />
              <path d="M290 215 L405 155" />
              <path d="M290 250 L405 190" />
              <path d="M328 125 V265" />
              <path d="M366 105 V245" />
            </g>

            {/* Front windows */}

            <g
              stroke="#d4f3ff"
              strokeWidth="1.3"
              fill="#47bdf5"
              fillOpacity="0.13"
            >
              <path d="M118 111 L147 118 L147 138 L118 131 Z" />
              <path d="M163 122 L192 129 L192 149 L163 142 Z" />
              <path d="M208 133 L237 140 L237 160 L208 153 Z" />
              <path d="M253 145 L282 152 L282 172 L253 165 Z" />

              <path d="M118 146 L147 153 L147 173 L118 166 Z" />
              <path d="M163 157 L192 164 L192 184 L163 177 Z" />
              <path d="M208 168 L237 175 L237 195 L208 188 Z" />
              <path d="M253 180 L282 187 L282 207 L253 200 Z" />

              <path d="M118 181 L147 188 L147 208 L118 201 Z" />
              <path d="M163 192 L192 199 L192 219 L163 212 Z" />
              <path d="M208 203 L237 210 L237 230 L208 223 Z" />
              <path d="M253 215 L282 222 L282 242 L253 235 Z" />
            </g>

            {/* Side windows */}

            <g
              stroke="#d4f3ff"
              strokeWidth="1.3"
              fill="#47bdf5"
              fillOpacity="0.12"
            >
              <path d="M299 150 L320 139 L320 159 L299 170 Z" />
              <path d="M337 130 L358 119 L358 139 L337 150 Z" />
              <path d="M375 110 L396 99 L396 119 L375 130 Z" />

              <path d="M299 185 L320 174 L320 194 L299 205 Z" />
              <path d="M337 165 L358 154 L358 174 L337 185 Z" />
              <path d="M375 145 L396 134 L396 154 L375 165 Z" />

              <path d="M299 220 L320 209 L320 229 L299 240 Z" />
              <path d="M337 200 L358 189 L358 209 L337 220 Z" />
              <path d="M375 180 L396 169 L396 189 L375 200 Z" />
            </g>

            {/* Dimension lines */}

            <g
              stroke="#f5c35b"
              strokeWidth="1.3"
              opacity="0.9"
            >
              <path d="M90 100 V240" />
              <path d="M82 100 H102" />
              <path d="M82 240 H102" />

              <path d="M110 260 L290 305" />
              <path d="M105 251 L115 270" />
              <path d="M285 295 L295 315" />

              <path d="M305 302 L420 242" />
              <path d="M300 292 L310 312" />
              <path d="M415 232 L425 252" />
            </g>

            <g
              fill="#ffda83"
              fontSize="10"
              fontFamily="Arial"
              letterSpacing="1"
            >
              <text
                x="177"
                y="300"
                transform="rotate(14 177 300)"
              >
                24.00 m
              </text>

              <text
                x="349"
                y="284"
                transform="rotate(-28 349 284)"
              >
                15.00 m
              </text>
            </g>

            {/* Technical reference lines */}

            <g
              stroke="#8bd8ff"
              strokeWidth="1"
              strokeDasharray="5 5"
              opacity="0.65"
            >
              <path d="M110 100 V65 H60" />
              <path d="M405 85 V50 H450" />
              <path d="M290 285 V330" />
            </g>

            <g
              fill="#f5b942"
              filter="url(#blueprintGlow)"
            >
              <circle cx="110" cy="100" r="3.5" />
              <circle cx="290" cy="145" r="3.5" />
              <circle cx="405" cy="85" r="3.5" />
              <circle cx="290" cy="285" r="3.5" />
            </g>

            <g
              fill="#d4f3ff"
              fontSize="10"
              fontFamily="Arial"
            >
              <text x="35" y="60">A-01</text>
              <text x="427" y="43">B-02</text>
            </g>
          </svg>

          <div className="dms-scan-line" />
        </div>

        <div className="dms-blueprint-bottom">
          <div>
            <span>DRAWING NUMBER</span>
            <strong>RPPL-ENG-001</strong>
          </div>

          <div>
            <span>REVISION</span>
            <strong>REV 01</strong>
          </div>

          <div>
            <span>DISCIPLINE</span>
            <strong>CIVIL</strong>
          </div>
        </div>
      </div>

      <div className="dms-floating-card dms-floating-top">
        <div className="dms-floating-icon">
          <FileText size={21} />
        </div>

        <div>
          <strong>Engineering Drawing</strong>
          <span>Document Preview</span>
        </div>
      </div>

      <div className="dms-floating-card dms-floating-bottom">
        <div className="dms-floating-icon dms-gold-icon">
          <CheckCircle2 size={22} />
        </div>

        <div>
          <strong>Approval Workflow</strong>
          <span>Drawing Lifecycle</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================
   DRAWING WORKFLOW
========================================= */

function DrawingWorkflow() {
  return (
    <section
      id="workflow"
      className="dms-workflow-tree-section"
    >
      <div className="dms-container">
        <div className="dms-section-heading">
          <span className="dms-tag">
            <Workflow size={16} />
            DRAWING LIFECYCLE
          </span>

          <h2>Drawing Workflow</h2>

          <p>
            A structured engineering drawing lifecycle,
            from initial submission to final release.
          </p>
        </div>

        <div className="dms-tree">
          <WorkflowNode
            icon={FileUp}
            step="STEP 01"
            title="Drawing Submission"
            description="Upload engineering drawings"
          />

          <div className="dms-tree-connector">
            <ArrowDown size={18} />
          </div>

          <WorkflowNode
            icon={ClipboardCheck}
            step="STEP 02"
            title="Technical Review"
            description="Review and verify drawing details"
          />

          <div className="dms-tree-connector">
            <ArrowDown size={18} />
          </div>

          <div className="dms-tree-decision">
            <BadgeCheck size={22} />
            <strong>Review Decision</strong>
          </div>

          <div className="dms-tree-branches">
            <div className="dms-tree-branch-line" />
          </div>

          <div className="dms-tree-branch-grid">
            <div className="dms-tree-branch">
              <div className="dms-tree-branch-label">
                APPROVED
              </div>

              <WorkflowNode
                icon={BadgeCheck}
                title="Drawing Approval"
                description="Authorize the reviewed drawing"
              />

              <div className="dms-tree-connector">
                <ArrowDown size={18} />
              </div>

              <WorkflowNode
                icon={FileCheck2}
                title="Final Release"
                description="Controlled drawing distribution"
                variant="dms-tree-release"
              />
            </div>

            <div className="dms-tree-branch">
              <div className="dms-tree-branch-label revision">
                CHANGES REQUIRED
              </div>

              <WorkflowNode
                icon={MessageSquareText}
                title="Review Comments"
                description="Provide corrections and feedback"
                variant="dms-tree-revision"
              />

              <div className="dms-tree-connector">
                <ArrowDown size={18} />
              </div>

              <WorkflowNode
                icon={GitBranch}
                title="Drawing Revision"
                description="Update and revise the drawing"
                variant="dms-tree-revision"
              />

              <div className="dms-tree-return">
                <RotateCcw size={16} />
                Resubmit for technical review
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   WHY RPPL DMS
========================================= */

function WhyRPPLDMS() {
  return (
    <section
      id="benefits"
      className="dms-section dms-benefits"
    >
      <div className="dms-container">
        <div className="dms-section-heading">
          <span className="dms-tag">
            PLATFORM BENEFITS
          </span>

          <h2>Why RPPL DMS?</h2>

          <p>
            Built to improve engineering document
            management, collaboration and operational
            efficiency.
          </p>
        </div>

        <div className="dms-benefits-grid">
          {benefits.map(
            ({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="dms-benefit-card"
              >
                <div className="dms-benefit-icon">
                  <Icon size={28} />
                </div>

                <h3>{title}</h3>

                <p>{description}</p>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* =========================================
   DOCUMENT SECURITY & CONTROL
========================================= */

function DocumentControl() {
  return (
    <section
      id="control"
      className="dms-section dms-control-section"
    >
      <div className="dms-container">
        <div className="dms-control-grid">
          <div className="dms-control-content">
            <span className="dms-tag">
              DOCUMENT GOVERNANCE
            </span>

            <h2>Document Security & Control</h2>

            <p>
              RPPL DMS supports structured engineering
              document management through controlled
              workflows, revision tracking and organized
              approval processes.
            </p>

            <p>
              Maintain consistency, accountability and
              visibility throughout the engineering
              drawing lifecycle.
            </p>
          </div>

          <div className="dms-control-panel">
            <div className="dms-control-panel-header">
              <ShieldCheck size={30} />

              <h3>Document Control</h3>
            </div>

            <div className="dms-control-list">
              {controlPoints.map(
                ({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="dms-control-item"
                  >
                    <div className="dms-control-icon">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h4>{title}</h4>
                      <p>{description}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   FREQUENTLY ASKED QUESTIONS
========================================= */

function DMSFAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="faq"
      className="dms-section dms-faq"
    >
      <div className="dms-container">
        <div className="dms-section-heading">
          <span className="dms-tag">
            <HelpCircle size={16} />
            HELP CENTER
          </span>

          <h2>Frequently Asked Questions</h2>

          <p>
            Find answers to common questions
            about RPPL DMS.
          </p>
        </div>

        <div className="dms-faq-list">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className={`dms-faq-item ${
                openIndex === index ? "is-open" : ""
              }`}
            >
              <button
                type="button"
                className="dms-faq-question"
                aria-expanded={openIndex === index}
                aria-controls={`dms-faq-answer-${index}`}
                onClick={() =>
                  setOpenIndex(
                    openIndex === index ? null : index
                  )
                }
              >
                <span>{faq.question}</span>

                <ChevronDown
                  size={20}
                  className="dms-faq-chevron"
                />
              </button>

              {openIndex === index && (
                <div
                  id={`dms-faq-answer-${index}`}
                  className="dms-faq-answer"
                >
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================
   BACK TO TOP
========================================= */

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="dms-back-to-top"
      aria-label="Back to top"
      title="Back to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
    >
      <ArrowUp size={22} />
    </button>
  );
}

/* =========================================
   HOME PAGE
========================================= */

export default function HomePage() {
  return (
    <div className="dms-page">

      {/* HEADER */}

      <header className="dms-header">
        <div className="dms-container dms-nav">

          <Link to="/" className="dms-brand">
            <div className="dms-brand-icon">
              <DraftingCompass size={30} />
            </div>

            <div className="dms-brand-text">
              <strong>RPPL DMS</strong>
              <span>Drawing Management System</span>
            </div>
          </Link>

          <nav
            className="dms-nav-links"
            aria-label="Main navigation"
          >
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#workflow">Workflow</a>
          </nav>

          <div className="dms-center-logo-wrap">
            <img
              src={rithwikLogo}
              alt="Rithwik - Design, Engineering, Construction and Development"
              className="dms-center-logo"
            />
          </div>

        </div>
      </header>

      <main>

        {/* HERO SECTION */}

        <section id="home" className="dms-hero">
          <div className="dms-container dms-hero-grid">

            <div className="dms-hero-content">

              <span className="dms-tag">
                <ScanLine size={16} />
                ENGINEERING DIGITAL PLATFORM
              </span>

              <h1>
                Drawing
                <span> Management System</span>
              </h1>

              <p>
                A centralized engineering platform for
                drawing submission, technical review,
                approval, revision management and
                project lifecycle tracking.
              </p>

              <div className="dms-hero-actions">
                <Link
                  to="/login"
                  className="dms-hero-login"
                >
                  Login to DMS
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="#features"
                  className="dms-outline-btn"
                >
                  Explore Features
                </a>
              </div>

              <div className="dms-hero-highlights">
                <div>
                  <Layers3 size={19} />
                  <span>Centralized Drawings</span>
                </div>

                <div>
                  <ShieldCheck size={19} />
                  <span>Controlled Workflow</span>
                </div>
              </div>

            </div>

            <EngineeringBlueprint />

          </div>
        </section>

        {/* ABOUT SECTION */}

        <section
          id="about"
          className="dms-section dms-about"
        >
          <div className="dms-container">
            <div className="dms-about-grid">

              <div className="dms-about-content">

                <span className="dms-tag">
                  ABOUT THE SYSTEM
                </span>

                <h2>About RPPL DMS</h2>

                <p>
                  The RPPL Drawing Management System
                  provides a centralized digital platform
                  for managing engineering drawings,
                  technical documents and revision-controlled
                  workflows across projects and departments.
                </p>

                <p>
                  It streamlines collaboration between
                  engineers, reviewers, approvers and
                  administrators through structured review
                  and approval processes, comprehensive
                  revision tracking, document version control
                  and real-time workflow visibility.

                  The system enhances document accuracy,
                  accountability, traceability and operational
                  efficiency throughout the drawing lifecycle.
                </p>

              </div>

              <div className="dms-about-panel">

                <div className="dms-about-icon">
                  <Building2 size={38} />
                </div>

                <h3>Engineering Document Control</h3>

                <p>
                  One platform for managing engineering
                  drawings throughout their lifecycle.
                </p>

                <div className="dms-about-points">
                  <span>
                    <CheckCircle2 size={17} />
                    Centralized repository
                  </span>

                  <span>
                    <CheckCircle2 size={17} />
                    Revision control
                  </span>

                  <span>
                    <CheckCircle2 size={17} />
                    Approval tracking
                  </span>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}

        <section
          id="features"
          className="dms-section dms-features"
        >
          <div className="dms-container">

            <div className="dms-section-heading">
              <span className="dms-tag">
                SYSTEM CAPABILITIES
              </span>

              <h2>Core DMS Features</h2>

              <p>
                Manage engineering drawings in one platform.
              </p>
            </div>

            <div className="dms-feature-grid">
              {features.map(
                ({ icon: Icon, title, description }) => (
                  <article
                    key={title}
                    className="dms-feature-card"
                  >
                    <div className="dms-feature-icon">
                      <Icon size={27} />
                    </div>

                    <h3>{title}</h3>

                    <p>{description}</p>
                  </article>
                )
              )}
            </div>

          </div>
        </section>

        {/* DRAWING WORKFLOW */}

        <DrawingWorkflow />

        {/* NEW: PLATFORM BENEFITS */}

        <WhyRPPLDMS />

        {/* NEW: DOCUMENT CONTROL */}

        <DocumentControl />

        {/* NEW: FAQ */}

        <DMSFAQ />

        {/* CALL TO ACTION */}

        <section className="dms-cta">
          <div className="dms-container">

            <div className="dms-cta-content">

              <div className="dms-cta-icon">
                <DraftingCompass size={38} />
              </div>

              <span className="dms-tag">
                RPPL ENGINEERING PLATFORM
              </span>

              <h2>Access RPPL DMS</h2>

              <p>
                Manage engineering drawings, technical
                reviews, approvals and revisions from
                one centralized digital platform.
              </p>

              <Link
                to="/login"
                className="dms-cta-login"
              >
                <LogIn size={19} />
                Login to DMS
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>
        </section>

      </main>

      {/* CORPORATE FOOTER */}

      <footer className="dms-footer">
        <div className="dms-container">

          <div className="dms-footer-grid">

            <div className="dms-footer-about">

              <div className="dms-footer-brand">
                <div className="dms-footer-brand-icon">
                  <DraftingCompass size={28} />
                </div>

                <div>
                  <strong>RPPL DMS</strong>
                  <span>Drawing Management System</span>
                </div>
              </div>

              <p>
                A centralized engineering platform for
                drawing submission, technical review,
                approval and revision management.
              </p>

              <div className="dms-footer-logo-wrap">
                <img
                  src={rithwikLogo}
                  alt="Rithwik Projects"
                  className="dms-footer-logo"
                />
              </div>

            </div>

            <div className="dms-footer-links">
              <h3>Quick Links</h3>

              <a href="#home">Home</a>
              <a href="#about">About RPPL DMS</a>
              <a href="#features">Core Features</a>
              <a href="#workflow">Drawing Workflow</a>
              <a href="#benefits">Why RPPL DMS?</a>
            </div>

            <div className="dms-footer-links">
              <h3>Platform</h3>

              <a href="#control">Document Control</a>
              <a href="#faq">Help & FAQ</a>

              <Link to="/login">
                Login to DMS
              </Link>
            </div>

          </div>

          <div className="dms-footer-bottom">
            <span>
              © {new Date().getFullYear()} Rithwik Projects.
              All rights reserved.
            </span>

            <span>
              RPPL Drawing Management System
            </span>
          </div>

        </div>
      </footer>

      <BackToTop />

    </div>
  );
}