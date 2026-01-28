"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Search,
  Mail,
  AlertTriangle,
  Filter,
  Download,
  User,
  BookOpen,
  Calendar,
} from "lucide-react"

interface OverdueItem {
  id: string
  patronName: string
  patronCard: string
  patronEmail: string
  bookTitle: string
  barcode: string
  dueDate: string
  daysOverdue: number
  fineAmount: number
  notificationsSent: number
  lastNotification?: string
}

const mockOverdueItems: OverdueItem[] = [
  {
    id: "1",
    patronName: "Michael Johnson",
    patronCard: "LIB-2024-1001",
    patronEmail: "m.johnson@university.edu",
    bookTitle: "Design Patterns",
    barcode: "LIB-2024-003001",
    dueDate: "2024-01-10",
    daysOverdue: 15,
    fineAmount: 7.5,
    notificationsSent: 2,
    lastNotification: "2024-01-20",
  },
  {
    id: "2",
    patronName: "Anna Smith",
    patronCard: "LIB-2024-1007",
    patronEmail: "a.smith@university.edu",
    bookTitle: "Clean Code",
    barcode: "LIB-2024-002003",
    dueDate: "2024-01-15",
    daysOverdue: 10,
    fineAmount: 5.0,
    notificationsSent: 1,
    lastNotification: "2024-01-22",
  },
  {
    id: "3",
    patronName: "David Wilson",
    patronCard: "LIB-2024-1008",
    patronEmail: "d.wilson@university.edu",
    bookTitle: "Introduction to Algorithms",
    barcode: "LIB-2024-001002",
    dueDate: "2024-01-18",
    daysOverdue: 7,
    fineAmount: 3.5,
    notificationsSent: 1,
    lastNotification: "2024-01-23",
  },
  {
    id: "4",
    patronName: "Jennifer Lee",
    patronCard: "LIB-2024-1009",
    patronEmail: "j.lee@university.edu",
    bookTitle: "The Pragmatic Programmer",
    barcode: "LIB-2024-004002",
    dueDate: "2024-01-05",
    daysOverdue: 20,
    fineAmount: 10.0,
    notificationsSent: 3,
    lastNotification: "2024-01-18",
  },
  {
    id: "5",
    patronName: "Thomas Garcia",
    patronCard: "LIB-2024-1010",
    patronEmail: "t.garcia@university.edu",
    bookTitle: "Artificial Intelligence",
    barcode: "LIB-2024-006001",
    dueDate: "2024-01-22",
    daysOverdue: 3,
    fineAmount: 1.5,
    notificationsSent: 0,
  },
]

export function ArrearsManagement() {
  const [items, setItems] = useState(mockOverdueItems)
  const [searchQuery, setSearchQuery] = useState("")
  const [daysFilter, setDaysFilter] = useState<string>("all")
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [showNotifyDialog, setShowNotifyDialog] = useState(false)

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.patronName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.patronCard.includes(searchQuery)

    let matchesDays = true
    if (daysFilter === "1-7") matchesDays = item.daysOverdue >= 1 && item.daysOverdue <= 7
    else if (daysFilter === "8-14") matchesDays = item.daysOverdue >= 8 && item.daysOverdue <= 14
    else if (daysFilter === "15+") matchesDays = item.daysOverdue >= 15

    return matchesSearch && matchesDays
  })

  const toggleSelectItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    )
  }

  const toggleSelectAll = () => {
    if (selectedItems.length === filteredItems.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(filteredItems.map((item) => item.id))
    }
  }

  const handleSendNotifications = () => {
    // Send notifications to selected patrons
    setItems((prev) =>
      prev.map((item) =>
        selectedItems.includes(item.id)
          ? {
              ...item,
              notificationsSent: item.notificationsSent + 1,
              lastNotification: new Date().toISOString().split("T")[0],
            }
          : item
      )
    )
    setSelectedItems([])
    setShowNotifyDialog(false)
  }

  const totalFines = items.reduce((sum, item) => sum + item.fineAmount, 0)
  const criticalCount = items.filter((item) => item.daysOverdue >= 14).length

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Overdue Items</p>
                <p className="text-2xl font-bold text-destructive">{items.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critical (14+ days)</p>
                <p className="text-2xl font-bold text-warning">{criticalCount}</p>
              </div>
              <Calendar className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Outstanding Fines</p>
                <p className="text-2xl font-bold">${totalFines.toFixed(2)}</p>
              </div>
              <span className="text-2xl">$</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Overdue Items & Arrears</CardTitle>
              <CardDescription>
                Manage overdue items and send notifications to patrons
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button
                size="sm"
                disabled={selectedItems.length === 0}
                onClick={() => setShowNotifyDialog(true)}
              >
                <Mail className="mr-2 h-4 w-4" />
                Send Notifications ({selectedItems.length})
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col gap-4 mb-6 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by patron or book..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={daysFilter} onValueChange={setDaysFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Days Overdue" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Overdue</SelectItem>
                <SelectItem value="1-7">1-7 days</SelectItem>
                <SelectItem value="8-14">8-14 days</SelectItem>
                <SelectItem value="15+">15+ days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">
                    <Checkbox
                      checked={
                        selectedItems.length === filteredItems.length && filteredItems.length > 0
                      }
                      onCheckedChange={toggleSelectAll}
                    />
                  </TableHead>
                  <TableHead>Patron</TableHead>
                  <TableHead>Book</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Days Overdue</TableHead>
                  <TableHead>Fine</TableHead>
                  <TableHead>Notifications</TableHead>
                  <TableHead className="w-[100px]">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedItems.includes(item.id)}
                        onCheckedChange={() => toggleSelectItem(item.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{item.patronName}</p>
                          <p className="text-xs text-muted-foreground">{item.patronEmail}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{item.bookTitle}</p>
                          <p className="text-xs text-muted-foreground font-mono">{item.barcode}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-destructive">{item.dueDate}</span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          item.daysOverdue >= 14
                            ? "destructive"
                            : item.daysOverdue >= 7
                              ? "secondary"
                              : "outline"
                        }
                        className={
                          item.daysOverdue >= 14
                            ? ""
                            : item.daysOverdue >= 7
                              ? "bg-warning text-warning-foreground"
                              : ""
                        }
                      >
                        {item.daysOverdue} days
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">${item.fineAmount.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <span className="text-sm">{item.notificationsSent} sent</span>
                        {item.lastNotification && (
                          <p className="text-xs text-muted-foreground">
                            Last: {item.lastNotification}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedItems([item.id])
                          setShowNotifyDialog(true)
                        }}
                      >
                        <Mail className="mr-1 h-3 w-3" />
                        Notify
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredItems.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No overdue items found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Notification Confirmation Dialog */}
      <AlertDialog open={showNotifyDialog} onOpenChange={setShowNotifyDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Send Overdue Notifications</AlertDialogTitle>
            <AlertDialogDescription>
              You are about to send overdue notifications to {selectedItems.length} patron(s). They
              will receive an email reminder about their overdue items and any applicable fines.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleSendNotifications}>
              <Mail className="mr-2 h-4 w-4" />
              Send Notifications
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
