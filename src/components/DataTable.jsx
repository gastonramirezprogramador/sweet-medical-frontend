import {
    useReactTable,
    getCoreRowModel,
    flexRender,
    getSortedRowModel,
    getPaginationRowModel,
} from "@tanstack/react-table";
import {
    Table,
    TableHeader,
    TableContent,
    TableColumn,
    TableBody,
    TableRow,
    TableCell,
} from "@heroui/react";

export function DataTable({
    columns,
    data,
    className = "",
    "aria-label": ariaLabel,
    reactTableProps = {},
    ...props
}) {
    "use no memo";
    
    // eslint-disable-next-line react-hooks/incompatible-library
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        ...reactTableProps,
    });

    return (
        <div className="overflow-x-auto w-full">
            <Table
                aria-label={ariaLabel}
                className={className}
                {...props}
            >
                <TableContent aria-label={ariaLabel}>
                    <TableHeader
                        columns={table.getHeaderGroups()[0]?.headers || []}
                    >
                        {(header) => (
                            <TableColumn
                                key={header.id}
                                isRowHeader={header.index === 0}
                                className={header.column.columnDef.meta?.className}
                            >
                                {flexRender(
                                    header.column.columnDef.header,
                                    header.getContext(),
                                )}
                            </TableColumn>
                        )}
                    </TableHeader>

                    <TableBody items={table.getRowModel().rows}>
                        {(row) => (
                            <TableRow key={row.id}>
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell
                                        key={cell.id}
                                        className={cell.column.columnDef.meta?.className}
                                    >
                                        {flexRender(
                                            cell.column.columnDef.cell,
                                            cell.getContext(),
                                        )}
                                    </TableCell>
                                ))}
                            </TableRow>
                        )}
                    </TableBody>
                </TableContent>
            </Table>
        </div>
    );
}
