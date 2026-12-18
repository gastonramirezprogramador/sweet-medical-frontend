"use client";

export function ProfileInfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 text-slate-700">
      <span className="text-blue-500 shrink-0">{icon}</span>
      <div>
        <p className="text-xs text-slate-400 font-medium">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
