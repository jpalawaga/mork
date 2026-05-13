import type { ReactNode } from "react";

export default function SectionHead({
  title,
  right,
  accent = "hazard",
}: {
  title: string;
  right?: ReactNode;
  accent?: "hazard" | "rot";
}) {
  const text = accent === "rot" ? "text-rot/90" : "text-hazard/90";
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className={`font-display uppercase ${text}`}>{title}</h2>
      {right}
    </div>
  );
}
