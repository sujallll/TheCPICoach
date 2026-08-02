interface SectionLabelProps {
  children: React.ReactNode;
  center?: boolean;
  light?: boolean;
}

export default function SectionLabel({ children, center, light }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${center ? "justify-center" : ""}`}>
      <div style={{ width: 28, height: 1, background: "#FF1A1A", flexShrink: 0 }} />
      <span
        className="label-text"
        style={{ color: light ? "rgba(255,255,255,0.45)" : "#FF1A1A" }}
      >
        {children}
      </span>
      {center && <div style={{ width: 28, height: 1, background: "#FF1A1A", flexShrink: 0 }} />}
    </div>
  );
}
