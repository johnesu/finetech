"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { DataTable, DataTableColumn } from "@/components/ui/data-table";
import { SearchInput } from "@/components/ui/search-input";
import { DateRangePicker } from "@/components/ui/date-range-picker";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/page-header";
import { formatDate } from "@/lib/utils";
import type { AuditLog } from "@/types";

export default function AuditPage() {
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["auditLogs", search, dateFrom, dateTo, page],
    queryFn: () => api.getAuditLogs({ search, dateFrom, dateTo, page: String(page) }),
  });

  const filteredData = useMemo(() => {
    if (!data?.data) return [];
    let items = [...data.data];
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (log) =>
          log.adminName.toLowerCase().includes(q) ||
          log.action.toLowerCase().includes(q) ||
          log.resource.toLowerCase().includes(q) ||
          log.resourceId.toLowerCase().includes(q)
      );
    }
    items.sort((a, b) => {
      const aVal = String(a[sortBy as keyof AuditLog] ?? "");
      const bVal = String(b[sortBy as keyof AuditLog] ?? "");
      const val = aVal < bVal ? -1 : 1;
      return sortOrder === "asc" ? val : -val;
    });
    return items;
  }, [data, search, dateFrom, dateTo, sortBy, sortOrder]);

  const columns: DataTableColumn<AuditLog>[] = [
    {
      key: "adminName",
      header: "Admin",
      sortable: true,
      render: (log) => (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center justify-center">
            {log.adminName.split(" ").map((n) => n[0]).join("")}
          </div>
          <span className="font-medium">{log.adminName}</span>
        </div>
      ),
    },
    {
      key: "action",
      header: "Action",
      sortable: true,
      render: (log) => {
        const actionColor =
          log.action.includes("suspend") || log.action.includes("ban")
            ? "destructive"
            : log.action.includes("approve") || log.action.includes("login")
            ? "success"
            : "info";
        return <Badge variant={actionColor}>{log.action.replace(".", " ")}</Badge>;
      },
    },
    {
      key: "resource",
      header: "Resource",
      sortable: true,
    },
    {
      key: "resourceId",
      header: "Resource ID",
      sortable: true,
    },
    {
      key: "details",
      header: "Details",
      className: "max-w-xs",
      render: (log) => <span className="text-muted-foreground truncate block">{log.details}</span>,
    },
    {
      key: "ipAddress",
      header: "IP Address",
      sortable: true,
      render: (log) => <code className="text-xs bg-muted px-1.5 py-0.5 rounded">{log.ipAddress}</code>,
    },
    {
      key: "createdAt",
      header: "Timestamp",
      sortable: true,
      render: (log) => (
        <div>
          <p className="text-sm">{formatDate(log.createdAt)}</p>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Audit Logs" subtitle="Complete audit trail of all admin activities">
        <DateRangePicker
          dateFrom={dateFrom}
          dateTo={dateTo}
          onFromChange={setDateFrom}
          onToChange={setDateTo}
        />
      </PageHeader>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by admin, action, resource..."
        className="sm:w-96"
      />

      <DataTable
        columns={columns}
        data={filteredData}
        keyExtractor={(log) => log.id}
        loading={isLoading}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={(key) => {
          if (key === sortBy) setSortOrder(sortOrder === "asc" ? "desc" : "asc");
          else { setSortBy(key); setSortOrder("asc"); }
        }}
        page={page}
        totalPages={Math.ceil((data?.total || 1) / 10)}
        onPageChange={setPage}
        emptyMessage="No audit logs found"
      />
    </div>
  );
}
