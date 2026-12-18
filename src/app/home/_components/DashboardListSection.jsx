"use client";

import { Card, CardContent, CardHeader } from "@heroui/react/card";
import { Button } from "@heroui/react/button";
import { FaCalendarAlt } from "react-icons/fa";

export function DashboardListSection({
	title,
	items,
	renderItem,
	onViewAll,
	viewAllLabel = "Ver todos",
	emptyTitle,
	emptyDescription,
}) {
	return (
		<section>
			<Card className="border border-slate-100 shadow-sm bg-white overflow-hidden">
				<CardHeader className="flex justify-between items-center p-6 border-b border-slate-50">
					<h2 className="text-base sm:text-lg font-bold text-slate-800">{title}</h2>

					{items.length > 0 && onViewAll && (
						<Button
							variant="light"
							size="sm"
							className="text-blue-600 hover:text-blue-700 font-semibold p-0 h-auto min-w-0 bg-transparent hover:bg-transparent data-[hover=true]:bg-transparent"
							onPress={onViewAll}
						>
							{viewAllLabel} →
						</Button>
					)}
				</CardHeader>

				{items.length === 0 ? (
					<CardContent className="py-16 px-6 flex flex-col items-center justify-center text-center">
						<div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 mb-4 border border-slate-100">
							<FaCalendarAlt aria-hidden="true" />
						</div>

						<h3 className="text-slate-700 font-bold mb-1">{emptyTitle}</h3>

						<p className="text-slate-400 text-sm max-w-sm font-medium">{emptyDescription}</p>
					</CardContent>
				) : (
					<ul className="divide-y divide-slate-50">
						{items.map((item) => (
							<li key={item.id} className="px-6 py-4">
								{renderItem(item)}
							</li>
						))}
					</ul>
				)}
			</Card>
		</section>
	);
}
