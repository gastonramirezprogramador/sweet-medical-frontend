"use client";

import { Pagination as HeroPagination } from "@heroui/react";
import { useState, useMemo } from "react";

export function Pagination({
    initialPage = 1,
    page: controlledPage,
    total = 1,
    onChange,
    className = "",
    ...props
}) {
    const [internalPage, setInternalPage] = useState(initialPage);
    const page = controlledPage ?? internalPage;

    const handlePageChange = (newPage) => {
        setInternalPage(newPage);
        if (onChange) onChange(newPage);
    };

    const pageNumbers = useMemo(() => {
        const pages = [];

        pages.push(1);

        if (page > 3) {
            pages.push("ellipsis");
        }

        const start = Math.max(2, page - 1);
        const end = Math.min(total - 1, page + 1);

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        if (page < total - 2) {
            pages.push("ellipsis");
        }

        pages.push(total);

        return pages;
    }, [page, total]);

    return (
        <HeroPagination
            className={`justify-center ${className}`}
            color="primary"
            radius="xl"
            size="md"
            {...props}
        >
            <HeroPagination.Content className="w-full flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-slate-50/80 p-1.5 shadow-sm">
                {/* Botón Anterior */}
                <HeroPagination.Item>
                    <HeroPagination.Previous
                        isDisabled={page === 1}
                        onPress={() => handlePageChange(page - 1)}
                        className="flex items-center gap-1 px-2.5 sm:px-3 h-9 text-xs font-medium text-slate-600 hover:text-blue-600 hover:bg-white active:scale-95 rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1 disabled:opacity-40 disabled:pointer-events-none disabled:hover:bg-transparent disabled:hover:text-slate-600"
                    >
                        <HeroPagination.PreviousIcon className="w-3.5 h-3.5 shrink-0" />
                        <span className="hidden sm:inline">Anterior</span>
                    </HeroPagination.Previous>
                </HeroPagination.Item>

                {/* Números y Puntos Suspensivos */}
                {pageNumbers.map((p, i) =>
                    p === "ellipsis" ? (
                        <HeroPagination.Item key={`ellipsis-${i}`}>
                            <HeroPagination.Ellipsis className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 text-slate-400 font-medium select-none" />
                        </HeroPagination.Item>
                    ) : (
                        <HeroPagination.Item key={p}>
                            <HeroPagination.Link
                                isActive={p === page}
                                onPress={() => handlePageChange(p)}
                                className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 text-sm font-semibold rounded-xl cursor-pointer select-none transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1
                                    ${p === page
                                        ? "bg-blue-600 text-white shadow-md shadow-blue-200 scale-105"
                                        : "text-slate-600 hover:bg-white hover:text-blue-600 hover:shadow-xs"
                                    }`}
                            >
                                {p}
                            </HeroPagination.Link>
                        </HeroPagination.Item>
                    ),
                )}

                {/* Botón Siguiente */}
                <HeroPagination.Item>
                    <HeroPagination.Next
                        isDisabled={page === total}
                        onPress={() => handlePageChange(page + 1)}
                        className="flex items-center gap-1 px-2.5 sm:px-3 h-9 text-xs font-medium text-slate-600 hover:text-blue-600 hover:bg-white active:scale-95 rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1 disabled:opacity-40 disabled:pointer-events-none disabled:hover:bg-transparent disabled:hover:text-slate-600"
                    >
                        <span className="hidden sm:inline">Siguiente</span>
                        <HeroPagination.NextIcon className="w-3.5 h-3.5 shrink-0" />
                    </HeroPagination.Next>
                </HeroPagination.Item>
            </HeroPagination.Content>
        </HeroPagination>
    );
}
