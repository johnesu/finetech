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
import type { User } from "@/types";

const statusOptions = [
  { label: "Active", value: "active" },
  { label: "Suspended", value: "suspended" },
  { label: "Banned", value: "banned" },
  { label: "Pending Verification", value: "pending_verification" },
];

const kycOptions = [
  { label: "Verified", value: "verified" },
  { label: "Pending", value: "pending" },
  { label: "Rejected", value: "rejected" },
  { label: "In Review", value: "in_review" },
  { label: "Expired", value: "expired" },
];

const statusVariant: Record<string, "success" | "warning" | "destructive" | "info"> = {
  active: "success",
  suspended: "warning",
  banned: "destructive",
  pending_verification: "info",
};

const kycVariant: Record<string, "success" | "warning" | "destructive" | "info" | "neutral"> = {
  verified: "success",
  pending: "warning",
  rejected: "destructive",
  in_review: "info",
  expired: "neutral",
};

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [kycFilter, setKycFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["users", search, status, kycFilter, page],
    queryFn: () => api.getUsers({ search, status, kycFilter, page: String(page) }),
  });

  const filteredData = useMemo(() => {
    if (!data?.data) return [];
    let items = [...data.data];
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.id.toLowerCase().includes(q)
      );
    }
    if (status) items = items.filter((u) => u.status === status);
    if (kycFilter) items = items.filter((u) => u.kycStatus === kycFilter);
    items.sort((a, b) => {
      const aVal = String(a[sortBy as keyof User] ?? "");
      const bVal = String(b[sortBy as keyof User] ?? "");
      const val = aVal < bVal ? -1 : 1;
      return sortOrder === "asc" ? val : -val;
    });
    return items;
  }, [data, search, status, kycFilter, sortBy, sortOrder]);

  const columns: DataTableColumn<User>[] = [
    {
      key: "name",
      header: "User",
      sortable: true,
      render: (u) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center justify-center">
            {u.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <p className="font-medium">{u.name}</p>
            <p className="text-xs text-muted-foreground">{u.email}</p>
          </div>
        </div>
      ),
    },
    { key: "id", header: "ID", sortable: true },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (u) => <Badge variant={statusVariant[u.status]}>{u.status.replace("_", " ")}</Badge>,
    },
    {
      key: "kycStatus",
      header: "KYC",
      sortable: true,
      render: (u) => <Badge variant={kycVariant[u.kycStatus]}>{u.kycStatus.replace("_", " ")}</Badge>,
    },
    {
      key: "role",
      header: "Role",
      sortable: true,
      render: (u) => <span className="capitalize">{u.role}</span>,
    },
    {
      key: "totalVolume",
      header: "Volume",
      sortable: true,
      render: (u) => formatCurrency(u.totalVolume),
    },
    {
      key: "createdAt",
      header: "Joined",
      sortable: true,
      render: (u) => formatDate(u.createdAt),
    },
    {
      key: "actions",
      header: "",
      render: (u) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <Button variant="ghost" size="sm" onClick={() => setSelectedUser(u)}>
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
      <PageHeader title="User Management" subtitle="Manage and monitor platform users">
        <Button variant="outline" size="sm">
          <Icons.Download className="w-4 h-4 mr-2" />
          Export
        </Button>
        <Button size="sm">
          <Icons.UserPlus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by name, email or ID..."
          className="sm:w-80"
        />
        <FilterBar
          statusOptions={statusOptions}
          typeOptions={kycOptions}
          status={status}
          type={kycFilter}
          onStatusChange={setStatus}
          onTypeChange={(v) => setKycFilter(v)}
          onClear={() => { setStatus(""); setKycFilter(""); }}
        />
      </div>

      {selectedIds.size > 0 && (
        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
          <span className="text-sm font-medium">{selectedIds.size} selected</span>
          <Button variant="outline" size="sm">Suspend</Button>
          <Button variant="outline" size="sm">Activate</Button>
          <Button variant="outline" size="sm">Delete</Button>
        </div>
      )}

      <DataTable
        columns={columns}
        data={filteredData}
        keyExtractor={(u) => u.id}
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
        selectedIds={selectedIds}
        onSelect={(id) => {
          const next = new Set(selectedIds);
          next.has(id) ? next.delete(id) : next.add(id);
          setSelectedIds(next);
        }}
        onSelectAll={() => {
          if (selectedIds.size === filteredData.length) setSelectedIds(new Set());
          else setSelectedIds(new Set(filteredData.map((u) => u.id)));
        }}
        showCheckbox
        onRowClick={(u) => setSelectedUser(u)}
      />

      <Modal isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} title="User Details" wide>
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary text-xl font-medium flex items-center justify-center">
                {selectedUser.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{selectedUser.name}</h3>
                <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant={statusVariant[selectedUser.status]}>{selectedUser.status}</Badge>
                  <Badge variant={kycVariant[selectedUser.kycStatus]}>KYC: {selectedUser.kycStatus}</Badge>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "User ID", value: selectedUser.id },
                { label: "Role", value: selectedUser.role },
                { label: "Country", value: selectedUser.country },
                { label: "Phone", value: selectedUser.phone || "N/A" },
                { label: "Transactions", value: selectedUser.totalTransactions.toLocaleString() },
                { label: "Total Volume", value: formatCurrency(selectedUser.totalVolume) },
                { label: "Joined", value: formatDate(selectedUser.createdAt) },
                { label: "Last Login", value: formatDate(selectedUser.lastLogin) },
              ].map((field) => (
                <div key={field.label} className="p-3 rounded-lg bg-muted/30">
                  <p className="text-xs text-muted-foreground">{field.label}</p>
                  <p className="text-sm font-medium mt-0.5">{field.value}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-3 pt-4 border-t">
              <Button variant="success" size="sm">
                <Icons.Check className="w-4 h-4 mr-1" /> Activate
              </Button>
              <Button variant="warning" size="sm">
                <Icons.Pause className="w-4 h-4 mr-1" /> Suspend
              </Button>
              <Button variant="destructive" size="sm">
                <Icons.Ban className="w-4 h-4 mr-1" /> Ban
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
