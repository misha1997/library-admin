"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AcquisitionForm } from "./acquisition-form"
import { AuditLog } from "./audit-log"
import { Package, FileText, History } from "lucide-react"

export function StockContent() {
  const [activeTab, setActiveTab] = useState("acquisitions")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Stock Management</h1>
        <p className="text-muted-foreground">
          Manage acquisitions, inventory, and record adjustments
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="acquisitions" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            <span className="hidden sm:inline">Acquisitions</span>
            <span className="sm:hidden">New</span>
          </TabsTrigger>
          <TabsTrigger value="inventory" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Inventory</span>
            <span className="sm:hidden">Stock</span>
          </TabsTrigger>
          <TabsTrigger value="audit" className="flex items-center gap-2">
            <History className="h-4 w-4" />
            <span className="hidden sm:inline">Audit Log</span>
            <span className="sm:hidden">Log</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="acquisitions" className="space-y-6">
          <AcquisitionForm />
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <InventoryOverview />
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          <AuditLog />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function InventoryOverview() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {[
        { label: "Total Items", value: "45,892", change: "+156 this month" },
        { label: "In Circulation", value: "12,847", change: "28% of collection" },
        { label: "Available", value: "31,245", change: "68% of collection" },
        { label: "Under Repair", value: "1,800", change: "4% of collection" },
      ].map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg border bg-card p-6"
        >
          <p className="text-sm text-muted-foreground">{stat.label}</p>
          <p className="text-2xl font-bold mt-1">{stat.value}</p>
          <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
        </div>
      ))}
    </div>
  )
}
