"use client";

import { Card, CardContent } from "@heroui/react";

export const FeatureCard = ({ icon, title, description, color }) => {
    const colorMap = {
        cyan: "bg-cyan-100 text-cyan-700 group-hover:bg-cyan-600",
        indigo: "bg-indigo-100 text-indigo-700 group-hover:bg-indigo-600",
        emerald: "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600",
    };

    const borderHoverMap = {
        cyan: "hover:border-cyan-200",
        indigo: "hover:border-indigo-200",
        emerald: "hover:border-emerald-200",
    };

    return (
        <Card
            className={`p-2 bg-slate-50 border border-slate-100 shadow-none transition-all group ${borderHoverMap[color] || ""}`}
        >
            <CardContent>
                <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold mb-4 transition-all ${colorMap[color] || ""} group-hover:text-white`}
                >
                    {icon}
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-2">
                    {title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                    {description}
                </p>
            </CardContent>
        </Card>
    );
};
