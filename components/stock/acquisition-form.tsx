"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { Plus, Trash2, Save, FileText, Package } from "lucide-react"

interface AcquisitionItem {
  id: string
  title: string
  isbn: string
  quantity: number
  unitPrice: number
}

const recentAcquisitions = [
  {
    id: "ACQ-2024-001",
    date: "2024-01-25",
    supplier: "Academic Books Ltd",
    invoiceNumber: "INV-45892",
    items: 15,
    totalValue: 1250.0,
    status: "completed",
  },
  {
    id: "ACQ-2024-002",
    date: "2024-01-23",
    supplier: "University Press",
    invoiceNumber: "INV-45893",
    items: 8,
    totalValue: 720.0,
    status: "completed",
  },
  {
    id: "ACQ-2024-003",
    date: "2024-01-20",
    supplier: "Tech Publishers Inc",
    invoiceNumber: "INV-45894",
    items: 25,
    totalValue: 2100.0,
    status: "pending",
  },
]

export function AcquisitionForm() {
  const [formData, setFormData] = useState({
    invoiceNumber: "",
    actNumber: "",
    supplier: "",
    acquisitionType: "",
    fundSource: "",
    notes: "",
  })

  const [items, setItems] = useState<AcquisitionItem[]>([
    { id: "1", title: "", isbn: "", quantity: 1, unitPrice: 0 },
  ])

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleItemChange = (id: string, field: string, value: string | number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    )
  }

  const addItem = () => {
    const newId = (items.length + 1).toString()
    setItems((prev) => [...prev, { id: newId, title: "", isbn: "", quantity: 1, unitPrice: 0 }])
  }

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems((prev) => prev.filter((item) => item.id !== id))
    }
  }

  const totalValue = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Submitting acquisition:", { ...formData, items })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Acquisition Form */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            New Acquisition
          </CardTitle>
          <CardDescription>
            Record new items received into the library collection
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Document Information */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Document Information
              </h4>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="invoiceNumber">Invoice Number *</Label>
                  <Input
                    id="invoiceNumber"
                    value={formData.invoiceNumber}
                    onChange={(e) => handleFormChange("invoiceNumber", e.target.value)}
                    placeholder="INV-XXXXX"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="actNumber">Act Number</Label>
                  <Input
                    id="actNumber"
                    value={formData.actNumber}
                    onChange={(e) => handleFormChange("actNumber", e.target.value)}
                    placeholder="ACT-XXXXX"
                  />
                </div>
                <div>
                  <Label htmlFor="supplier">Supplier *</Label>
                  <Select
                    value={formData.supplier}
                    onValueChange={(value) => handleFormChange("supplier", value)}
                  >
                    <SelectTrigger id="supplier">
                      <SelectValue placeholder="Select supplier" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="academic-books">Academic Books Ltd</SelectItem>
                      <SelectItem value="university-press">University Press</SelectItem>
                      <SelectItem value="tech-publishers">Tech Publishers Inc</SelectItem>
                      <SelectItem value="international-books">International Books Co</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="acquisitionType">Acquisition Type *</Label>
                  <Select
                    value={formData.acquisitionType}
                    onValueChange={(value) => handleFormChange("acquisitionType", value)}
                  >
                    <SelectTrigger id="acquisitionType">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="purchase">Purchase</SelectItem>
                      <SelectItem value="donation">Donation</SelectItem>
                      <SelectItem value="exchange">Exchange</SelectItem>
                      <SelectItem value="grant">Grant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="fundSource">Fund Source</Label>
                  <Select
                    value={formData.fundSource}
                    onValueChange={(value) => handleFormChange("fundSource", value)}
                  >
                    <SelectTrigger id="fundSource">
                      <SelectValue placeholder="Select fund source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Library Fund</SelectItem>
                      <SelectItem value="department">Department Budget</SelectItem>
                      <SelectItem value="endowment">Endowment Fund</SelectItem>
                      <SelectItem value="grant-nsf">NSF Grant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            {/* Items */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Items
                </h4>
                <Button type="button" variant="outline" size="sm" onClick={addItem}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Item
                </Button>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>ISBN</TableHead>
                      <TableHead className="w-[100px]">Qty</TableHead>
                      <TableHead className="w-[120px]">Unit Price</TableHead>
                      <TableHead className="w-[100px]">Subtotal</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <Input
                            value={item.title}
                            onChange={(e) => handleItemChange(item.id, "title", e.target.value)}
                            placeholder="Book title"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            value={item.isbn}
                            onChange={(e) => handleItemChange(item.id, "isbn", e.target.value)}
                            placeholder="978-0-000-00000-0"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                              handleItemChange(item.id, "quantity", parseInt(e.target.value) || 1)
                            }
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.unitPrice}
                            onChange={(e) =>
                              handleItemChange(item.id, "unitPrice", parseFloat(e.target.value) || 0)
                            }
                            placeholder="0.00"
                          />
                        </TableCell>
                        <TableCell className="font-medium">
                          ${(item.quantity * item.unitPrice).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => removeItem(item.id)}
                            disabled={items.length === 1}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="flex justify-end">
                <div className="text-right space-y-1">
                  <p className="text-sm text-muted-foreground">
                    Total Items: <span className="font-medium text-foreground">{totalItems}</span>
                  </p>
                  <p className="text-lg font-semibold">
                    Total Value: ${totalValue.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Notes */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Notes
              </h4>
              <Textarea
                value={formData.notes}
                onChange={(e) => handleFormChange("notes", e.target.value)}
                placeholder="Additional notes or comments..."
                rows={3}
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline">
                Save Draft
              </Button>
              <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                Submit Acquisition
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Recent Acquisitions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Recent Acquisitions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAcquisitions.map((acq) => (
              <div
                key={acq.id}
                className="p-3 rounded-lg border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{acq.id}</span>
                  <Badge
                    variant={acq.status === "completed" ? "default" : "secondary"}
                    className={acq.status === "completed" ? "bg-success text-success-foreground" : ""}
                  >
                    {acq.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{acq.supplier}</p>
                <p className="text-xs text-muted-foreground">Invoice: {acq.invoiceNumber}</p>
                <div className="flex items-center justify-between mt-2 pt-2 border-t">
                  <span className="text-xs text-muted-foreground">{acq.items} items</span>
                  <span className="text-sm font-medium">${acq.totalValue.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
