"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";

export function StatCard({ label, value, valueClassName = "", icon, iconWrapperClassName, hint, hintClassName }) {
	return (
		<Card className="shadow-sm border border-slate-100 bg-white">
			<CardHeader className="flex justify-between items-center pb-2 px-6 pt-6">
				<span className="font-semibold text-slate-500 text-sm">{label}</span>
				<div className={`p-2 rounded-xl ${iconWrapperClassName}`}>
					{icon}
				</div>
			</CardHeader>
			<CardContent className="px-6 pb-6 pt-0">
				<p className={`text-3xl sm:text-4xl font-bold text-slate-800 ${valueClassName}`}>{value}</p>
				<span className={`text-xs font-medium mt-1 inline-block ${hintClassName}`}>{hint}</span>
			</CardContent>
		</Card>
	);
}
