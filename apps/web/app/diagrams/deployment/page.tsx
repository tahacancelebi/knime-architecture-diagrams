import { DownloadButton } from "../../../components/DownloadButton";

export default function DeploymentDiagram() {
  return (
    <div style={{ padding: "32px 48px" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
        Allocation (Deployment) View — UML Deployment Diagram
      </h2>
      <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>
        Section 7 · C&amp;C bileşenlerinin fiziksel node'lara atanması · Desktop-based OSS
      </p>

      <DownloadButton targetId="diagram" filename="knime-deployment-diagram.svg" />

      <div
        id="diagram"
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          marginTop: "50px",
          display: "inline-block",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={1100}
          height={730}
          viewBox="0 0 1100 730"
          style={{ display: "block" }}
        >
          <defs>
            <marker id="comm" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
            </marker>
            <marker id="comm-l" markerWidth="10" markerHeight="7" refX="1" refY="3.5" orient="auto">
              <polygon points="10 0, 0 3.5, 10 7" fill="#64748b" />
            </marker>
          </defs>

          <rect width={1100} height={730} fill="#f8fafc" />

          {/* Title */}
          <text x={550} y={24} textAnchor="middle" fontSize={18} fontWeight="700" fill="#0f172a">
            KNIME Workbench — Allocation (Deployment) View
          </text>
          <text x={550} y={44} textAnchor="middle" fontSize={11} fill="#94a3b8">
            UML Deployment Diagram · Components from C&amp;C View (Section 6) allocated to nodes
          </text>

          {/* ============================================================
              NODE 1: DEVELOPER WORKSTATION — UML 3D box
              3D box = main rect + top parallelogram + right parallelogram
          ============================================================ */}
          {/* right face */}
          <polygon points="880,80 920,62 920,590 880,608" fill="#d1d5db" stroke="#6b7280" strokeWidth={1.5} />
          {/* top face */}
          <polygon points="40,80 80,62 920,62 880,80" fill="#e5e7eb" stroke="#6b7280" strokeWidth={1.5} />
          {/* main face */}
          <rect x={40} y={80} width={840} height={528} rx={0} fill="#f9fafb" stroke="#6b7280" strokeWidth={2} />

          <text x={440} y={106} textAnchor="middle" fontSize={13} fontWeight="700" fill="#374151">«device»</text>
          <text x={440} y={124} textAnchor="middle" fontSize={16} fontWeight="700" fill="#111827">Developer Workstation</text>
          <line x1={60} y1={134} x2={860} y2={134} stroke="#e5e7eb" strokeWidth={1.5} />

          {/* ── Sub-node: JVM Execution Environment ── */}
          {/* right face */}
          <polygon points="830,152 858,140 858,460 830,472" fill="#bfdbfe" stroke="#3b82f6" strokeWidth={1} />
          {/* top face */}
          <polygon points="68,152 96,140 858,140 830,152" fill="#dbeafe" stroke="#3b82f6" strokeWidth={1} />
          {/* main face */}
          <rect x={68} y={152} width={762} height={320} rx={0} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.8} />

          <text x={460} y={178} textAnchor="middle" fontSize={11} fontWeight="700" fill="#1d4ed8">«executionEnvironment»</text>
          <text x={460} y={196} textAnchor="middle" fontSize={13} fontWeight="700" fill="#1e40af">Java 17+ JVM</text>
          <line x1={88} y1={208} x2={808} y2={208} stroke="#bfdbfe" strokeWidth={1} />

          {/* ── Sub-sub-node: Eclipse RCP / OSGi ── */}
          {/* right face */}
          <polygon points="800,224 820,215 820,446 800,455" fill="#a5b4fc" stroke="#6366f1" strokeWidth={1} />
          {/* top face */}
          <polygon points="96,224 116,215 820,215 800,224" fill="#c7d2fe" stroke="#6366f1" strokeWidth={1} />
          {/* main face */}
          <rect x={96} y={224} width={704} height={231} rx={0} fill="#eef2ff" stroke="#6366f1" strokeWidth={1.5} />

          <text x={460} y={246} textAnchor="middle" fontSize={10} fontWeight="700" fill="#3730a3">«executionEnvironment»</text>
          <text x={460} y={264} textAnchor="middle" fontSize={12} fontWeight="700" fill="#4338ca">Eclipse RCP Platform (OSGi Container)</text>
          <line x1={116} y1={274} x2={780} y2={274} stroke="#c7d2fe" strokeWidth={1} />

          {/* ── 6 COMPONENTS from C&C View (Section 6), allocated here ── */}
          {/* Row 1: 3 components */}
          {[
            { x: 114, name: "Workflow Editor", border: "#db2777", bg: "#fdf2f8", note: "(God Class inside)" },
            { x: 330, name: "Layout Engine", border: "#6366f1", bg: "#eef2ff", note: "(ILayoutEngine)" },
            { x: 546, name: "Node Repository", border: "#059669", bg: "#ecfdf5", note: "(INodeRepository)" },
          ].map(({ x, name, border, bg, note }) => (
            <g key={x}>
              <rect x={x} y={286} width={198} height={66} rx={4} fill={bg} stroke={border} strokeWidth={1.5} />
              {/* component icon */}
              <rect x={x + 168} y={294} width={22} height={8} rx={2} fill="#fff" stroke={border} strokeWidth={1} />
              <rect x={x + 168} y={306} width={22} height={8} rx={2} fill="#fff" stroke={border} strokeWidth={1} />
              <text x={x + 99} y={310} textAnchor="middle" fontSize={9} fill={border}>«component»</text>
              <text x={x + 99} y={328} textAnchor="middle" fontSize={11} fontWeight="700" fill="#111827">{name}</text>
              <text x={x + 99} y={342} textAnchor="middle" fontSize={9} fill="#6b7280">{note}</text>
            </g>
          ))}

          {/* Row 2: 3 components */}
          {[
            { x: 114, name: "Core Services", border: "#2563eb", bg: "#eff6ff", note: "(ICoreService)" },
            { x: 330, name: "Explorer View", border: "#d97706", bg: "#fffbeb", note: "(IExplorerService)" },
            { x: 546, name: "Workflow Coach", border: "#9333ea", bg: "#faf5ff", note: "(IWorkflowCoach)" },
          ].map(({ x, name, border, bg, note }) => (
            <g key={x}>
              <rect x={x} y={368} width={198} height={66} rx={4} fill={bg} stroke={border} strokeWidth={1.5} />
              <rect x={x + 168} y={376} width={22} height={8} rx={2} fill="#fff" stroke={border} strokeWidth={1} />
              <rect x={x + 168} y={388} width={22} height={8} rx={2} fill="#fff" stroke={border} strokeWidth={1} />
              <text x={x + 99} y={392} textAnchor="middle" fontSize={9} fill={border}>«component»</text>
              <text x={x + 99} y={410} textAnchor="middle" fontSize={11} fontWeight="700" fill="#111827">{name}</text>
              <text x={x + 99} y={424} textAnchor="middle" fontSize={9} fill="#6b7280">{note}</text>
            </g>
          ))}

          {/* ── Local Storage sub-node ── */}
          <polygon points="68,492 90,482 700,482 678,492" fill="#fde68a" stroke="#b45309" strokeWidth={1} />
          <polygon points="700,482 678,492 678,598 700,588" fill="#fcd34d" stroke="#b45309" strokeWidth={1} />
          <rect x={68} y={492} width={610} height={106} rx={0} fill="#fffbeb" stroke="#b45309" strokeWidth={1.5} />

          <text x={390} y={514} textAnchor="middle" fontSize={10} fontWeight="700" fill="#92400e">«device»  Local Storage</text>
          <line x1={88} y1={524} x2={658} y2={524} stroke="#fde68a" strokeWidth={1} />

          {/* Storage artifacts */}
          {[
            { x: 84, label: "Workflow Files", ext: "«artifact»  .knwf / .knime" },
            { x: 284, label: "Preferences", ext: "«artifact»  workspace.xml" },
            { x: 484, label: "Plugin Cache", ext: "«artifact»  p2/ update data" },
          ].map(({ x, label, ext }) => (
            <g key={x}>
              <rect x={x} y={536} width={176} height={46} rx={4} fill="#ffffff" stroke="#b45309" strokeWidth={1} />
              <text x={x + 88} y={556} textAnchor="middle" fontSize={10} fontWeight="600" fill="#111827">{label}</text>
              <text x={x + 88} y={572} textAnchor="middle" fontSize={8} fill="#6b7280">{ext}</text>
            </g>
          ))}

          {/* ── File I/O path: Eclipse ↔ Local Storage ── */}
          <line x1={400} y1={455} x2={400} y2={490}
            stroke="#6b7280" strokeWidth={2} markerEnd="url(#comm)" markerStart="url(#comm-l)" />
          <rect x={406} y={464} width={52} height={18} rx={3} fill="#f9fafb" stroke="#e5e7eb" strokeWidth={1} />
          <text x={432} y={477} textAnchor="middle" fontSize={8} fill="#374151">File I/O</text>

          {/* ============================================================
              NODE 2: KNIME UPDATE SITE (remote)
          ============================================================ */}
          {/* right face */}
          <polygon points="1040,200 1080,184 1080,480 1040,496" fill="#d1d5db" stroke="#6b7280" strokeWidth={1.5} />
          {/* top face */}
          <polygon points="940,200 980,184 1080,184 1040,200" fill="#e5e7eb" stroke="#6b7280" strokeWidth={1.5} />
          {/* main face */}
          <rect x={940} y={200} width={100} height={296} rx={0} fill="#f9fafb" stroke="#6b7280" strokeWidth={2} />

          <text x={990} y={224} textAnchor="middle" fontSize={9} fontWeight="700" fill="#374151">«device»</text>
          <text x={990} y={240} textAnchor="middle" fontSize={11} fontWeight="700" fill="#111827">KNIME</text>
          <text x={990} y={256} textAnchor="middle" fontSize={11} fontWeight="700" fill="#111827">Update</text>
          <text x={990} y={272} textAnchor="middle" fontSize={11} fontWeight="700" fill="#111827">Site</text>
          <line x1={950} y1={282} x2={1030} y2={282} stroke="#e5e7eb" strokeWidth={1} />
          <text x={990} y={298} textAnchor="middle" fontSize={9} fill="#6b7280">[Remote</text>
          <text x={990} y={312} textAnchor="middle" fontSize={9} fill="#6b7280">Server]</text>

          <rect x={950} y={322} width={80} height={56} rx={4} fill="#ffffff" stroke="#6b7280" strokeWidth={1} />
          <text x={990} y={340} textAnchor="middle" fontSize={8} fill="#374151">«artifact»</text>
          <text x={990} y={356} textAnchor="middle" fontSize={9} fontWeight="600" fill="#111827">Plugin</text>
          <text x={990} y={368} textAnchor="middle" fontSize={9} fontWeight="600" fill="#111827">Repository</text>

          {/* Communication path: Workstation ↔ Update Site */}
          <line x1={882} y1={348} x2={938} y2={348}
            stroke="#6b7280" strokeWidth={2} markerEnd="url(#comm)" markerStart="url(#comm-l)" />
          <rect x={884} y={328} width={54} height={28} rx={3} fill="#f9fafb" stroke="#e5e7eb" strokeWidth={1} />
          <text x={911} y={341} textAnchor="middle" fontSize={8} fill="#374151">HTTP / P2</text>
          <text x={911} y={351} textAnchor="middle" fontSize={8} fill="#374151">protocol</text>

          {/* ============================================================
              LEGEND
          ============================================================ */}
          <rect x={40} y={650} width={720} height={70} rx={6} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1} />
          <text x={56} y={670} fontSize={11} fontWeight="700" fill="#374151">Legend</text>

          {/* 3D node */}
          <rect x={56} y={678} width={30} height={20} fill="#f9fafb" stroke="#6b7280" strokeWidth={1.5} />
          <polygon points="56,678 66,672 86,672 76,678" fill="#e5e7eb" stroke="#6b7280" strokeWidth={1} />
          <text x={94} y={692} fontSize={10} fill="#374151">«device» node</text>

          {/* execution env */}
          <rect x={176} y={678} width={30} height={20} fill="#eff6ff" stroke="#3b82f6" strokeWidth={1.5} />
          <text x={213} y={692} fontSize={10} fill="#374151">«executionEnvironment»</text>

          {/* component */}
          <rect x={376} y={678} width={30} height={20} fill="#f8fafc" stroke="#475569" strokeWidth={1.5} />
          <rect x={398} y={682} width={12} height={5} rx={1} fill="#e2e8f0" stroke="#475569" strokeWidth={0.8} />
          <rect x={398} y={691} width={12} height={5} rx={1} fill="#e2e8f0" stroke="#475569" strokeWidth={0.8} />
          <text x={416} y={692} fontSize={10} fill="#374151">«component» (from C&amp;C View)</text>

          {/* comm path */}
          <line x1={576} y1={688} x2={616} y2={688}
            stroke="#6b7280" strokeWidth={2} markerEnd="url(#comm)" markerStart="url(#comm-l)" />
          <text x={624} y={692} fontSize={10} fill="#374151">Communication path</text>
        </svg>
      </div>
    </div>
  );
}
