"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { PageHeader } from "@/components/layout/page-header";
import * as Icons from "lucide-react";
import type { Role } from "@/types";

const resourceLabels: Record<string, string> = {
  users: "Users",
  transactions: "Transactions",
  kyc: "KYC",
  roles: "Roles",
  reports: "Reports",
  settings: "Settings",
};

export default function RolesPage() {
  const { data: roles, isLoading } = useQuery({
    queryKey: ["roles"],
    queryFn: api.getRoles,
  });
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const adminUsers = [
    { name: "Alex Morgan", role: "Super Admin", status: "active", email: "alex@fintech.com" },
    { name: "Sarah Chen", role: "Admin", status: "active", email: "sarah@fintech.com" },
    { name: "Mike Johnson", role: "Moderator", status: "active", email: "mike@fintech.com" },
    { name: "Lisa Park", role: "Support", status: "suspended", email: "lisa@fintech.com" },
    { name: "David Wilson", role: "Finance", status: "active", email: "david@fintech.com" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Roles & Permissions" subtitle="Manage roles, permissions, and admin users">
        <Button size="sm" onClick={() => setCreateModalOpen(true)}>
          <Icons.Plus className="w-4 h-4 mr-2" />
          Create Role
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />
              ))
            : roles?.map((role) => (
                <Card
                  key={role.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSelectedRole(role)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                          <Icons.Shield className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{role.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{role.description}</p>
                          <div className="flex items-center gap-4 mt-3">
                            <span className="text-xs text-muted-foreground">
                              <Icons.Users className="w-3 h-3 inline mr-1" />
                              {role.userCount} admins
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {role.permissions.length} resources
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setEditModalOpen(true); }}>
                        <Icons.Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Admin Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {adminUsers.map((admin) => (
                <div key={admin.email} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center justify-center">
                    {admin.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{admin.name}</p>
                    <p className="text-xs text-muted-foreground">{admin.role}</p>
                  </div>
                  <Badge variant={admin.status === "active" ? "success" : "warning"}>
                    {admin.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Modal isOpen={!!selectedRole} onClose={() => setSelectedRole(null)} title={selectedRole?.name || "Role"} wide>
        {selectedRole && (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold">{selectedRole.name}</h3>
              <p className="text-sm text-muted-foreground">{selectedRole.description}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-3">Permissions</h4>
              <div className="space-y-2">
                {selectedRole.permissions.map((perm) => (
                  <div key={perm.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <span className="text-sm font-medium capitalize">{perm.resource}</span>
                    <div className="flex items-center gap-4">
                      {(["create", "read", "update", "delete"] as const).map((action) => (
                        <label key={action} className="flex items-center gap-1.5 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={perm.actions[action]}
                            readOnly
                            className="rounded border-gray-300 text-primary focus:ring-primary"
                          />
                          {action.charAt(0).toUpperCase() + action.slice(1)}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={editModalOpen} onClose={() => setEditModalOpen(false)} title="Edit Role" wide>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Role Name</label>
            <input className="w-full mt-1 h-9 rounded-md border bg-background px-3 text-sm" defaultValue="" />
          </div>
          <div>
            <label className="text-sm font-medium">Description</label>
            <input className="w-full mt-1 h-9 rounded-md border bg-background px-3 text-sm" defaultValue="" />
          </div>
          <div>
            <h4 className="text-sm font-medium mb-3">Permissions</h4>
            {["users", "transactions", "kyc", "roles", "reports", "settings"].map((resource) => (
              <div key={resource} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 mb-2">
                <span className="text-sm font-medium capitalize">{resource}</span>
                <div className="flex items-center gap-4">
                  {(["create", "read", "update", "delete"] as const).map((action) => (
                    <label key={action} className="flex items-center gap-1.5 text-xs cursor-pointer">
                      <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                      {action.charAt(0).toUpperCase() + action.slice(1)}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => setEditModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setEditModalOpen(false)}>Save Changes</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={createModalOpen} onClose={() => setCreateModalOpen(false)} title="Create Role">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Role Name</label>
            <input className="w-full mt-1 h-9 rounded-md border bg-background px-3 text-sm" placeholder="Enter role name" />
          </div>
          <div>
            <label className="text-sm font-medium">Description</label>
            <input className="w-full mt-1 h-9 rounded-md border bg-background px-3 text-sm" placeholder="Enter description" />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => setCreateModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setCreateModalOpen(false)}>Create Role</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
