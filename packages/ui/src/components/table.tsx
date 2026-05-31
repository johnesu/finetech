import * as React from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { cn } from '../lib/utils';

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T, index: number) => React.ReactNode;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  sortColumn?: string;
  sortDirection?: 'asc' | 'desc';
  onSort?: (column: string) => void;
  selectedRows?: string[];
  onSelectedRowsChange?: (selectedIds: string[]) => void;
  rowIdKey?: keyof T | string;
  loading?: boolean;
  emptyState?: React.ReactNode;
  onRowClick?: (row: T) => void;
  className?: string;
}

function TableComponent<T extends Record<string, unknown>>(
  {
    columns,
    data,
    sortColumn,
    sortDirection,
    onSort,
    selectedRows = [],
    onSelectedRowsChange,
    rowIdKey = 'id',
    loading = false,
    emptyState,
    onRowClick,
    className,
  }: TableProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const isSelectable = !!onSelectedRowsChange;
  const allSelected = data.length > 0 && selectedRows.length === data.length;
  const someSelected = selectedRows.length > 0 && !allSelected;

  const toggleAll = () => {
    if (!onSelectedRowsChange) return;
    if (allSelected) {
      onSelectedRowsChange([]);
    } else {
      onSelectedRowsChange(data.map((row) => String(row[rowIdKey as keyof T] ?? '')));
    }
  };

  const toggleRow = (id: string) => {
    if (!onSelectedRowsChange) return;
    const newSelected = selectedRows.includes(id)
      ? selectedRows.filter((sid) => sid !== id)
      : [...selectedRows, id];
    onSelectedRowsChange(newSelected);
  };

  const SortIcon = ({ column }: { column: string }) => {
    if (sortColumn !== column) return <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />;
    return sortDirection === 'asc' ? (
      <ChevronUp className="h-4 w-4" />
    ) : (
      <ChevronDown className="h-4 w-4" />
    );
  };

  return (
    <div ref={ref} className={cn('w-full overflow-auto', className)}>
      <table className="w-full caption-bottom text-sm">
        <thead>
          <tr className="border-b transition-colors hover:bg-muted/50">
            {isSelectable && (
              <th className="h-12 px-4 align-middle font-medium text-muted-foreground w-12">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={toggleAll}
                  className="h-4 w-4 rounded border-gray-300"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'h-12 px-4 align-middle font-medium text-muted-foreground',
                  col.sortable && 'cursor-pointer select-none hover:text-foreground',
                  col.align === 'center' && 'text-center',
                  col.align === 'right' && 'text-right',
                  col.className,
                )}
                style={col.width ? { width: col.width, minWidth: col.width } : undefined}
                onClick={() => col.sortable && onSort?.(col.key)}
              >
                <div className="inline-flex items-center gap-1">
                  {col.header}
                  {col.sortable && <SortIcon column={col.key} />}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b transition-colors">
                {isSelectable && <td className="p-4"><div className="h-4 w-4 animate-pulse rounded bg-muted" /></td>}
                {columns.map((col) => (
                  <td key={col.key} className="p-4">
                    <div className="h-4 w-full animate-pulse rounded bg-muted" />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (isSelectable ? 1 : 0)} className="p-8 text-center">
                {emptyState ?? (
                  <div className="text-muted-foreground">
                    <p className="text-lg font-medium">No data</p>
                    <p className="text-sm">No records found.</p>
                  </div>
                )}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => {
              const rowId = String(row[rowIdKey as keyof T] ?? rowIndex);
              return (
                <tr
                  key={rowId}
                  className={cn(
                    'border-b transition-colors',
                    onRowClick && 'cursor-pointer hover:bg-muted/50',
                    selectedRows.includes(rowId) && 'bg-muted/50',
                  )}
                  onClick={() => onRowClick?.(row)}
                >
                  {isSelectable && (
                    <td className="p-4" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(rowId)}
                        onChange={() => toggleRow(rowId)}
                        className="h-4 w-4 rounded border-gray-300"
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        'p-4 align-middle',
                        col.align === 'center' && 'text-center',
                        col.align === 'right' && 'text-right',
                        col.className,
                      )}
                    >
                      {col.cell(row, rowIndex)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

const Table = React.forwardRef(TableComponent) as <T extends Record<string, unknown>>(
  props: TableProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => ReturnType<typeof TableComponent>;

Table.displayName = 'Table';

export { Table };
