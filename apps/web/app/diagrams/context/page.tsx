import { DownloadButton } from "../../../components/DownloadButton";

export default function ContextDiagram() {
  return (
    <div style={{ padding: "32px 48px" }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
        Context Diagram — C4 Level 1
      </h2>
      <p style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>
        Section 2 · KNIME Workbench ve dış aktörler
      </p>

      <DownloadButton targetId="diagram" filename="knime-context-diagram.svg" />

      {/* Diagram container — screenshot this */}
      <div
        id="diagram"
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          padding: 0,
          display: "inline-block",
          boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={1100}
          height={685}
          viewBox="0 0 1100 685"
          style={{ display: "block" }}
        >
          <defs>
            <marker id="arrow-b" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
            </marker>
            <marker id="arrow-r" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
            </marker>
          </defs>

          {/* Background */}
          <rect width={1100} height={685} fill="#f8fafc" />

          {/* Title */}
          <text x={550} y={38} textAnchor="middle" fontSize={18} fontWeight="700" fill="#0f172a">
            KNIME Workbench — System Context Diagram
          </text>
          <text x={550} y={58} textAnchor="middle" fontSize={12} fill="#94a3b8">
            C4 Model · Level 1
          </text>

          <g transform="translate(0, -35)">
            {/* ===== CENTRAL SYSTEM ===== */}
            <rect x={350} y={260} width={400} height={180} rx={8} fill="#1e3a5f" stroke="#2563eb" strokeWidth={2} />
            <text x={550} y={328} textAnchor="middle" fontSize={16} fontWeight="700" fill="#ffffff">
              KNIME Workbench
            </text>
            <text x={550} y={348} textAnchor="middle" fontSize={11} fill="#93c5fd">
              [Software System]
            </text>
            <line x1={380} y1={362} x2={720} y2={362} stroke="#334d6e" strokeWidth={1} />
            <text x={550} y={380} textAnchor="middle" fontSize={10} fill="#bfdbfe">
              Eclipse RCP-based GUI for KNIME Analytics Platform.
            </text>
            <text x={550} y={396} textAnchor="middle" fontSize={10} fill="#bfdbfe">
              Provides workflow canvas, node repository,
            </text>
            <text x={550} y={412} textAnchor="middle" fontSize={10} fill="#bfdbfe">
              and all workflow design/execution interactions.
            </text>

            {/* ===== ACTOR: Data Scientist (top-left) ===== */}
            {/* Person icon */}
            <circle cx={120} cy={168} r={22} fill="none" stroke="#0f172a" strokeWidth={2} />
            <line x1={120} y1={190} x2={120} y2={230} stroke="#0f172a" strokeWidth={2} />
            <line x1={95} y1={205} x2={145} y2={205} stroke="#0f172a" strokeWidth={2} />
            <line x1={120} y1={230} x2={100} y2={258} stroke="#0f172a" strokeWidth={2} />
            <line x1={120} y1={230} x2={140} y2={258} stroke="#0f172a" strokeWidth={2} />
            <text x={120} y={280} textAnchor="middle" fontSize={13} fontWeight="600" fill="#0f172a">
              Data Scientist
            </text>
            <text x={120} y={296} textAnchor="middle" fontSize={10} fill="#475569">
              [Person]
            </text>
            <text x={120} y={316} textAnchor="middle" fontSize={10} fill="#475569">
              Designs, configures,
            </text>
            <text x={120} y={330} textAnchor="middle" fontSize={10} fill="#475569">
              and executes workflows
            </text>

            {/* Arrow: Data Scientist → KNIME */}
            <line x1={175} y1={320} x2={345} y2={340} stroke="#64748b" strokeWidth={1.5} strokeDasharray="0" markerEnd="url(#arrow-b)" />
            <rect x={195} y={308} width={120} height={28} rx={4} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
            <text x={255} y={321} textAnchor="middle" fontSize={9} fill="#475569">
              Uses / Interacts with
            </text>
            <text x={255} y={331} textAnchor="middle" fontSize={9} fill="#475569">
              [GUI interaction]
            </text>

            {/* ===== ACTOR: Local File System (bottom-left) ===== */}
            <rect x={60} y={482} width={140} height={80} rx={6} fill="none" stroke="#374151" strokeWidth={2} />
            <text x={130} y={510} textAnchor="middle" fontSize={13} fontWeight="600" fill="#0f172a">
              Local File System
            </text>
            <text x={130} y={528} textAnchor="middle" fontSize={10} fill="#475569">
              [External System]
            </text>
            <text x={130} y={544} textAnchor="middle" fontSize={10} fill="#475569">
              Workflow files (.knwf)
            </text>

            {/* Arrow: KNIME ↔ File System */}
            <line x1={350} y1={420} x2={210} y2={493} stroke="#64748b" strokeWidth={1.5} markerEnd="url(#arrow-b)" />
            <line x1={210} y1={505} x2={350} y2={435} stroke="#64748b" strokeWidth={1.5} markerEnd="url(#arrow-b)" />
            <rect x={208} y={434} width={104} height={30} rx={4} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
            <text x={260} y={447} textAnchor="middle" fontSize={9} fill="#475569">
              Reads / Writes
            </text>
            <text x={260} y={458} textAnchor="middle" fontSize={9} fill="#475569">
              [File I/O]
            </text>

            {/* ===== ACTOR: KNIME Extension Repository (top-right) ===== */}
            <rect x={890} y={120} width={160} height={84} rx={6} fill="none" stroke="#374151" strokeWidth={2} />
            <text x={970} y={142} textAnchor="middle" fontSize={13} fontWeight="600" fill="#0f172a">
              KNIME Extension
            </text>
            <text x={970} y={158} textAnchor="middle" fontSize={13} fontWeight="600" fill="#0f172a">
              Repository
            </text>
            <text x={970} y={176} textAnchor="middle" fontSize={10} fill="#475569">
              [External System]
            </text>
            <text x={970} y={192} textAnchor="middle" fontSize={10} fill="#475569">
              Plugins / Nodes (P2/HTTP)
            </text>

            {/* Arrow: KNIME ← Ext Repo */}
            <line x1={755} y1={310} x2={888} y2={200} stroke="#64748b" strokeWidth={1.5} markerEnd="url(#arrow-b)" />
            <rect x={790} y={232} width={106} height={28} rx={4} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
            <text x={843} y={245} textAnchor="middle" fontSize={9} fill="#475569">
              Downloads plugins
            </text>
            <text x={843} y={256} textAnchor="middle" fontSize={9} fill="#475569">
              [HTTP / P2 protocol]
            </text>

            {/* ===== ACTOR: Java/Eclipse Runtime (right) ===== */}
            <rect x={890} y={300} width={160} height={84} rx={6} fill="none" stroke="#374151" strokeWidth={2} />
            <text x={970} y={322} textAnchor="middle" fontSize={13} fontWeight="600" fill="#0f172a">
              Java / Eclipse
            </text>
            <text x={970} y={338} textAnchor="middle" fontSize={13} fontWeight="600" fill="#0f172a">
              Runtime
            </text>
            <text x={970} y={356} textAnchor="middle" fontSize={10} fill="#475569">
              [External System]
            </text>
            <text x={970} y={372} textAnchor="middle" fontSize={10} fill="#475569">
              JVM + OSGi container
            </text>

            {/* Arrow: KNIME runs on Runtime */}
            <line x1={750} y1={350} x2={888} y2={350} stroke="#64748b" strokeWidth={1.5} markerEnd="url(#arrow-b)" />
            <rect x={769} y={337} width={100} height={22} rx={4} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
            <text x={819} y={352} textAnchor="middle" fontSize={9} fill="#475569">
              Runs on [JVM / OSGi]
            </text>

            {/* ===== ACTOR: External Data Sources (bottom-right) ===== */}
            <rect x={880} y={482} width={170} height={80} rx={6} fill="none" stroke="#374151" strokeWidth={2} />
            <text x={965} y={510} textAnchor="middle" fontSize={13} fontWeight="600" fill="#0f172a">
              External Data Sources
            </text>
            <text x={965} y={528} textAnchor="middle" fontSize={10} fill="#475569">
              [External System]
            </text>
            <text x={965} y={544} textAnchor="middle" fontSize={10} fill="#475569">
              DBs, Files, REST APIs
            </text>

            {/* Arrow: KNIME → Data Sources */}
            <line x1={750} y1={420} x2={878} y2={493} stroke="#64748b" strokeWidth={1.5} markerEnd="url(#arrow-b)" />
            <rect x={779} y={432} width={108} height={28} rx={4} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1} />
            <text x={833} y={445} textAnchor="middle" fontSize={9} fill="#475569">
              Connects via node
            </text>
            <text x={833} y={456} textAnchor="middle" fontSize={9} fill="#475569">
              configurations
            </text>

            {/* Legend */}
            <rect x={40} y={618} width={460} height={80} rx={6} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={1} />
            <text x={56} y={636} fontSize={11} fontWeight="600" fill="#374151">Legend</text>
            <rect x={56} y={650} width={24} height={16} rx={2} fill="#1e3a5f" stroke="#2563eb" strokeWidth={1.5} />
            <text x={86} y={662} fontSize={10} fill="#374151">System being described</text>
            <rect x={240} y={650} width={24} height={16} rx={2} fill="none" stroke="#374151" strokeWidth={1.5} />
            <text x={270} y={662} fontSize={10} fill="#374151">External person / system</text>
            <line x1={56} y1={676} x2={76} y2={676} stroke="#64748b" strokeWidth={1.5} markerEnd="url(#arrow-b)" />
            <text x={86} y={680} fontSize={10} fill="#374151">Relationship (interaction / dependency)</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
