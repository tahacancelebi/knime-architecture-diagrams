import Link from "next/link";

const diagrams = [
  {
    href: "/diagrams/context",
    title: "Context Diagram",
    section: "Section 2",
    desc: "C4 Level-1 — KNIME Workbench ve dış aktörler",
    color: "#3b82f6",
  },
  {
    href: "/diagrams/module-view",
    title: "Module View",
    section: "Section 5",
    desc: "UML Package Diagram — 6 kavramsal modül ve bağımlılıklar",
    color: "#8b5cf6",
  },
  {
    href: "/diagrams/cc-view",
    title: "C&C View",
    section: "Section 6",
    desc: "UML Component Diagram — Runtime bileşenler ve arayüzler",
    color: "#10b981",
  },
  {
    href: "/diagrams/deployment",
    title: "Deployment (Allocation) View",
    section: "Section 7",
    desc: "UML Deployment DiagramS — Fiziksel yerleşim ve node'lar",
    color: "#f59e0b",
  },
  {
    href: "/diagrams/qa-scenario",
    title: "QA Scenario",
    section: "Section 8",
    desc: "Maintainability Scenario — WorkflowEditor modifikasyon senaryosu",
    color: "#dc2626",
  },
];

export default function DiagramsIndex() {
  return (
    <div style={{ padding: "40px 48px", maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>
        KNIME Workbench — T2 Architectural Diagrams
      </h1>
      <p style={{ color: "#64748b", fontSize: 14, marginBottom: 40 }}>
        BBM485 Software Architectures · Kavramsal Mimari Görselleştirmeleri
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {diagrams.map(({ href, title, section, desc, color }) => (
          <Link key={href} href={href} style={{ textDecoration: "none" }}>
            <div style={{
              background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12,
              padding: "24px 28px", cursor: "pointer",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              borderLeft: `4px solid ${color}`,
            }}>
              <div style={{ fontSize: 11, color, fontWeight: 700, textTransform: "uppercase", marginBottom: 6 }}>
                {section}
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>
                {title}
              </div>
              <div style={{ fontSize: 13, color: "#64748b" }}>{desc}</div>
            </div>
          </Link>
        ))}
      </div>
      <div style={{
        marginTop: 40, background: "#f1f5f9", borderRadius: 8, padding: "16px 20px",
        fontSize: 13, color: "#475569"
      }}>
        <strong>Screenshot alma:</strong> Her diyagram sayfasını aç → diyagramın üzerine gel →{" "}
        <code style={{ background: "#e2e8f0", padding: "2px 6px", borderRadius: 4 }}>Cmd+Shift+4</code> ile seç → PNG kaydet → rapora ekle.
      </div>
    </div>
  );
}
