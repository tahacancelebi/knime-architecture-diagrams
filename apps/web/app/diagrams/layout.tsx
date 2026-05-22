import Link from "next/link";

export default function DiagramsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", background: "#f8f9fa", minHeight: "100vh" }}>
      <nav style={{
        background: "#1e293b", padding: "10px 24px", display: "flex",
        gap: 24, alignItems: "center", flexWrap: "wrap"
      }}>
        <span style={{ color: "#94a3b8", fontSize: 12, marginRight: 8, fontWeight: 600 }}>KNIME T2 DIAGRAMS</span>
        {[
          { href: "/diagrams", label: "Index" },
          { href: "/diagrams/context", label: "1. Context" },
          { href: "/diagrams/module-view", label: "2. Module View" },
          { href: "/diagrams/cc-view", label: "3. C&C View" },
          { href: "/diagrams/deployment", label: "4. Deployment" },
          { href: "/diagrams/qa-scenario", label: "5. QA Scenario" },
        ].map(({ href, label }) => (
          <Link key={href} href={href} style={{ color: "#e2e8f0", fontSize: 13, textDecoration: "none" }}>
            {label}
          </Link>
        ))}
      </nav>
      {children}
    </div>
  );
}
