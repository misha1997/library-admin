"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckOutPanel } from "./checkout-panel"
import { OrderQueue } from "./order-queue"
import { ArrearsManagement } from "./arrears-management"
import { ArrowRightLeft, ListOrdered, AlertCircle } from "lucide-react"

export function CirculationContent() {
  const [activeTab, setActiveTab] = useState("checkout")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Обіг</h1>
        <p className="text-muted-foreground">
          Управління видачею, поверненням, замовленнями та простроченими матеріалами
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="checkout" className="flex items-center gap-2">
            <ArrowRightLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Видача/Повернення</span>
            <span className="sm:hidden">Видача</span>
          </TabsTrigger>
          <TabsTrigger value="orders" className="flex items-center gap-2">
            <ListOrdered className="h-4 w-4" />
            <span className="hidden sm:inline">Черга замовлень</span>
            <span className="sm:hidden">Замовл.</span>
          </TabsTrigger>
          <TabsTrigger value="arrears" className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Заборгованість</span>
            <span className="sm:hidden">Борги</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="checkout" className="space-y-6">
          <CheckOutPanel />
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <OrderQueue />
        </TabsContent>

        <TabsContent value="arrears" className="space-y-6">
          <ArrearsManagement />
        </TabsContent>
      </Tabs>
    </div>
  )
}
