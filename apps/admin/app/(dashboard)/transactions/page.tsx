"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { DataTable, DataTableColumn } from "@/components/ui/data-table";
import { SearchInput } from "@/components/ui/search-input";
import { FilterBar } from "@/components/ui/filter-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { PageHeader } from "@/components/layout/page-header";
import { formatDate, formatCurrency } from "@/lib/utils";
import * as Icons from "lucide-react";
import type { Transaction } from "@/types";

const statusOptions = [
  { label: "Completed", value: "completed" },
  { label: "Pending", value: "pending" },
  { label: "Failed", value: "failed" },
  { label: "Refunded", value: "refunded" },
  { label: "Flagged", value: "flagged" },
  { label: "Cancelled", value: "cancelled" },
];

const typeOptions = [
  { label: "Deposit", value: "deposit" },
  { label: "Withdrawal", value: "withdrawal" },
  { label: "Transfer", value: "transfer" },
  { label: "Payment", value: "payment" },
  { label: "Refund", value: "refund" },
  { label: "Fee", value: "fee" },
];

const statusVariant: Record<string, "success" | "warning" | "destructive" | "info" | "neutral"> = {
  completed: "success",
  pending: "info",
  failed: "destructive",
  refunded: "warning",
  flagged: "warning",
  cancelled: "neutral",
};

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["transactions", search, status, type, page],
    queryFn: () => api.getTransactions({ search, status, type, page: String(page) }),
  });

  const filteredData = useMemo(() => {
    if (!data?.data) return [];
    let items = [...data.data];
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (t) =>
          t.reference.toLowerCase().includes(q) ||
          t.userName.toLowerCase().includes(q) ||
          t.id.toLowerCase().includes(q)
      );
    }
    if (status) items = items.filter((t) => t.status === status);
    if (type) items = items.filter((t) => t.type === type);
    items.sort((a, b) => {
      const aVal = String(a[sortBy as keyof Transaction] ?? "");
      const bVal = String(b[sortBy as keyof Transaction] ?? "");
      const val = aVal < bVal ? -1 : 1;
      return sortOrder === "asc" ? val : -val;
    });
    return items;
  }, [data, search, status, type, sortBy, sortOrder]);

  const columns: DataTableColumn<Transaction>[] = [
    { key: "reference", header: "Reference", sortable: true },
    {
      key: "userName",
      header: "User",
      sortable: true,
      render: (t) => (
        <div>
          <p className="font-medium">{t.userName}</p>
          <p className="text-xs text-muted-foreground">{t.userId}</p>
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      sortable: true,
      render: (t) => (
        <span className="inline-flex items-center gap-1 capitalize">
          {t.type === "deposit" && <Icons.ArrowDownRight className="w-3.5 h-3.5 text-emerald-500" />}
          {t.type === "withdrawal" && <Icons.ArrowUpRight className="w-3.5 h-3.5 text-red-500" />}
          {t.type === "transfer" && <Icons.ArrowLeftRight className="w-3.5 h-3.5 text-blue-500" />}
          {t.type}
        </span>
      ),
    },
    {
      key: "amount",
      header: "Amount",
      sortable: true,
      render: (t) => (
        <div>
          <p className="font-medium">{formatCurrency(t.amount)}</p>
          <p className="text-xs text-muted-foreground">Fee: {formatCurrency(t.fee)}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (t) => (
        <div className="flex items-center gap-2">
          <Badge variant={statusVariant[t.status]}>{t.status}</Badge>
          {t.isFlagged && (
            <Icons.Flag className="w-4 h-4 text-orange-500" />
          )}
        </div>
      ),
    },
    {
      key: "paymentMethod",
      header: "Method",
      render: (t) => <span className="uppercase text-xs">{t.paymentMethod}</span>,
    },
    {
      key: "createdAt",
      header: "Date",
      sortable: true,
      render: (t) => formatDate(t.createdAt),
    },
    {
      key: "actions",
      header: "",
      render: (t) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <Button variant="ghost" size="sm" onClick={() => setSelectedTxn(t)}>
            <Icons.Eye className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Icons.MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Transaction Monitoring" subtitle="Track and manage all platform transactions">
        <Button variant="outline" size="sm">
          <Icons.Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by reference, user or ID..."
          className="sm:w-80"
        />
        <FilterBar
          statusOptions={statusOptions}
          typeOptions={typeOptions}
          status={status}
          type={type}
          onStatusChange={setStatus}
          onTypeChange={setType}
          onClear={() => { setStatus(""); setType(""); }}
        />
      </div>

      <DataTable
        columns={columns}
        data={filteredData}
        keyExtractor={(t) => t.id}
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
        onRowClick={(t) => setSelectedTxn(t)}
      />

      <Modal isOpen={!!selectedTxn} onClose={() => setSelectedTxn(null)} title="Transaction Details" wide>
        {selectedTxn && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">{selectedTxn.reference}</h3>
                <p className="text-sm text-muted-foreground">{selectedTxn.id}</p>
              </div>
              <div className="flex items-center gap-2">
                {selectedTxn.isFlagged && (
                  <Badge variant="warning">
                    <Icons.Flag className="w-3 h-3 mr-1" /> Flagged
                  </Badge>
                )}
                <Badge variant={statusVariant[selectedTxn.status]}>{selectedTxn.status}</Badge>
              </div>
            </div>

            {selectedTxn.isFlagged && selectedTxn.flagReason && (
              <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 text-sm">
                <p className="font-medium text-orange-800 dark:text-orange-400">Flag Reason</p>
                <p className="text-orange-700 dark:text-orange-300 mt-1">{selectedTxn.flagReason}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "User", value: selectedTxn.userName },
                { label: "User ID", value: selectedTxn.userId },
                { label: "Amount", value: formatCurrency(selectedTxn.amount) },
                { label: "Fee", value: formatCurrency(selectedTxn.fee) },
                { label: "Type", value: selectedTxn.type },
                { label: "Payment Method", value: selectedTxn.paymentMethod.toUpperCase() },
                { label: "Created", value: formatDate(selectedTxn.createdAt) },
                { label: "Updated", value: formatDate(selectedTxn.updatedAt) },
              ].map((field) => (
                <div key={field.label} className="p-3 rounded-lg bg-muted/30">
                  <p className="text-xs text-muted-foreground">{field.label}</p>
                  <p className="text-sm font-medium mt-0.5">{field.value}</p>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground">Description</p>
              <p className="text-sm mt-0.5">{selectedTxn.description}</p>
            </div>

            <div className="flex gap-3 pt-4 border-t">
              <Button variant="default" size="sm">
                <Icons.Check className="w-4 h-4 mr-1" /> Approve
              </Button>
              <Button variant="warning" size="sm">
                <Icons.RotateCcw className="w-4 h-4 mr-1" /> Refund
              </Button>
              <Button variant="outline" size="sm">
                <Icons.FileText className="w-4 h-4 mr-1" /> Download Receipt
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
