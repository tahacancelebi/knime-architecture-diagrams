import { DownloadButton } from "../../../components/DownloadButton";

export default function QAScenarioDiagram() {
  return (
    <div style={{ padding: "32px 48px" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
        Quality Attribute Scenario — Maintainability
      </h2>
      <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>
        Section 8 · WorkflowEditor Modification Scenario · ISO/IEEE QA Scenario Template
      </p>

      <DownloadButton targetId="diagram" filename="knime-qa-scenario-diagram.svg" />

      <div
        id="diagram"
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          display: "inline-block",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={1100}
          height={760}
          viewBox="0 0 1100 760"
          style={{ display: "block" }}
        >
          <defs>
            <marker id="qa-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#374151" />
            </marker>
          </defs>

          <rect width={1100} height={760} fill="#f8fafc" />

          {/* Title */}
          <text x={550} y={36} textAnchor="middle" fontSize={18} fontWeight="700" fill="#0f172a">
            Quality Attribute Scenario — Maintainability (Modifiability)
          </text>
          <text x={550} y={56} textAnchor="middle" fontSize={11} fill="#94a3b8">
            KNIME Workbench · WorkflowEditor Modification Scenario
          </text>

          {/* ============================================================
              SCENARIO FLOW: Source → Stimulus → Artifact → Environment
                                                ↓
                                           Response → Response Measure
          ============================================================ */}

          {/* ── Row 1: Source → Stimulus → Artifact ── */}

          {/* Source */}
          <rect x={40} y={100} width={190} height={130} rx={8} fill="#dbeafe" stroke="#2563eb" strokeWidth={2} />
          <rect x={40} y={100} width={190} height={36} rx={8} fill="#2563eb" />
          <rect x={40} y={120} width={190} height={16} fill="#2563eb" />
          <text x={135} y={123} textAnchor="middle" fontSize={13} fontWeight="700" fill="#ffffff">SOURCE</text>
          <text x={135} y={155} textAnchor="middle" fontSize={12} fontWeight="600" fill="#1e40af">Senior Developer</text>
          <line x1={60} y1={167} x2={210} y2={167} stroke="#93c5fd" strokeWidth={1} />
          <text x={135} y={183} textAnchor="middle" fontSize={10} fill="#374151">A developer on the</text>
          <text x={135} y={197} textAnchor="middle" fontSize={10} fill="#374151">KNIME Workbench team</text>
          <text x={135} y={211} textAnchor="middle" fontSize={10} fill="#374151">requesting a change</text>

          {/* Arrow: Source → Stimulus */}
          <line x1={232} y1={165} x2={268} y2={165}
            stroke="#374151" strokeWidth={2} markerEnd="url(#qa-arrow)" />

          {/* Stimulus */}
          <rect x={270} y={100} width={190} height={130} rx={8} fill="#fce7f3" stroke="#db2777" strokeWidth={2} />
          <rect x={270} y={100} width={190} height={36} rx={8} fill="#db2777" />
          <rect x={270} y={120} width={190} height={16} fill="#db2777" />
          <text x={365} y={123} textAnchor="middle" fontSize={13} fontWeight="700" fill="#ffffff">STIMULUS</text>
          <text x={365} y={155} textAnchor="middle" fontSize={11} fontWeight="600" fill="#9d174d">Add new node type</text>
          <text x={365} y={169} textAnchor="middle" fontSize={11} fontWeight="600" fill="#9d174d">to workflow canvas</text>
          <line x1={290} y1={179} x2={440} y2={179} stroke="#fbcfe8" strokeWidth={1} />
          <text x={365} y={195} textAnchor="middle" fontSize={10} fill="#374151">Requires modifying</text>
          <text x={365} y={209} textAnchor="middle" fontSize={10} fill="#374151">node positioning logic</text>
          <text x={365} y={223} textAnchor="middle" fontSize={10} fill="#374151">in canvas rendering</text>

          {/* Arrow: Stimulus → Artifact */}
          <line x1={462} y1={165} x2={498} y2={165}
            stroke="#374151" strokeWidth={2} markerEnd="url(#qa-arrow)" />

          {/* Artifact */}
          <rect x={500} y={100} width={190} height={130} rx={8} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
          <rect x={500} y={100} width={190} height={36} rx={8} fill="#d97706" />
          <rect x={500} y={120} width={190} height={16} fill="#d97706" />
          <text x={595} y={123} textAnchor="middle" fontSize={13} fontWeight="700" fill="#ffffff">ARTIFACT</text>
          <text x={595} y={155} textAnchor="middle" fontSize={12} fontWeight="600" fill="#92400e">WorkflowEditor.java</text>
          <line x1={520} y1={165} x2={670} y2={165} stroke="#fde68a" strokeWidth={1} />
          <text x={595} y={181} textAnchor="middle" fontSize={10} fill="#374151">org.knime.workbench</text>
          <text x={595} y={195} textAnchor="middle" fontSize={10} fill="#374151">.editor package</text>
          <text x={595} y={210} textAnchor="middle" fontSize={9} fill="#dc2626" fontWeight="600">CBO=220 · WMC=576</text>
          <text x={595} y={224} textAnchor="middle" fontSize={9} fill="#dc2626" fontWeight="600">LCOM=7690 · LOC=2688</text>

          {/* Arrow: Artifact → Environment */}
          <line x1={692} y1={165} x2={728} y2={165}
            stroke="#374151" strokeWidth={2} markerEnd="url(#qa-arrow)" />

          {/* Environment */}
          <rect x={730} y={100} width={330} height={130} rx={8} fill="#f3e8ff" stroke="#9333ea" strokeWidth={2} />
          <rect x={730} y={100} width={330} height={36} rx={8} fill="#9333ea" />
          <rect x={730} y={120} width={330} height={16} fill="#9333ea" />
          <text x={895} y={123} textAnchor="middle" fontSize={13} fontWeight="700" fill="#ffffff">ENVIRONMENT</text>
          <text x={895} y={150} textAnchor="middle" fontSize={12} fontWeight="600" fill="#581c87">Development / Maintenance Mode</text>
          <line x1={750} y1={162} x2={1040} y2={162} stroke="#e9d5ff" strokeWidth={1} />
          <text x={895} y={178} textAnchor="middle" fontSize={10} fill="#374151">Normal operation. System is running.</text>
          <text x={895} y={194} textAnchor="middle" fontSize={10} fill="#374151">Cyclic dependency: editor ↔ ui.layout active.</text>
          <text x={895} y={210} textAnchor="middle" fontSize={10} fill="#374151">No test harness for WorkflowEditor (WMC=576).</text>
          <text x={895} y={224} textAnchor="middle" fontSize={10} fill="#374151">Editor package has highest out-degree in system.</text>

          {/* ── Vertical arrow from Artifact down to Response ── */}
          <line x1={595} y1={232} x2={550} y2={298}
            stroke="#374151" strokeWidth={2} markerEnd="url(#qa-arrow)" />
          <rect x={533} y={256} width={78} height={18} rx={3} fill="#f9fafb" stroke="#e5e7eb" strokeWidth={1} />
          <text x={572} y={269} textAnchor="middle" fontSize={9} fill="#374151">triggers</text>

          {/* ── Row 2: Response ── */}

          {/* Response */}
          <rect x={170} y={300} width={760} height={176} rx={8} fill="#ecfdf5" stroke="#059669" strokeWidth={2} />
          <rect x={170} y={300} width={760} height={36} rx={8} fill="#059669" />
          <rect x={170} y={320} width={760} height={16} fill="#059669" />
          <text x={550} y={323} textAnchor="middle" fontSize={13} fontWeight="700" fill="#ffffff">RESPONSE</text>
          <text x={550} y={356} textAnchor="middle" fontSize={12} fontWeight="600" fill="#065f46">System undergoes modification with high ripple effect</text>
          <line x1={190} y1={366} x2={910} y2={366} stroke="#a7f3d0" strokeWidth={1} />
          <text x={550} y={384} textAnchor="middle" fontSize={10} fill="#374151">
            1. Developer identifies change scope — difficult due to LCOM=7690 (7,690 disconnected method pairs).
          </text>
          <text x={550} y={400} textAnchor="middle" fontSize={10} fill="#374151">
            2. Change in WorkflowEditor propagates to ui.layout via cyclic dependency (105 reverse deps).
          </text>
          <text x={550} y={416} textAnchor="middle" fontSize={10} fill="#374151">
            3. Developer must also check 220 coupled classes (CBO=220) for unintended side effects.
          </text>
          <text x={550} y={432} textAnchor="middle" fontSize={10} fill="#374151">
            4. Manual testing required across 576 methods (WMC=576) — no unit test coverage for God Class.
          </text>
          <text x={550} y={448} textAnchor="middle" fontSize={10} fill="#374151">
            5. Change integrated and deployed; post-release regression issues possible.
          </text>

          {/* Arrow down to Response Measure */}
          <line x1={550} y1={478} x2={550} y2={524}
            stroke="#374151" strokeWidth={2} markerEnd="url(#qa-arrow)" />

          {/* Response Measure */}
          <rect x={140} y={526} width={820} height={140} rx={8} fill="#fef2f2" stroke="#dc2626" strokeWidth={2} />
          <rect x={140} y={526} width={820} height={36} rx={8} fill="#dc2626" />
          <rect x={140} y={546} width={820} height={16} fill="#dc2626" />
          <text x={550} y={549} textAnchor="middle" fontSize={13} fontWeight="700" fill="#ffffff">RESPONSE MEASURE</text>
          <line x1={160} y1={564} x2={940} y2={564} stroke="#fecaca" strokeWidth={1} />
          <text x={550} y={585} textAnchor="middle" fontSize={10} fill="#374151">
            • Number of files changed: ≥ 5 (due to cyclic dep + CBO=220)
          </text>
          <text x={550} y={605} textAnchor="middle" fontSize={10} fill="#374151">
            • Time to understand change scope: &gt; 4 hours (LCOM=7690 — methods are semantically disconnected)
          </text>
          <text x={550} y={625} textAnchor="middle" fontSize={10} fill="#374151">
            • Methods to manually verify: ≥ 30 out of 576 (WMC=576 — no automated test coverage)
          </text>
          <text x={550} y={645} textAnchor="middle" fontSize={10} fill="#374151">
            • Total estimated change time: &gt; 8 hours per modification (vs. &lt; 2 hours for a well-designed component)
          </text>

          {/* ── Traceability note ── */}
          <rect x={40} y={690} width={600} height={36} rx={4} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1} />
          <text x={56} y={712} fontSize={10} fill="#475569">
            Traceability → T1 GQM: Q2 (CBO), Q3 (WMC), Q7 (LCOM+CBO co-occurrence), Q10 (God Score=3.00)
          </text>
        </svg>
      </div>
    </div>
  );
}
