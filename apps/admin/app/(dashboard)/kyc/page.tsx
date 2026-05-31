"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { PageHeader } from "@/components/layout/page-header";
import { formatDate } from "@/lib/utils";
import * as Icons from "lucide-react";
import type { KYCApplication } from "@/types";

const statusVariant: Record<string, "success" | "warning" | "destructive" | "info" | "neutral"> = {
  verified: "success",
  pending: "warning",
  rejected: "destructive",
  in_review: "info",
  expired: "neutral",
};

export default function KYCPage() {
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedKYC, setSelectedKYC] = useState<KYCApplication | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["kyc", statusFilter],
    queryFn: () => api.getKYCApplications({ status: statusFilter }),
  });

  const filtered = useMemo(() => {
    if (!data?.data) return [];
    if (!statusFilter) return data.data;
    return data.data.filter((k) => k.status === statusFilter);
  }, [data, statusFilter]);

  const tabs = [
    { label: "All", value: "", count: data?.total || 0 },
    { label: "Pending", value: "pending", count: data?.data.filter((k) => k.status === "pending").length || 0 },
    { label: "In Review", value: "in_review", count: data?.data.filter((k) => k.status === "in_review").length || 0 },
    { label: "Verified", value: "verified", count: data?.data.filter((k) => k.status === "verified").length || 0 },
    { label: "Rejected", value: "rejected", count: data?.data.filter((k) => k.status === "rejected").length || 0 },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="KYC Verification Center" subtitle="Review and manage identity verification requests">
        <Button variant="outline" size="sm">
          <Icons.Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </PageHeader>

      <div className="flex gap-1 p-1 rounded-lg bg-muted w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setStatusFilter(tab.value)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              statusFilter === tab.value
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            <span className="ml-2 text-xs text-muted-foreground">({tab.count})</span>
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-24 bg-muted rounded-lg animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((kyc) => (
            <div
              key={kyc.id}
              className="rounded-xl border bg-card p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedKYC(kyc)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center justify-center shrink-0">
                    {kyc.userName.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="font-medium">{kyc.userName}</h4>
                    <p className="text-sm text-muted-foreground">{kyc.userEmail}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <Badge variant={statusVariant[kyc.status]}>{kyc.status.replace("_", " ")}</Badge>
                      <span className="text-xs text-muted-foreground capitalize">{kyc.type}</span>
                      <span className="text-xs text-muted-foreground capitalize">{kyc.documentType.replace("_", " ")}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right text-xs text-muted-foreground">
                  <p>{formatDate(kyc.submittedAt)}</p>
                  <p className="mt-1">{kyc.id}</p>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Icons.ShieldCheck className="w-12 h-12 mb-4" />
              <p className="text-sm">No KYC applications found</p>
            </div>
          )}
        </div>
      )}

      <Modal isOpen={!!selectedKYC} onClose={() => setSelectedKYC(null)} title="KYC Application Review" wide>
        {selectedKYC && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary text-xl font-medium flex items-center justify-center">
                {selectedKYC.userName.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{selectedKYC.userName}</h3>
                <p className="text-sm text-muted-foreground">{selectedKYC.userEmail}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant={statusVariant[selectedKYC.status]}>{selectedKYC.status}</Badge>
                  <Badge variant="info">{selectedKYC.type}</Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Application ID", value: selectedKYC.id },
                { label: "User ID", value: selectedKYC.userId },
                { label: "Document Type", value: selectedKYC.documentType.replace("_", " ").replace(/_/g, " ") },
                { label: "Submitted", value: formatDate(selectedKYC.submittedAt) },
              ].map((field) => (
                <div key={field.label} className="p-3 rounded-lg bg-muted/30">
                  <p className="text-xs text-muted-foreground">{field.label}</p>
                  <p className="text-sm font-medium mt-0.5 capitalize">{field.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border-2 border-dashed p-8 flex flex-col items-center justify-center text-center">
              <Icons.FileText className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-sm font-medium">Document Preview</p>
              <p className="text-xs text-muted-foreground mt-1">{selectedKYC.documentType.replace("_", " ")} document</p>
              <Button variant="outline" size="sm" className="mt-4">
                <Icons.Eye className="w-4 h-4 mr-2" />
                View Full Document
              </Button>
            </div>

            {selectedKYC.notes && (
              <div className="p-3 rounded-lg bg-muted/30">
                <p className="text-xs text-muted-foreground">Notes</p>
                <p className="text-sm mt-0.5">{selectedKYC.notes}</p>
              </div>
            )}

            <div className="flex gap-3 pt-4 border-t">
              <Button variant="success" size="lg" className="flex-1">
                <Icons.Check className="w-4 h-4 mr-2" /> Approve
              </Button>
              <Button variant="destructive" size="lg" className="flex-1">
                <Icons.X className="w-4 h-4 mr-2" /> Reject
              </Button>
              <Button variant="outline" size="lg">
                <Icons.MessageSquare className="w-4 h-4 mr-2" />
                Request Info
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
