import { DownloadButton } from "../../../components/DownloadButton";

export default function ModuleViewDiagram() {
  return (
    <div style={{ padding: "32px 48px" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
        Module View — UML Package Diagram
      </h2>
      <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>
        Section 5 · 6 «subsystem» modülü ve bağımlılıkları · Microkernel / Plugin Architecture
      </p>

      <DownloadButton targetId="diagram" filename="knime-module-view-diagram.svg" />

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
          height={800}
          viewBox="0 0 1100 800"
          style={{ display: "block" }}
        >
          <defs>
            {/* Open arrowhead for «use» dependency */}
            <marker id="use-arrow" markerWidth="12" markerHeight="8" refX="11" refY="4" orient="auto">
              <polyline points="0 0, 11 4, 0 8" fill="none" stroke="#475569" strokeWidth="1.5" />
            </marker>
            {/* Red open arrowhead for cyclic */}
            <marker id="cyclic-arrow" markerWidth="12" markerHeight="8" refX="11" refY="4" orient="auto">
              <polyline points="0 0, 11 4, 0 8" fill="none" stroke="#dc2626" strokeWidth="1.5" />
            </marker>
          </defs>

          <rect width={1100} height={800} fill="#f8fafc" />

          {/* Title */}
          <text x={550} y={36} textAnchor="middle" fontSize={18} fontWeight="700" fill="#0f172a">
            KNIME Workbench — Module View (UML Package Diagram)
          </text>
          <text x={550} y={56} textAnchor="middle" fontSize={11} fill="#94a3b8">
            Conceptual modules derived from OSGi plugin packages · Architectural Style: Microkernel / Plugin
          </text>

          {/* ================================================================
              HELPER: UML Package shape = rect with small tab at top-left
              ================================================================ */}

          {/* ===== CORE MODULE (center-bottom — foundation) ===== */}
          {/* tab */}
          <rect x={280} y={505} width={80} height={18} rx={3} fill="#dbeafe" stroke="#2563eb" strokeWidth={1.5} />
          <text x={320} y={518} textAnchor="middle" fontSize={9} fill="#1e40af" fontWeight="600">«subsystem»</text>
          {/* body */}
          <rect x={280} y={520} width={540} height={110} rx={4} fill="#eff6ff" stroke="#2563eb" strokeWidth={2} />
          <text x={550} y={555} textAnchor="middle" fontSize={16} fontWeight="700" fill="#1e40af">
            Core Module
          </text>
          <text x={550} y={575} textAnchor="middle" fontSize={11} fill="#3b82f6">
            org.knime.workbench.core
          </text>
          <line x1={300} y1={585} x2={800} y2={585} stroke="#bfdbfe" strokeWidth={1} />
          <text x={550} y={601} textAnchor="middle" fontSize={10} fill="#475569">
            Foundation services: logging, preferences, node API, URI import.
          </text>
          <text x={550} y={615} textAnchor="middle" fontSize={10} fill="#475569">
            All other modules depend on Core. No outgoing inter-module dependencies.
          </text>

          {/* ===== EDITOR MODULE (center) ===== */}
          <rect x={350} y={285} width={80} height={18} rx={3} fill="#fce7f3" stroke="#db2777" strokeWidth={1.5} />
          <text x={390} y={298} textAnchor="middle" fontSize={9} fill="#9d174d" fontWeight="600">«subsystem»</text>
          <rect x={350} y={300} width={400} height={118} rx={4} fill="#fdf2f8" stroke="#db2777" strokeWidth={2} />
          <text x={550} y={335} textAnchor="middle" fontSize={15} fontWeight="700" fill="#9d174d">
            Editor Module
          </text>
          <text x={550} y={353} textAnchor="middle" fontSize={11} fill="#db2777">
            org.knime.workbench.editor · .editor.svgexport
          </text>
          <line x1={370} y1={363} x2={730} y2={363} stroke="#fbcfe8" strokeWidth={1} />
          <text x={550} y={379} textAnchor="middle" fontSize={10} fill="#475569">
            Workflow canvas, node editing, connections, annotations.
          </text>
          <text x={550} y={394} textAnchor="middle" fontSize={10} fill="#475569">
            WorkflowEditor (God Class: CBO=220, WMC=576). SVG export.
          </text>
          <text x={550} y={409} textAnchor="middle" fontSize={10} fill="#dc2626" fontWeight="600">
            ⚠ Highest coupling in the system.
          </text>

          {/* ===== REPOSITORY MODULE (right) ===== */}
          <rect x={800} y={285} width={80} height={18} rx={3} fill="#d1fae5" stroke="#059669" strokeWidth={1.5} />
          <text x={840} y={298} textAnchor="middle" fontSize={9} fill="#065f46" fontWeight="600">«subsystem»</text>
          <rect x={800} y={300} width={280} height={118} rx={4} fill="#ecfdf5" stroke="#059669" strokeWidth={1.8} />
          <text x={940} y={335} textAnchor="middle" fontSize={15} fontWeight="700" fill="#065f46">
            Repository Module
          </text>
          <text x={940} y={353} textAnchor="middle" fontSize={11} fill="#059669">
            org.knime.workbench.repository
          </text>
          <line x1={820} y1={363} x2={1060} y2={363} stroke="#a7f3d0" strokeWidth={1} />
          <text x={940} y={379} textAnchor="middle" fontSize={10} fill="#475569">
            Node repository tree, search, category mgmt.
          </text>
          <text x={940} y={394} textAnchor="middle" fontSize={10} fill="#475569">
            NodeRepositoryView, RepositoryManager.
          </text>

          {/* ===== EXPLORER MODULE (left) ===== */}
          <rect x={20} y={285} width={80} height={18} rx={3} fill="#fef3c7" stroke="#d97706" strokeWidth={1.5} />
          <text x={60} y={298} textAnchor="middle" fontSize={9} fill="#92400e" fontWeight="600">«subsystem»</text>
          <rect x={20} y={300} width={280} height={118} rx={4} fill="#fffbeb" stroke="#d97706" strokeWidth={1.8} />
          <text x={160} y={335} textAnchor="middle" fontSize={15} fontWeight="700" fill="#92400e">
            Explorer Module
          </text>
          <text x={160} y={353} textAnchor="middle" fontSize={11} fill="#d97706">
            org.knime.workbench.explorer.view
          </text>
          <line x1={40} y1={363} x2={280} y2={363} stroke="#fde68a" strokeWidth={1} />
          <text x={160} y={379} textAnchor="middle" fontSize={10} fill="#475569">
            Workspace explorer, server mounts,
          </text>
          <text x={160} y={394} textAnchor="middle" fontSize={10} fill="#475569">
            content providers. ExplorerView (CBO=93).
          </text>
          <text x={160} y={409} textAnchor="middle" fontSize={10} fill="#d97706" fontWeight="600">
            ⚠ Highest package-level debt.
          </text>

          {/* ===== UI MODULE (top-left) ===== */}
          <rect x={60} y={85} width={80} height={18} rx={3} fill="#e0e7ff" stroke="#6366f1" strokeWidth={1.5} />
          <text x={100} y={98} textAnchor="middle" fontSize={9} fill="#3730a3" fontWeight="600">«subsystem»</text>
          <rect x={60} y={100} width={360} height={118} rx={4} fill="#eef2ff" stroke="#6366f1" strokeWidth={1.8} />
          <text x={240} y={135} textAnchor="middle" fontSize={15} fontWeight="700" fill="#3730a3">
            UI Module
          </text>
          <text x={240} y={153} textAnchor="middle" fontSize={11} fill="#6366f1">
            org.knime.workbench.ui · .ui.browser · .ui.layout
          </text>
          <line x1={80} y1={163} x2={400} y2={163} stroke="#c7d2fe" strokeWidth={1} />
          <text x={240} y={179} textAnchor="middle" fontSize={10} fill="#475569">
            UI framework (perspectives, menus, splash). Browser
          </text>
          <text x={240} y={194} textAnchor="middle" fontSize={10} fill="#475569">
            integration. Automatic layout engine (ui.layout).
          </text>

          {/* ===== WORKFLOWCOACH MODULE (top-right) ===== */}
          <rect x={680} y={85} width={80} height={18} rx={3} fill="#f3e8ff" stroke="#9333ea" strokeWidth={1.5} />
          <text x={720} y={98} textAnchor="middle" fontSize={9} fill="#581c87" fontWeight="600">«subsystem»</text>
          <rect x={680} y={100} width={360} height={118} rx={4} fill="#faf5ff" stroke="#9333ea" strokeWidth={1.8} />
          <text x={860} y={135} textAnchor="middle" fontSize={15} fontWeight="700" fill="#581c87">
            WorkflowCoach Module
          </text>
          <text x={860} y={153} textAnchor="middle" fontSize={11} fill="#9333ea">
            org.knime.workbench.workflowcoach
          </text>
          <line x1={700} y1={163} x2={1020} y2={163} stroke="#e9d5ff" strokeWidth={1} />
          <text x={860} y={179} textAnchor="middle" fontSize={10} fill="#475569">
            Node recommendation system.
          </text>
          <text x={860} y={194} textAnchor="middle" fontSize={10} fill="#475569">
            Frequency statistics, usage patterns.
          </text>

          {/* ================================================================
              DEPENDENCY ARROWS (dashed «use» lines)
              ================================================================ */}

          {/* Editor → Core */}
          <line x1={550} y1={418} x2={550} y2={520} stroke="#475569" strokeWidth={1.8} strokeDasharray="6,3" markerEnd="url(#use-arrow)" />
          <rect x={530} y={459} width={40} height={20} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={550} y={473} textAnchor="middle" fontSize={9} fill="#475569">«use»</text>

          {/* Repository → Core */}
          <line x1={940} y1={418} x2={770} y2={520} stroke="#475569" strokeWidth={1.8} strokeDasharray="6,3" markerEnd="url(#use-arrow)" />
          <rect x={835} y={459} width={40} height={20} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={855} y={473} textAnchor="middle" fontSize={9} fill="#475569">«use»</text>

          {/* Explorer → Core */}
          <line x1={160} y1={418} x2={330} y2={520} stroke="#475569" strokeWidth={1.8} strokeDasharray="6,3" markerEnd="url(#use-arrow)" />
          <rect x={225} y={459} width={40} height={20} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={245} y={473} textAnchor="middle" fontSize={9} fill="#475569">«use»</text>

          {/* UI → Core (Through the gap between Explorer and Editor) */}
          <line x1={325} y1={218} x2={325} y2={520} stroke="#475569" strokeWidth={1.5} strokeDasharray="6,3" markerEnd="url(#use-arrow)" />
          <rect x={305} y={359} width={40} height={20} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={325} y={373} textAnchor="middle" fontSize={9} fill="#475569">«use»</text>

          {/* WorkflowCoach → Core (Through the gap between Editor and Repository) */}
          <line x1={775} y1={218} x2={775} y2={520} stroke="#475569" strokeWidth={1.5} strokeDasharray="6,3" markerEnd="url(#use-arrow)" />
          <rect x={755} y={359} width={40} height={20} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={775} y={373} textAnchor="middle" fontSize={9} fill="#475569">«use»</text>

          {/* WorkflowCoach → Repository */}
          <line x1={860} y1={218} x2={940} y2={300} stroke="#475569" strokeWidth={1.5} strokeDasharray="6,3" markerEnd="url(#use-arrow)" />
          <rect x={880} y={249} width={40} height={20} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
          <text x={900} y={263} textAnchor="middle" fontSize={9} fill="#475569">«use»</text>

          {/* CYCLIC: Editor ↔ UI (ui.layout) — RED double-headed */}
          {/* Editor → UI */}
          <line x1={380} y1={300} x2={380} y2={218} stroke="#dc2626" strokeWidth={2} strokeDasharray="6,3" markerEnd="url(#cyclic-arrow)" />
          {/* UI → Editor */}
          <line x1={395} y1={218} x2={395} y2={300} stroke="#dc2626" strokeWidth={2} strokeDasharray="6,3" markerEnd="url(#cyclic-arrow)" />
          {/* Cyclic label */}
          <rect x={332} y={242} width={110} height={34} rx={4} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.5} />
          <text x={387} y={256} textAnchor="middle" fontSize={9} fontWeight="700" fill="#dc2626">⚠ CYCLIC</text>
          <text x={387} y={268} textAnchor="middle" fontSize={8} fill="#dc2626">12 + 105 deps</text>

          {/* ================================================================
              LEGEND
              ================================================================ */}
          <rect x={290} y={670} width={520} height={72} rx={6} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1} />
          <text x={306} y={690} fontSize={11} fontWeight="700" fill="#374151">Legend</text>

          <line x1={306} y1={708} x2={340} y2={708} stroke="#475569" strokeWidth={1.8} strokeDasharray="6,3" markerEnd="url(#use-arrow)" />
          <text x={347} y={712} fontSize={10} fill="#374151">«use» dependency (A depends on B)</text>

          <line x1={530} y1={708} x2={550} y2={708} stroke="#dc2626" strokeWidth={2} strokeDasharray="6,3" />
          <line x1={560} y1={708} x2={580} y2={708} stroke="#dc2626" strokeWidth={2} strokeDasharray="6,3" />
          <text x={588} y={712} fontSize={10} fill="#dc2626" fontWeight="600">Cyclic dependency (architectural smell)</text>

          <rect x={306} y={720} width={18} height={10} rx={2} fill="#1e3a5f" stroke="#2563eb" strokeWidth={1} />
          <text x={330} y={729} fontSize={10} fill="#374151">Core (foundation — kernel)</text>

          <text x={530} y={729} fontSize={10} fill="#374151">⚠ = Hotspot / High-risk module</text>
        </svg>
      </div>
    </div>
  );
}
