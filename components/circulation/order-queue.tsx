"use client"

import { useState, useEffect } from "react"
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
  Clock,
  Search,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCw,
  User,
  BookOpen,
} from "lucide-react"

interface Order {
  id: string
  patronName: string
  patronCard: string
  bookTitle: string
  isbn: string
  requestDate: string
  waitTime: number // minutes
  priority: "high" | "normal" | "low"
  status: "pending" | "ready" | "notified"
}

const mockOrders: Order[] = [
  {
    id: "1",
    patronName: "Sarah Williams",
    patronCard: "LIB-2024-1002",
    bookTitle: "System Design Interview",
    isbn: "978-0-9981-3220-4",
    requestDate: "2024-01-25 09:30",
    waitTime: 45,
    priority: "high",
    status: "pending",
  },
  {
    id: "2",
    patronName: "James Brown",
    patronCard: "LIB-2024-1003",
    bookTitle: "Clean Architecture",
    isbn: "978-0-1340-3450-5",
    requestDate: "2024-01-25 10:15",
    waitTime: 30,
    priority: "normal",
    status: "ready",
  },
  {
    id: "3",
    patronName: "Emily Chen",
    patronCard: "LIB-2024-1004",
    bookTitle: "Domain-Driven Design",
    isbn: "978-0-3211-2521-7",
    requestDate: "2024-01-25 10:45",
    waitTime: 15,
    priority: "normal",
    status: "pending",
  },
  {
    id: "4",
    patronName: "Robert Taylor",
    patronCard: "LIB-2024-1005",
    bookTitle: "Introduction to Algorithms",
    isbn: "978-0-2620-3384-8",
    requestDate: "2024-01-25 08:00",
    waitTime: 120,
    priority: "high",
    status: "notified",
  },
  {
    id: "5",
    patronName: "Lisa Anderson",
    patronCard: "LIB-2024-1006",
    bookTitle: "Refactoring",
    isbn: "978-0-1346-5712-2",
    requestDate: "2024-01-25 11:30",
    waitTime: 5,
    priority: "low",
    status: "pending",
  },
]

function formatWaitTime(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
}

export function OrderQueue() {
  const [orders, setOrders] = useState(mockOrders)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [, setCurrentTime] = useState(new Date())

  // Update time every minute to refresh wait times
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.patronName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.patronCard.includes(searchQuery)
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleMarkReady = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status: "ready" as const } : order))
    )
  }

  const handleNotify = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: "notified" as const } : order
      )
    )
  }

  const handleCancel = (orderId: string) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId))
  }

  const pendingCount = orders.filter((o) => o.status === "pending").length
  const readyCount = orders.filter((o) => o.status === "ready").length
  const highPriorityCount = orders.filter((o) => o.priority === "high" && o.status === "pending").length

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Orders</p>
                <p className="text-2xl font-bold">{pendingCount}</p>
              </div>
              <Clock className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ready for Pickup</p>
                <p className="text-2xl font-bold text-success">{readyCount}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Priority</p>
                <p className="text-2xl font-bold text-warning">{highPriorityCount}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Digital Order Queue</CardTitle>
              <CardDescription>Real-time list of book reservations and requests</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col gap-4 mb-6 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by patron or book title..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="ready">Ready</SelectItem>
                <SelectItem value="notified">Notified</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Orders Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patron</TableHead>
                  <TableHead>Book</TableHead>
                  <TableHead>Wait Time</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[180px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{order.patronName}</p>
                          <p className="text-xs text-muted-foreground font-mono">
                            {order.patronCard}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{order.bookTitle}</p>
                          <p className="text-xs text-muted-foreground">{order.isbn}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock
                          className={`h-4 w-4 ${
                            order.waitTime > 60 ? "text-warning" : "text-muted-foreground"
                          }`}
                        />
                        <span
                          className={`font-mono ${order.waitTime > 60 ? "text-warning font-medium" : ""}`}
                        >
                          {formatWaitTime(order.waitTime)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          order.priority === "high"
                            ? "destructive"
                            : order.priority === "low"
                              ? "outline"
                              : "secondary"
                        }
                        className={order.priority === "high" ? "bg-warning text-warning-foreground" : ""}
                      >
                        {order.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          order.status === "ready"
                            ? "default"
                            : order.status === "notified"
                              ? "secondary"
                              : "outline"
                        }
                        className={
                          order.status === "ready" ? "bg-success text-success-foreground" : ""
                        }
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {order.status === "pending" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleMarkReady(order.id)}
                          >
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Ready
                          </Button>
                        )}
                        {order.status === "ready" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleNotify(order.id)}
                          >
                            Notify
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleCancel(order.id)}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredOrders.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No orders found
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
