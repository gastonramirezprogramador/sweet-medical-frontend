"use client";

import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { useAppointmentSearch } from "@/hooks/useAppointmentSearch";
import { usePreselection } from "@/hooks/usePreselection";
import { Pagination } from "@/components/Pagination";
import { FilterPanel } from "./_components/FilterPanel";
import { ResultsHeader } from "./_components/ResultsHeader";
import { IdleState, LoadingState, ErrorState, EmptyState } from "./_components/ResultStates";
import { SlotsGrid } from "./_components/SlotsGrid";

export default function TurnosPage() {
	const {
		catalogs,
		filters,
		slots,
		pagination,
		status,
		errorMessage,
		updateFilter,
		resetFilters,
		handlePageChange,
		handleSortChange,
		executeSearch
	} = useAppointmentSearch();

	const [showMobileFilters, setShowMobileFilters] = useState(false);
	const totalPages = pagination ? Math.ceil(pagination.total / pagination.limit) : 1;

	const { handlePreselect, isSlotPreselected } = usePreselection();

	return (
		<AppLayout title="Buscar Turnos">
			<div className="flex flex-col md:flex-row gap-6 items-start">

				<FilterPanel
					show={showMobileFilters}
					catalogs={catalogs}
					filters={filters}
					updateFilter={updateFilter}
					resetFilters={resetFilters}
					onApply={() => setShowMobileFilters(false)}
				/>

				{/* ÁREA DE RESULTADOS */}
				<div className="flex-1 w-full space-y-6">

					<ResultsHeader
						slots={slots}
						pagination={pagination}
						showMobileFilters={showMobileFilters}
						onToggleMobileFilters={() => setShowMobileFilters(!showMobileFilters)}
						sort={filters.sort}
						onSortChange={handleSortChange}
					/>

					{/* Controles de Paginación (superior) */}
					{status === "success" && totalPages > 1 && (
						<div className="flex justify-center pb-2">
							<Pagination
								total={totalPages}
								initialPage={1}
								page={filters.page}
								onChange={handlePageChange}
								color="primary"
								radius="xl"
								size="md"
								className="shadow-sm"
							/>
						</div>
					)}

					{/* Grilla de Turnos / Estados */}
					{status === "idle" && <IdleState />}
					{status === "loading" && <LoadingState />}
					{status === "error" && (
						<ErrorState errorMessage={errorMessage} onRetry={() => executeSearch(filters)} />
					)}
					{status === "success" && slots.length === 0 && <EmptyState />}
					{status === "success" && slots.length > 0 && (
						<SlotsGrid slots={slots} onPreselect={handlePreselect} isSlotPreselected={isSlotPreselected} />
					)}

					{/* Controles de Paginación */}
					{status === "success" && totalPages > 1 && (
						<div className="flex justify-center pt-6">
							<Pagination
								total={totalPages}
								initialPage={1}
								page={filters.page}
								onChange={handlePageChange}
								color="primary"
								radius="xl"
								size="md"
								className="shadow-sm"
							/>
						</div>
					)}
				</div>
			</div>
		</AppLayout>
	);
}
