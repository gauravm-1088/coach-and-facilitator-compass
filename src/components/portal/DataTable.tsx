import { useMemo, useState, type ReactNode } from "react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react";

export type Column<T> = {
  key: keyof T | string;
  header: string;
  cell?: (row: T) => ReactNode;
  className?: string;
};

export function DataTable<T extends Record<string, any>>({
  rows,
  columns,
  searchableKeys,
  pageSize = 8,
  rightSlot,
  sortable = false,
  rowClassName,
}: {
  rows: T[];
  columns: Column<T>[];
  searchableKeys?: (keyof T)[];
  pageSize?: number;
  rightSlot?: ReactNode;
  sortable?: boolean;
  rowClassName?: (row: T) => string | undefined;
}) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<{ key: string; descending: boolean } | null>(null);

  const filtered = useMemo(() => {
    if (!q) return rows;
    const needle = q.toLowerCase();
    const keys = searchableKeys ?? (Object.keys(rows[0] ?? {}) as (keyof T)[]);
    return rows.filter((r) => keys.some((k) => String(r[k] ?? "").toLowerCase().includes(needle)));
  }, [rows, q, searchableKeys]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const sorted = sortable && sort ? [...filtered].sort((a, b) => {
    const left = a[sort.key];
    const right = b[sort.key];
    const comparison = typeof left === "number" && typeof right === "number" ? left - right : String(left ?? "").localeCompare(String(right ?? ""));
    return sort.descending ? -comparison : comparison;
  }) : filtered;
  const current = sorted.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between p-3 border-b border-border">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Filter…"
            aria-label="Search records"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            className="pl-9 h-9"
          />
        </div>
        {rightSlot}
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              {columns.map((c) => (
                <TableHead key={String(c.key)} className={c.className} aria-sort={sortable && sort?.key === c.key ? (sort.descending ? "descending" : "ascending") : undefined}>
                  {sortable && c.key !== "action" ? <Button variant="ghost" size="sm" className="-ml-3 whitespace-nowrap" onClick={() => { setSort({ key: String(c.key), descending: sort?.key === c.key ? !sort.descending : false }); setPage(1); }}>{c.header}<ArrowUpDown className="h-3 w-3" /></Button> : c.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {current.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center text-muted-foreground py-10">
                  No records found.
                </TableCell>
              </TableRow>
            ) : (
              current.map((row, i) => (
                <TableRow key={i} className={rowClassName?.(row)}>
                  {columns.map((c) => (
                    <TableCell key={String(c.key)} className={c.className}>
                      {c.cell ? c.cell(row) : String(row[c.key as keyof T] ?? "")}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between p-3 border-t border-border text-xs text-muted-foreground">
        <span>
          Showing {current.length === 0 ? 0 : (page - 1) * pageSize + 1}-
          {(page - 1) * pageSize + current.length} of {filtered.length}
        </span>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Previous page" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span>
            Page {page} / {totalPages}
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next page"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
