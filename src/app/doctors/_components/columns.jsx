"use client";

export const doctorsColumns = [
    {
        header: "MÉDICO",
        accessorKey: "name",
        cell: ({ row }) => {
            const d = row.original;
            const initials = (d.name || "M").substring(0, 2).toUpperCase();
            return (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-sm shrink-0">
                        {initials}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-800">{d.name || "Sin nombre"}</span>
                        <span className="text-xs text-slate-400">{d.user?.email || d.email || "Sin email"}</span>
                    </div>
                </div>
            );
        },
    },
    {
        header: "MATRÍCULA",
        accessorKey: "tuition",
        meta: { className: "hidden sm:table-cell" },
        cell: (info) => (
            <span className="text-slate-600 font-medium">{info.getValue() || "N/A"}</span>
        ),
    },
    {
        header: "ESPECIALIDADES",
        accessorKey: "specialties",
        meta: { className: "hidden md:table-cell" },
        cell: ({ row }) => {
            const specialties = row.original.specialties ?? [];
            if (specialties.length === 0) {
                return <span className="text-slate-400 text-xs">Sin especialidades</span>;
            }
            return (
                <span className="text-sm text-slate-600">
                    {specialties.map((s) => s.name ?? s).join(", ")}
                </span>
            );
        },
    },
    {
        header: "SEDES",
        accessorKey: "locations",
        meta: { className: "hidden lg:table-cell" },
        cell: ({ row }) => {
            const locations = row.original.locations ?? [];
            if (locations.length === 0) {
                return <span className="text-slate-400 text-xs">Sin sedes</span>;
            }
            return (
                <span className="text-sm text-slate-600">
                    {locations.map((l) => l.name ?? l).join(", ")}
                </span>
            );
        },
    },
];
