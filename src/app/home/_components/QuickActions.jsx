"use client";

export function QuickActions({ actions }) {
	return (
		<section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
			{actions.map(({ label, icon: Icon, onClick }) => (
				<button
					key={label}
					type="button"
					onClick={onClick}
					className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all text-left font-semibold text-slate-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
				>
					<span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
						<Icon aria-hidden="true" />
					</span>
					{label}
				</button>
			))}
		</section>
	);
}
