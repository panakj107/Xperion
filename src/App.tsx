import { useMemo, useState } from "react";

type EntryMode = "url" | "upload" | "";

type AuditFinding = {
  title: string;
  category: "Heuristic" | "Usability" | "Experience";
  severity: "Low" | "Medium" | "High" | "Critical";
  problemDescription: string;
  whyItsAProblem: string;
  impact: string;
  recommendation: string;
};

const logoSrc = "https://www.figma.com/api/mcp/asset/aab672b0-b53a-4d40-840a-a24ad4267e70";
const avatarSrc = "https://www.figma.com/api/mcp/asset/e2ce98e1-233f-4f80-b2c6-25f08dfc479a";

const heroStats = [
  { value: "72%", label: "Faster issue triage" },
  { value: "4x", label: "Sharper decision clarity" },
  { value: "90m", label: "Typical audit turnaround" },
  { value: "+28%", label: "Potential conversion lift" },
];

const scoreCards = [
  { label: "Heuristics Score", value: 83 },
  { label: "Usability Score", value: 81 },
  { label: "Experience Score", value: 82 },
  { label: "Accessibility Score", value: 75 },
];

const priorityActions = [
  "Rebuild the conversion zone so the CTA and trust proof work as one decision block.",
  "Clarify the above-the-fold message so users understand the offer, value, and credibility immediately.",
  "Reduce content density and improve grouping to support faster scanning and better recognition.",
  "Run a WCAG-focused pass on hierarchy, contrast, and interactive states before release.",
];

const findings: AuditFinding[] = [
  {
    title: "Trust signals appear present but not strategically placed where skepticism peaks",
    category: "Experience",
    severity: "Critical",
    problemDescription:
      "Proof elements are not anchored closely enough to the moments where users are asked to commit.",
    whyItsAProblem:
      "Users need reassurance when risk perception increases, not in a disconnected section further down the page.",
    impact:
      "Qualified users hesitate, conversion confidence drops, and the experience feels less credible than it could.",
    recommendation:
      "Move testimonials, logos, metrics, or security cues adjacent to the primary CTA, pricing, and form interactions.",
  },
  {
    title: "Content hierarchy slows first-time comprehension",
    category: "Usability",
    severity: "High",
    problemDescription:
      "The page asks users to process too much supporting information before it fully clarifies the main value proposition.",
    whyItsAProblem:
      "When users need to interpret the hierarchy instead of absorbing it, they burn attention before they build confidence.",
    impact:
      "Weaker first impression, slower decision-making, and lower quality engagement on high-intent visits.",
    recommendation:
      "Tighten the headline stack, cut low-value copy, and ensure each section answers one clear user question.",
  },
];

function App() {
  const [entryMode, setEntryMode] = useState<EntryMode>("");
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [context, setContext] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [reportReady, setReportReady] = useState(false);
  const [error, setError] = useState("");

  const canContinue = useMemo(() => {
    if (entryMode === "url") {
      return url.trim().length > 0;
    }

    if (entryMode === "upload") {
      return fileName.trim().length > 0;
    }

    return false;
  }, [entryMode, fileName, url]);

  function handleContinue() {
    if (!canContinue) {
      setError(entryMode === "upload" ? "Upload a screenshot to continue." : "Enter a website URL to continue.");
      return;
    }

    setError("");
    setWorkspaceOpen(true);
  }

  function handleAuditRun() {
    if (!canContinue) {
      setError(entryMode === "upload" ? "Upload a screenshot to run the audit." : "Enter a website URL to run the audit.");
      return;
    }

    setError("");
    setLoading(true);
    setReportReady(false);

    window.setTimeout(() => {
      setLoading(false);
      setReportReady(true);
    }, 1800);
  }

  function resetInputSelection() {
    setWorkspaceOpen(false);
    setLoading(false);
    setReportReady(false);
    setError("");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="page-width topbar__inner">
          <div className="topbar__left">
            <a className="brand" href="/" aria-label="Xperion home">
              <img className="brand__logo" src={logoSrc} alt="Xperion logo" />
            </a>
            <span className="brand-divider" aria-hidden="true" />
            <div className="brand-product">
              <strong>Experience Auditor</strong>
              <span>AI UX review workspace</span>
            </div>
          </div>

          <div className="topbar__actions">
            <button className="help-link" type="button" aria-label="Help">
              <HelpIcon />
              <span>Help</span>
            </button>

            <button className="profile-chip" type="button" aria-label="Anna Dave profile">
              <img className="profile-chip__avatar" src={avatarSrc} alt="Anna Dave" />
              <span>Anna Dave</span>
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
          {!workspaceOpen ? (
            <div className="page-width intro-layout">
              <section className="hero-card hero-card--intro" aria-labelledby="hero-title">
                <div className="hero-copy">
                  <div className="hero-badge-row">
                    <span className="hero-badge hero-badge--solid">Experience Auditor</span>
                    <span className="hero-badge">Agent</span>
                  </div>
                  <h1 className="hero-title" id="hero-title">
                    AI-powered UX reviews for teams that need clarity fast.
                  </h1>
                  <p className="hero-subtitle hero-subtitle--strong">
                    The Experience Auditor turns screenshots and live URLs into structured, consultant-style findings with priorities your team can actually act on.
                  </p>
                  <p className="hero-subtitle">
                    Start with one input source, then move straight into a focused workspace where the analysis builds on the right and your controls stay anchored on the left.
                  </p>
                </div>

                <div className="hero-orbit" aria-hidden="true">
                  <div className="hero-visual-card hero-visual-card--primary">
                    <div className="hero-visual-card__chrome">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="hero-visual-card__body">
                      <div className="hero-visual-card__line hero-visual-card__line--strong" />
                      <div className="hero-visual-card__line" />
                      <div className="hero-visual-card__line hero-visual-card__line--short" />
                    </div>
                  </div>
                  <div className="hero-visual-card hero-visual-card--secondary">
                    <SparkIcon />
                  </div>
                  <div className="hero-visual-bubble hero-visual-bubble--ux">UX</div>
                  <div className="hero-visual-bubble hero-visual-bubble--ai">AI</div>
                  <div className="hero-visual-bubble hero-visual-bubble--ia">IA</div>
                </div>
              </section>

              <section className="hero-metrics" aria-label="Audit benefits">
                {heroStats.map((item) => (
                  <article key={item.label} className="hero-metric-card">
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </article>
                ))}
              </section>

              <section className="intro-panel" aria-labelledby="start-audit-title">
                <div className="section-heading">
                  <span className="section-heading__eyebrow">Start Audit</span>
                  <h2 id="start-audit-title">Choose how you want to begin.</h2>
                </div>

                <div className="option-grid">
                  <button
                    className={`option-card${entryMode === "url" ? " option-card--active" : ""}`}
                    type="button"
                    onClick={() => {
                      setEntryMode("url");
                      setError("");
                    }}
                  >
                    <div className="option-card__icon">
                      <SearchIcon />
                    </div>
                    <strong>Audit with URL</strong>
                    <span>Analyze a live page or product URL.</span>
                  </button>

                  <button
                    className={`option-card${entryMode === "upload" ? " option-card--active" : ""}`}
                    type="button"
                    onClick={() => {
                      setEntryMode("upload");
                      setError("");
                    }}
                  >
                    <div className="option-card__icon">
                      <UploadIcon />
                    </div>
                    <strong>Audit with Upload</strong>
                    <span>Review a screenshot or exported design capture.</span>
                  </button>
                </div>

                {entryMode ? (
                  <div className="entry-panel">
                    {entryMode === "url" ? (
                      <label className="form-field">
                        <span>Website URL</span>
                        <input
                          className="text-input"
                          type="url"
                          placeholder="https://example.com"
                          value={url}
                          onChange={(event) => setUrl(event.target.value)}
                        />
                      </label>
                    ) : (
                      <label className="form-field">
                        <span>Upload Screenshot</span>
                        <div className="upload-panel">
                          <input
                            className="upload-panel__input"
                            type="file"
                            accept="image/*"
                            onChange={(event) => {
                              const selected = event.target.files?.[0];
                              setFileName(selected?.name || "");
                            }}
                          />
                          <div className="upload-panel__content">
                            <UploadIcon />
                            <strong>{fileName || "Choose image file"}</strong>
                            <span>PNG, JPG, WEBP or exported screen capture</span>
                          </div>
                        </div>
                      </label>
                    )}

                    <button className="primary-button" type="button" onClick={handleContinue}>
                      Continue to Audit Workspace
                    </button>
                    {error ? <p className="error-text">{error}</p> : null}
                  </div>
                ) : null}
              </section>
            </div>
          ) : (
            <div className="page-width workspace-layout">
              <section className="workspace-overview">
                <div className="workspace-overview__copy">
                  <div className="hero-badge-row hero-badge-row--dark">
                    <span className="hero-badge hero-badge--dark-solid">Audit Workspace</span>
                    <span className="hero-badge hero-badge--dark">Live analysis</span>
                  </div>
                  <h2>Run, review, and refine the audit in one focused workspace.</h2>
                  <p>
                    Keep the input context anchored on the left while the report builds on the right with a clearer hierarchy for summary, findings, and next actions.
                  </p>
                </div>
                <div className="workspace-overview__stats" aria-label="Workspace highlights">
                  <div className="workspace-overview__stat">
                    <strong>4</strong>
                    <span>Score dimensions</span>
                  </div>
                  <div className="workspace-overview__stat">
                    <strong>2</strong>
                    <span>Input modes</span>
                  </div>
                  <div className="workspace-overview__stat">
                    <strong>1</strong>
                    <span>Structured report</span>
                  </div>
                </div>
              </section>

              <aside className="control-panel">
                <div className="section-heading">
                  <div>
                    <span className="section-heading__eyebrow">Run Audit</span>
                    <h2>Input Source</h2>
                  </div>
                  <button className="secondary-button secondary-button--compact" type="button" onClick={resetInputSelection}>
                    Change Input
                  </button>
                </div>

                <p className="section-copy">
                  Enter a URL or upload a screenshot. The audit report keeps the same structure regardless of input mode.
                </p>

                {entryMode === "url" ? (
                  <label className="form-field">
                    <span>Website URL</span>
                    <input
                      className="text-input"
                      type="url"
                      placeholder="https://example.com"
                      value={url}
                      onChange={(event) => setUrl(event.target.value)}
                    />
                  </label>
                ) : (
                  <label className="form-field">
                    <span>Upload Screenshot</span>
                    <div className="upload-panel">
                      <input
                        className="upload-panel__input"
                        type="file"
                        accept="image/*"
                        onChange={(event) => {
                          const selected = event.target.files?.[0];
                          setFileName(selected?.name || "");
                        }}
                      />
                      <div className="upload-panel__content">
                        <UploadIcon />
                        <strong>{fileName || "Choose image file"}</strong>
                        <span>PNG, JPG, WEBP or exported screen capture</span>
                      </div>
                    </div>
                  </label>
                )}

                <label className="form-field">
                  <span>Optional Context</span>
                  <textarea
                    className="text-input text-input--textarea"
                    placeholder="Example: This is a SaaS landing page and we want to improve clarity, trust, and demo conversion."
                    value={context}
                    onChange={(event) => setContext(event.target.value)}
                  />
                </label>

                <div className="mode-card">
                  <strong>Balanced audit</strong>
                  <p>Fast executive-level review with prioritized UX guidance.</p>
                </div>

                <button className="primary-button" type="button" onClick={handleAuditRun}>
                  {loading ? "Running Audit..." : "Run UX Audit"}
                </button>
                {error ? <p className="error-text">{error}</p> : null}
              </aside>

              <section className="report-column">
                {loading ? (
                  <div className="report-card report-card--loader">
                    <span className="section-heading__eyebrow">Audit In Progress</span>
                    <h2>Generating report...</h2>
                    <p>Scanning the experience, scoring key dimensions, and structuring findings for handoff.</p>
                    <div className="loader-track">
                      <span className="loader-track__fill" />
                    </div>
                  </div>
                ) : null}

                {!loading && reportReady ? (
                  <>
                    <article className="report-card report-card--summary">
                      <div className="report-card__header">
                        <div>
                          <span className="section-heading__eyebrow">Executive Summary</span>
                          <h2>Promising product surface with avoidable friction around trust, clarity, and conversion momentum.</h2>
                          <p className="report-card__lead">
                            The experience is credible and visually strong, but it still leaves too much interpretation work at key decision moments.
                          </p>
                        </div>
                        <div className="score-highlight">
                          <span>Overall UX Score</span>
                          <strong>82</strong>
                          <small>Strong baseline with meaningful optimization opportunity</small>
                        </div>
                      </div>

                      <div className="summary-grid">
                        <div className="summary-panel">
                          <strong>Key Strengths</strong>
                          <ul>
                            <li>Clear page intent</li>
                            <li>Visible primary actions</li>
                            <li>Professional visual baseline</li>
                          </ul>
                        </div>
                        <div className="summary-panel">
                          <strong>Key Issues</strong>
                          <ul>
                            <li>Trust proof too far from CTA</li>
                            <li>Content density hurts scanning</li>
                            <li>Accessibility needs hardening</li>
                          </ul>
                        </div>
                      </div>
                    </article>

                    <div className="score-grid">
                      {scoreCards.map((card, index) => (
                        <article key={card.label} className={`score-card score-card--tone-${index + 1}`}>
                          <strong>{card.value}</strong>
                          <span>{card.label}</span>
                        </article>
                      ))}
                    </div>

                    <article className="report-card">
                      <div className="section-heading">
                        <div>
                          <span className="section-heading__eyebrow">Detailed Findings</span>
                          <h2>Issue-level breakdown</h2>
                        </div>
                      </div>

                      <div className="finding-stack">
                        {findings.map((finding) => (
                          <div key={finding.title} className="finding-card">
                            <h3>{finding.title}</h3>
                            <div className="finding-card__chips">
                              <span className="category-pill">{finding.category}</span>
                              <span className={`severity-pill severity-pill--${finding.severity.toLowerCase()}`}>{finding.severity}</span>
                            </div>

                            <div className="finding-card__grid">
                              <div className="finding-card__panel">
                                <strong>Problem Description</strong>
                                <p>{finding.problemDescription}</p>
                              </div>
                              <div className="finding-card__panel">
                                <strong>Why It’s a Problem</strong>
                                <p>{finding.whyItsAProblem}</p>
                              </div>
                              <div className="finding-card__panel">
                                <strong>Impact</strong>
                                <p>{finding.impact}</p>
                              </div>
                            </div>

                            <div className="finding-card__panel finding-card__panel--full">
                              <strong>Recommendation</strong>
                              <p>{finding.recommendation}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </article>

                    <article className="report-card">
                      <div className="section-heading">
                        <div>
                          <span className="section-heading__eyebrow">Priority Action Plan</span>
                          <h2>Top issues to fix next</h2>
                        </div>
                      </div>

                      <div className="action-grid">
                        {priorityActions.map((action, index) => (
                          <div key={action} className="action-card">
                            <span className="action-card__index">{String(index + 1).padStart(2, "0")}</span>
                            <p>{action}</p>
                          </div>
                        ))}
                      </div>
                    </article>
                  </>
                ) : null}

                {!loading && !reportReady ? (
                  <div className="report-card report-card--placeholder">
                    <span className="section-heading__eyebrow">Workspace Ready</span>
                    <h2>Run the audit to populate the report column.</h2>
                    <p>
                      The right side will fill with the executive summary, score breakdown, detailed findings, and a prioritized action plan once the audit starts.
                    </p>
                  </div>
                ) : null}
              </section>
            </div>
          )}
      </main>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 13V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6.75 8.25L10 5L13.25 8.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 15.5H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3L14.4 8.1L20 10.5L14.4 12.9L12 18L9.6 12.9L4 10.5L9.6 8.1L12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="6.75" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8.55 7.525a1.78 1.78 0 0 1 3.4.712c0 1.159-1.319 1.598-1.799 2.259-.152.21-.232.446-.232.854"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="10" cy="13.9" r="0.7" fill="currentColor" />
    </svg>
  );
}

export default App;
