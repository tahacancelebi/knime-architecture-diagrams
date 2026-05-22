import { DownloadButton } from "../../../components/DownloadButton";

export default function CCViewDiagram() {
  return (
    <div style={{ padding: "32px 48px" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
        C&amp;C View — UML Component Diagram
      </h2>
      <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>
        Section 6 · Runtime bileşenler ve bağlayıcılar (UML 2.x — dashed dependency notation)
      </p>

      <DownloadButton targetId="diagram" filename="knime-cc-view-diagram.svg" />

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
            {/* Open arrowhead for «use» dependency */}
            <marker id="dep" markerWidth="12" markerHeight="8" refX="11" refY="4" orient="auto">
              <polyline points="0 0, 11 4, 0 8" fill="none" stroke="#475569" strokeWidth="1.5" />
            </marker>
            {/* Cyclic dep arrow */}
            <marker id="cyc" markerWidth="12" markerHeight="8" refX="11" refY="4" orient="auto">
              <polyline points="0 0, 11 4, 0 8" fill="none" stroke="#dc2626" strokeWidth="1.5" />
            </marker>
          </defs>

          <rect width={1100} height={760} fill="#f8fafc" />

          {/* Title */}
          <text x={550} y={36} textAnchor="middle" fontSize={18} fontWeight="700" fill="#0f172a">
            KNIME Workbench — Component and Connector (C&amp;C) View
          </text>
          <text x={550} y={56} textAnchor="middle" fontSize={11} fill="#94a3b8">
            UML Component Diagram · Runtime perspective · «use» dependency notation
          </text>

          {/* ─────────────────────────────────────────────────────────────
              COMPONENT HELPER: box with «component» stereotype + icon
              Icon = two small stacked rectangles on top-right corner
          ──────────────────────────────────────────────────────────── */}

          {/* ============================================================
              CORE SERVICES — bottom center (foundation)
          ============================================================ */}
          <rect x={370} y={570} width={360} height={110} rx={6} fill="#eff6ff" stroke="#2563eb" strokeWidth={2} />
          {/* component icon */}
          <rect x={692} y={578} width={28} height={10} rx={2} fill="#dbeafe" stroke="#2563eb" strokeWidth={1} />
          <rect x={692} y={592} width={28} height={10} rx={2} fill="#dbeafe" stroke="#2563eb" strokeWidth={1} />
          <text x={550} y={602} textAnchor="middle" fontSize={10} fill="#3b82f6">«component»</text>
          <text x={550} y={620} textAnchor="middle" fontSize={15} fontWeight="700" fill="#1e40af">Core Services</text>
          <line x1={390} y1={630} x2={710} y2={630} stroke="#bfdbfe" strokeWidth={1} />
          <text x={550} y={646} textAnchor="middle" fontSize={10} fill="#475569">Responsibilities: Logging, preferences, node API, URI import</text>
          <text x={550} y={660} textAnchor="middle" fontSize={10} fill="#475569">Provided interface: ICoreService</text>

          {/* ============================================================
              WORKFLOW EDITOR — center (central / god component)
          ============================================================ */}
          <rect x={310} y={285} width={480} height={140} rx={6} fill="#fdf2f8" stroke="#db2777" strokeWidth={2.5} />
          <rect x={752} y={293} width={28} height={10} rx={2} fill="#fce7f3" stroke="#db2777" strokeWidth={1.5} />
          <rect x={752} y={307} width={28} height={10} rx={2} fill="#fce7f3" stroke="#db2777" strokeWidth={1.5} />
          <text x={550} y={315} textAnchor="middle" fontSize={10} fill="#db2777">«component»</text>
          <text x={550} y={333} textAnchor="middle" fontSize={15} fontWeight="700" fill="#9d174d">Workflow Editor</text>
          <line x1={330} y1={343} x2={770} y2={343} stroke="#fbcfe8" strokeWidth={1} />
          <text x={550} y={360} textAnchor="middle" fontSize={10} fill="#475569">
            Responsibilities: Workflow canvas rendering, node editing, connections, annotations
          </text>
          <text x={550} y={376} textAnchor="middle" fontSize={10} fill="#475569">
            Provided interface: IWorkflowEditor
          </text>
          <text x={550} y={392} textAnchor="middle" fontSize={10} fill="#475569">
            Required: ILayoutEngine · INodeRepository · ICoreService
          </text>
          <text x={550} y={410} textAnchor="middle" fontSize={10} fill="#dc2626" fontWeight="600">
            ⚠ Contains God Class WorkflowEditor (CBO=220, WMC=576, LCOM=7690)
          </text>

          {/* ============================================================
              LAYOUT ENGINE — left (ui.layout)
          ============================================================ */}
          <rect x={30} y={285} width={220} height={110} rx={6} fill="#eef2ff" stroke="#6366f1" strokeWidth={1.8} />
          <rect x={222} y={293} width={22} height={8} rx={2} fill="#e0e7ff" stroke="#6366f1" strokeWidth={1} />
          <rect x={222} y={305} width={22} height={8} rx={2} fill="#e0e7ff" stroke="#6366f1" strokeWidth={1} />
          <text x={140} y={315} textAnchor="middle" fontSize={10} fill="#6366f1">«component»</text>
          <text x={140} y={333} textAnchor="middle" fontSize={13} fontWeight="700" fill="#3730a3">Layout Engine</text>
          <line x1={50} y1={343} x2={230} y2={343} stroke="#c7d2fe" strokeWidth={1} />
          <text x={140} y={359} textAnchor="middle" fontSize={10} fill="#475569">Responsibilities:</text>
          <text x={140} y={373} textAnchor="middle" fontSize={10} fill="#475569">Automatic node layout</text>
          <text x={140} y={387} textAnchor="middle" fontSize={10} fill="#475569">Provided: ILayoutEngine</text>

          {/* ============================================================
              NODE REPOSITORY — right
          ============================================================ */}
          <rect x={850} y={285} width={220} height={110} rx={6} fill="#ecfdf5" stroke="#059669" strokeWidth={1.8} />
          <rect x={1042} y={293} width={22} height={8} rx={2} fill="#d1fae5" stroke="#059669" strokeWidth={1} />
          <rect x={1042} y={305} width={22} height={8} rx={2} fill="#d1fae5" stroke="#059669" strokeWidth={1} />
          <text x={960} y={315} textAnchor="middle" fontSize={10} fill="#059669">«component»</text>
          <text x={960} y={333} textAnchor="middle" fontSize={13} fontWeight="700" fill="#065f46">Node Repository</text>
          <line x1={870} y1={343} x2={1050} y2={343} stroke="#a7f3d0" strokeWidth={1} />
          <text x={960} y={359} textAnchor="middle" fontSize={10} fill="#475569">Responsibilities:</text>
          <text x={960} y={373} textAnchor="middle" fontSize={10} fill="#475569">Node tree, search, categories</text>
          <text x={960} y={387} textAnchor="middle" fontSize={10} fill="#475569">Provided: INodeRepository</text>

          {/* ============================================================
              EXPLORER VIEW — top-left
          ============================================================ */}
          <rect x={30} y={100} width={240} height={110} rx={6} fill="#fffbeb" stroke="#d97706" strokeWidth={1.8} />
          <rect x={242} y={108} width={22} height={8} rx={2} fill="#fef3c7" stroke="#d97706" strokeWidth={1} />
          <rect x={242} y={120} width={22} height={8} rx={2} fill="#fef3c7" stroke="#d97706" strokeWidth={1} />
          <text x={150} y={130} textAnchor="middle" fontSize={10} fill="#d97706">«component»</text>
          <text x={150} y={148} textAnchor="middle" fontSize={13} fontWeight="700" fill="#92400e">Explorer View</text>
          <line x1={50} y1={158} x2={250} y2={158} stroke="#fde68a" strokeWidth={1} />
          <text x={150} y={174} textAnchor="middle" fontSize={10} fill="#475569">Workspace explorer,</text>
          <text x={150} y={188} textAnchor="middle" fontSize={10} fill="#475569">server mounts</text>
          <text x={150} y={202} textAnchor="middle" fontSize={10} fill="#475569">Provided: IExplorerService</text>

          {/* ============================================================
              WORKFLOW COACH — top-right
          ============================================================ */}
          <rect x={830} y={100} width={240} height={110} rx={6} fill="#faf5ff" stroke="#9333ea" strokeWidth={1.8} />
          <rect x={1042} y={108} width={22} height={8} rx={2} fill="#f3e8ff" stroke="#9333ea" strokeWidth={1} />
          <rect x={1042} y={120} width={22} height={8} rx={2} fill="#f3e8ff" stroke="#9333ea" strokeWidth={1} />
          <text x={950} y={130} textAnchor="middle" fontSize={10} fill="#9333ea">«component»</text>
          <text x={950} y={148} textAnchor="middle" fontSize={13} fontWeight="700" fill="#581c87">Workflow Coach</text>
          <line x1={850} y1={158} x2={1050} y2={158} stroke="#e9d5ff" strokeWidth={1} />
          <text x={950} y={174} textAnchor="middle" fontSize={10} fill="#475569">Node recommendations,</text>
          <text x={950} y={188} textAnchor="middle" fontSize={10} fill="#475569">frequency statistics</text>
          <text x={950} y={202} textAnchor="middle" fontSize={10} fill="#475569">Provided: IWorkflowCoach</text>

          {/* ============================================================
              DEPENDENCY ARROWS — dashed + open arrowhead («use»)
          ============================================================ */}

          {/* Workflow Editor ──«use»──► Layout Engine  (Editor uses ILayoutEngine, normal forward dep) */}
          <line x1={308} y1={338} x2={252} y2={338}
            stroke="#475569" strokeWidth={1.8} strokeDasharray="6 3" markerEnd="url(#dep)" />
          <rect x={248} y={314} width={62} height={18} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={279} y={326} textAnchor="middle" fontSize={8} fill="#475569">«use»</text>

          {/* Workflow Editor ──«use»──► Node Repository */}
          <line x1={790} y1={338} x2={848} y2={338}
            stroke="#475569" strokeWidth={1.8} strokeDasharray="6 3" markerEnd="url(#dep)" />
          <rect x={790} y={314} width={62} height={18} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={821} y={326} textAnchor="middle" fontSize={8} fill="#475569">«use»</text>

          {/* Workflow Editor ──«use»──► Core Services */}
          <line x1={550} y1={425} x2={550} y2={568}
            stroke="#475569" strokeWidth={1.8} strokeDasharray="6 3" markerEnd="url(#dep)" />
          <rect x={466} y={484} width={78} height={18} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={505} y={496} textAnchor="middle" fontSize={8} fill="#475569">«use»</text>

          {/* Explorer View ──«use»──► Core Services */}
          <line x1={150} y1={210} x2={420} y2={568}
            stroke="#475569" strokeWidth={1.5} strokeDasharray="6 3" markerEnd="url(#dep)" />
          <rect x={133} y={216} width={78} height={18} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={172} y={228} textAnchor="middle" fontSize={8} fill="#475569">«use»</text>

          {/* Workflow Coach ──«use»──► Node Repository */}
          <line x1={950} y1={210} x2={960} y2={283}
            stroke="#475569" strokeWidth={1.5} strokeDasharray="6 3" markerEnd="url(#dep)" />
          <rect x={880} y={236} width={62} height={18} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={911} y={248} textAnchor="middle" fontSize={8} fill="#475569">«use»</text>

          {/* Workflow Coach ──«use»──► Core Services */}
          <line x1={960} y1={210} x2={700} y2={568}
            stroke="#475569" strokeWidth={1.5} strokeDasharray="6 3" markerEnd="url(#dep)" />

          {/* Node Repository ──«use»──► Core Services */}
          <line x1={920} y1={395} x2={710} y2={568}
            stroke="#475569" strokeWidth={1.5} strokeDasharray="6 3" markerEnd="url(#dep)" />

          {/* ── CYCLIC: Layout Engine ◄──cyclic──► Workflow Editor ── */}
          {/* Layout Engine uses WorkflowEditor (cyclic, ui.layout → editor) */}
          <path d="M 140 285 C 140 250, 550 250, 550 283"
            fill="none" stroke="#dc2626" strokeWidth={2} strokeDasharray="6 3" markerEnd="url(#cyc)" />
          <rect x={268} y={234} width={160} height={22} rx={4} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.5} />
          <text x={348} y={249} textAnchor="middle" fontSize={9} fontWeight="700" fill="#dc2626">
            ⚠ CYCLIC: 12 + 105 deps
          </text>

          {/* ============================================================
              LEGEND
          ============================================================ */}
          <rect x={30} y={685} width={1040} height={63} rx={6} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1} />
          <text x={46} y={709} fontSize={11} fontWeight="700" fill="#374151">Legend:</text>

          {/* component box */}
          <rect x={120} y={697} width={32} height={18} rx={3} fill="#f8fafc" stroke="#475569" strokeWidth={1.5} />
          <rect x={146} y={701} width={10} height={4} rx={1} fill="#e2e8f0" stroke="#475569" strokeWidth={0.8} />
          <rect x={146} y={708} width={10} height={4} rx={1} fill="#e2e8f0" stroke="#475569" strokeWidth={0.8} />
          <text x={162} y={710} fontSize={10} fill="#374151">«component» with icon</text>

          {/* dep arrow */}
          <line x1={380} y1={706} x2={416} y2={706} stroke="#475569" strokeWidth={1.8} strokeDasharray="6 3" markerEnd="url(#dep)" />
          <text x={426} y={710} fontSize={10} fill="#374151">«use» dependency (A depends on B)</text>

          {/* cyclic */}
          <line x1={700} y1={706} x2={736} y2={706} stroke="#dc2626" strokeWidth={2} strokeDasharray="6 3" markerEnd="url(#cyc)" />
          <text x={746} y={710} fontSize={10} fill="#dc2626" fontWeight="600">Cyclic dependency (smell)</text>

          {/* note */}
          <text x={46} y={735} fontSize={10} fill="#64748b">
            Each component corresponds to a module in the Module View (Section 5). See Table 4 for traceability.
          </text>
        </svg>
      </div>
    </div>
  );
}
