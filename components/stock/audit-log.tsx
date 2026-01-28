"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Search,
  Filter,
  Download,
  Eye,
  History,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
} from "lucide-react"

interface AuditEntry {
  id: string
  timestamp: string
  action: "create" | "update" | "delete" | "correction"
  recordType: string
  recordId: string
  recordTitle: string
  user: string
  description: string
  changes?: {
    field: string
    oldValue: string
    newValue: string
  }[]
}

const mockAuditEntries: AuditEntry[] = [
  {
    id: "1",
    timestamp: "2024-01-25 14:32:15",
    action: "correction",
    recordType: "Item",
    recordId: "LIB-2024-001001",
    recordTitle: "Introduction to Algorithms",
    user: "librarian@alis.edu",
    description: "Status corrected from Available to Repair",
    changes: [
      { field: "Status", oldValue: "Available", newValue: "Repair" },
      { field: "Condition", oldValue: "Good", newValue: "Damaged" },
    ],
  },
  {
    id: "2",
    timestamp: "2024-01-25 11:15:42",
    action: "create",
    recordType: "Acquisition",
    recordId: "ACQ-2024-004",
    recordTitle: "New Acquisition - 12 items",
    user: "librarian@alis.edu",
    description: "New acquisition batch added from Academic Books Ltd",
  },
  {
    id: "3",
    timestamp: "2024-01-25 10:08:33",
    action: "update",
    recordType: "Bibliographic",
    recordId: "BIB-45892",
    recordTitle: "Clean Code",
    user: "librarian@alis.edu",
    description: "Updated publication year and edition",
    changes: [
      { field: "Year", oldValue: "2008", newValue: "2009" },
      { field: "Edition", oldValue: "1st", newValue: "2nd" },
    ],
  },
  {
    id: "4",
    timestamp: "2024-01-24 16:45:21",
    action: "delete",
    recordType: "Item",
    recordId: "LIB-2024-003005",
    recordTitle: "Design Patterns (Copy 5)",
    user: "librarian@alis.edu",
    description: "Item written off - Lost/Unreturned",
  },
  {
    id: "5",
    timestamp: "2024-01-24 14:22:18",
    action: "correction",
    recordType: "Item",
    recordId: "LIB-2024-002002",
    recordTitle: "Clean Code (Copy 2)",
    user: "librarian@alis.edu",
    description: "Location corrected",
    changes: [{ field: "Location", oldValue: "A-12-3", newValue: "B-08-1" }],
  },
  {
    id: "6",
    timestamp: "2024-01-24 09:10:05",
    action: "create",
    recordType: "Bibliographic",
    recordId: "BIB-45900",
    recordTitle: "System Design Interview",
    user: "librarian@alis.edu",
    description: "New bibliographic record created",
  },
]

const getActionIcon = (action: string) => {
  switch (action) {
    case "create":
      return <Plus className="h-4 w-4" />
    case "update":
      return <Pencil className="h-4 w-4" />
    case "delete":
      return <Trash2 className="h-4 w-4" />
    case "correction":
      return <RotateCcw className="h-4 w-4" />
    default:
      return <History className="h-4 w-4" />
  }
}

const getActionBadgeVariant = (action: string) => {
  switch (action) {
    case "create":
      return "default"
    case "update":
      return "secondary"
    case "delete":
      return "destructive"
    case "correction":
      return "outline"
    default:
      return "outline"
  }
}

const getActionClassName = (action: string) => {
  if (action === "create") {
    return "bg-success text-success-foreground"
  }
  if (action === "correction") {
    return "bg-warning text-warning-foreground"
  }
  return ""
}

export function AuditLog() {
  const [searchQuery, setSearchQuery] = useState("")
  const [actionFilter, setActionFilter] = useState<string>("all")
  const [selectedEntry, setSelectedEntry] = useState<AuditEntry | null>(null)

  const filteredEntries = mockAuditEntries.filter((entry) => {
    const matchesSearch =
      entry.recordTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.recordId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesAction = actionFilter === "all" || entry.action === actionFilter
    return matchesSearch && matchesAction
  })

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Audit Log
              </CardTitle>
              <CardDescription>
                Complete history of all record modifications and corrections
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export Log
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col gap-4 mb-6 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by record ID, title, or description..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-[150px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="create">Created</SelectItem>
                <SelectItem value="update">Updated</SelectItem>
                <SelectItem value="delete">Deleted</SelectItem>
                <SelectItem value="correction">Corrected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Audit Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Record</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead className="w-[80px]">Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>
                      <span className="text-sm font-mono">{entry.timestamp}</span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={getActionBadgeVariant(entry.action)}
                        className={`flex items-center gap-1 w-fit ${getActionClassName(entry.action)}`}
                      >
                        {getActionIcon(entry.action)}
                        {entry.action}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{entry.recordTitle}</p>
                        <p className="text-xs text-muted-foreground font-mono">{entry.recordId}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground max-w-[300px] truncate">
                        {entry.description}
                      </p>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{entry.user}</span>
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedEntry(entry)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Audit Entry Details</DialogTitle>
                            <DialogDescription>
                              Complete information about this audit record
                            </DialogDescription>
                          </DialogHeader>
                          {selectedEntry && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <p className="text-muted-foreground">Timestamp</p>
                                  <p className="font-mono">{selectedEntry.timestamp}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Action</p>
                                  <Badge
                                    variant={getActionBadgeVariant(selectedEntry.action)}
                                    className={getActionClassName(selectedEntry.action)}
                                  >
                                    {selectedEntry.action}
                                  </Badge>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Record Type</p>
                                  <p>{selectedEntry.recordType}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Record ID</p>
                                  <p className="font-mono">{selectedEntry.recordId}</p>
                                </div>
                                <div className="col-span-2">
                                  <p className="text-muted-foreground">Record Title</p>
                                  <p>{selectedEntry.recordTitle}</p>
                                </div>
                                <div className="col-span-2">
                                  <p className="text-muted-foreground">User</p>
                                  <p>{selectedEntry.user}</p>
                                </div>
                                <div className="col-span-2">
                                  <p className="text-muted-foreground">Description</p>
                                  <p>{selectedEntry.description}</p>
                                </div>
                              </div>

                              {selectedEntry.changes && selectedEntry.changes.length > 0 && (
                                <div>
                                  <p className="text-sm text-muted-foreground mb-2">Changes</p>
                                  <div className="rounded-md border">
                                    <Table>
                                      <TableHeader>
                                        <TableRow>
                                          <TableHead>Field</TableHead>
                                          <TableHead>Old Value</TableHead>
                                          <TableHead>New Value</TableHead>
                                        </TableRow>
                                      </TableHeader>
                                      <TableBody>
                                        {selectedEntry.changes.map((change, idx) => (
                                          <TableRow key={idx}>
                                            <TableCell className="font-medium">
                                              {change.field}
                                            </TableCell>
                                            <TableCell className="text-destructive">
                                              {change.oldValue}
                                            </TableCell>
                                            <TableCell className="text-success">
                                              {change.newValue}
                                            </TableCell>
                                          </TableRow>
                                        ))}
                                      </TableBody>
                                    </Table>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredEntries.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No audit entries found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
