"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Search, Filter, Eye, User, Mail, Phone, Calendar, BookOpen, Lock } from "lucide-react"

interface Patron {
  id: string
  name: string
  cardNumber: string
  email: string
  phone: string
  status: "active" | "suspended" | "expired"
  memberSince: string
  expiryDate: string
  patronType: string
  department: string
  borrowedCount: number
  totalBorrowed: number
  hasDebts: boolean
  debtAmount: number
}

const mockPatrons: Patron[] = [
  {
    id: "1",
    name: "Michael Johnson",
    cardNumber: "LIB-2024-1001",
    email: "m.johnson@university.edu",
    phone: "+1 (555) 123-4567",
    status: "active",
    memberSince: "2022-09-01",
    expiryDate: "2025-08-31",
    patronType: "Graduate Student",
    department: "Computer Science",
    borrowedCount: 3,
    totalBorrowed: 47,
    hasDebts: false,
    debtAmount: 0,
  },
  {
    id: "2",
    name: "Sarah Williams",
    cardNumber: "LIB-2024-1002",
    email: "s.williams@university.edu",
    phone: "+1 (555) 234-5678",
    status: "active",
    memberSince: "2021-01-15",
    expiryDate: "2025-12-31",
    patronType: "Faculty",
    department: "Mathematics",
    borrowedCount: 5,
    totalBorrowed: 128,
    hasDebts: false,
    debtAmount: 0,
  },
  {
    id: "3",
    name: "James Brown",
    cardNumber: "LIB-2024-1003",
    email: "j.brown@university.edu",
    phone: "+1 (555) 345-6789",
    status: "suspended",
    memberSince: "2023-02-20",
    expiryDate: "2025-02-19",
    patronType: "Undergraduate",
    department: "Engineering",
    borrowedCount: 0,
    totalBorrowed: 23,
    hasDebts: true,
    debtAmount: 25.5,
  },
  {
    id: "4",
    name: "Emily Chen",
    cardNumber: "LIB-2024-1004",
    email: "e.chen@university.edu",
    phone: "+1 (555) 456-7890",
    status: "active",
    memberSince: "2020-08-01",
    expiryDate: "2025-07-31",
    patronType: "PhD Candidate",
    department: "Physics",
    borrowedCount: 8,
    totalBorrowed: 215,
    hasDebts: false,
    debtAmount: 0,
  },
  {
    id: "5",
    name: "Robert Taylor",
    cardNumber: "LIB-2024-1005",
    email: "r.taylor@university.edu",
    phone: "+1 (555) 567-8901",
    status: "expired",
    memberSince: "2019-09-01",
    expiryDate: "2024-01-15",
    patronType: "Alumni",
    department: "History",
    borrowedCount: 0,
    totalBorrowed: 89,
    hasDebts: false,
    debtAmount: 0,
  },
]

export function PatronsContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedPatron, setSelectedPatron] = useState<Patron | null>(null)

  const filteredPatrons = mockPatrons.filter((patron) => {
    const matchesSearch =
      patron.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patron.cardNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patron.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || patron.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Patrons</h1>
          <p className="text-muted-foreground">
            View patron database (read-only access)
          </p>
        </div>
        <Badge variant="secondary" className="flex items-center gap-1">
          <Lock className="h-3 w-3" />
          Read-Only Mode
        </Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Patron Database</CardTitle>
          <CardDescription>
            {filteredPatrons.length} patrons found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col gap-4 mb-6 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name, card number, or email..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Patrons Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patron</TableHead>
                  <TableHead>Card Number</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Borrowed</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[80px]">View</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatrons.map((patron) => (
                  <TableRow key={patron.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                            {patron.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{patron.name}</p>
                          <p className="text-xs text-muted-foreground">{patron.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{patron.cardNumber}</TableCell>
                    <TableCell>{patron.patronType}</TableCell>
                    <TableCell>{patron.department}</TableCell>
                    <TableCell>
                      <span className="font-medium">{patron.borrowedCount}</span>
                      <span className="text-muted-foreground"> items</span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          patron.status === "active"
                            ? "default"
                            : patron.status === "suspended"
                              ? "destructive"
                              : "secondary"
                        }
                        className={
                          patron.status === "active" ? "bg-success text-success-foreground" : ""
                        }
                      >
                        {patron.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedPatron(patron)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg">
                          <DialogHeader>
                            <DialogTitle>Patron Details</DialogTitle>
                            <DialogDescription className="flex items-center gap-2">
                              <Lock className="h-3 w-3" />
                              Read-only view - Contact admin for modifications
                            </DialogDescription>
                          </DialogHeader>
                          {selectedPatron && (
                            <div className="space-y-6">
                              {/* Patron Header */}
                              <div className="flex items-center gap-4">
                                <Avatar className="h-16 w-16">
                                  <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                                    {selectedPatron.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <h3 className="text-lg font-semibold">{selectedPatron.name}</h3>
                                  <p className="text-sm text-muted-foreground font-mono">
                                    {selectedPatron.cardNumber}
                                  </p>
                                  <Badge
                                    variant={
                                      selectedPatron.status === "active"
                                        ? "default"
                                        : selectedPatron.status === "suspended"
                                          ? "destructive"
                                          : "secondary"
                                    }
                                    className={`mt-1 ${
                                      selectedPatron.status === "active"
                                        ? "bg-success text-success-foreground"
                                        : ""
                                    }`}
                                  >
                                    {selectedPatron.status}
                                  </Badge>
                                </div>
                              </div>

                              <Separator />

                              {/* Contact Info - Read Only */}
                              <div className="space-y-4">
                                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                  Contact Information
                                </h4>
                                <div className="grid gap-4">
                                  <div>
                                    <Label className="flex items-center gap-2 text-muted-foreground">
                                      <Mail className="h-4 w-4" />
                                      Email
                                    </Label>
                                    <Input
                                      value={selectedPatron.email}
                                      disabled
                                      className="mt-1 bg-muted"
                                    />
                                  </div>
                                  <div>
                                    <Label className="flex items-center gap-2 text-muted-foreground">
                                      <Phone className="h-4 w-4" />
                                      Phone
                                    </Label>
                                    <Input
                                      value={selectedPatron.phone}
                                      disabled
                                      className="mt-1 bg-muted"
                                    />
                                  </div>
                                </div>
                              </div>

                              <Separator />

                              {/* Membership Info */}
                              <div className="space-y-4">
                                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                  Membership Details
                                </h4>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <p className="text-muted-foreground flex items-center gap-1">
                                      <User className="h-3 w-3" />
                                      Type
                                    </p>
                                    <p className="font-medium">{selectedPatron.patronType}</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground">Department</p>
                                    <p className="font-medium">{selectedPatron.department}</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground flex items-center gap-1">
                                      <Calendar className="h-3 w-3" />
                                      Member Since
                                    </p>
                                    <p className="font-medium">{selectedPatron.memberSince}</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground">Expiry Date</p>
                                    <p className="font-medium">{selectedPatron.expiryDate}</p>
                                  </div>
                                </div>
                              </div>

                              <Separator />

                              {/* Borrowing Stats */}
                              <div className="space-y-4">
                                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                                  Borrowing Statistics
                                </h4>
                                <div className="grid grid-cols-3 gap-4 text-center">
                                  <div className="p-3 rounded-lg bg-muted">
                                    <BookOpen className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
                                    <p className="text-2xl font-bold">
                                      {selectedPatron.borrowedCount}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Current</p>
                                  </div>
                                  <div className="p-3 rounded-lg bg-muted">
                                    <p className="text-2xl font-bold">
                                      {selectedPatron.totalBorrowed}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Total History</p>
                                  </div>
                                  <div className="p-3 rounded-lg bg-muted">
                                    <p
                                      className={`text-2xl font-bold ${
                                        selectedPatron.hasDebts ? "text-destructive" : "text-success"
                                      }`}
                                    >
                                      ${selectedPatron.debtAmount.toFixed(2)}
                                    </p>
                                    <p className="text-xs text-muted-foreground">Outstanding</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredPatrons.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No patrons found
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
