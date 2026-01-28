"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  FileText,
  Download,
  TrendingUp,
  Users,
  BookOpen,
  DollarSign,
  Calendar,
  ArrowUpRight,
} from "lucide-react"

const circulationData = [
  { month: "Jan", checkouts: 1250, returns: 1180 },
  { month: "Feb", checkouts: 1420, returns: 1350 },
  { month: "Mar", checkouts: 1580, returns: 1490 },
  { month: "Apr", checkouts: 1320, returns: 1280 },
  { month: "May", checkouts: 980, returns: 1050 },
  { month: "Jun", checkouts: 720, returns: 780 },
  { month: "Jul", checkouts: 650, returns: 620 },
  { month: "Aug", checkouts: 890, returns: 850 },
  { month: "Sep", checkouts: 1650, returns: 1420 },
  { month: "Oct", checkouts: 1780, returns: 1690 },
  { month: "Nov", checkouts: 1520, returns: 1480 },
  { month: "Dec", checkouts: 1100, returns: 1250 },
]

const attendanceData = [
  { day: "Mon", visitors: 245 },
  { day: "Tue", visitors: 312 },
  { day: "Wed", visitors: 289 },
  { day: "Thu", visitors: 356 },
  { day: "Fri", visitors: 278 },
  { day: "Sat", visitors: 412 },
  { day: "Sun", visitors: 189 },
]

const collectionDistribution = [
  { name: "Books", value: 35240, color: "hsl(var(--chart-1))" },
  { name: "Journals", value: 5420, color: "hsl(var(--chart-2))" },
  { name: "E-Books", value: 3150, color: "hsl(var(--chart-3))" },
  { name: "Theses", value: 1280, color: "hsl(var(--chart-4))" },
  { name: "Other", value: 802, color: "hsl(var(--chart-5))" },
]

const fundUsageData = [
  {
    category: "Book Purchases",
    allocated: 50000,
    spent: 42500,
    remaining: 7500,
  },
  {
    category: "Journal Subscriptions",
    allocated: 30000,
    spent: 28000,
    remaining: 2000,
  },
  {
    category: "Digital Resources",
    allocated: 20000,
    spent: 15200,
    remaining: 4800,
  },
  {
    category: "Equipment & Supplies",
    allocated: 10000,
    spent: 7800,
    remaining: 2200,
  },
]

const topBorrowedBooks = [
  { rank: 1, title: "Introduction to Algorithms", author: "Thomas H. Cormen", checkouts: 156 },
  { rank: 2, title: "Clean Code", author: "Robert C. Martin", checkouts: 142 },
  { rank: 3, title: "Design Patterns", author: "Erich Gamma et al.", checkouts: 128 },
  { rank: 4, title: "The Pragmatic Programmer", author: "David Thomas", checkouts: 115 },
  { rank: 5, title: "System Design Interview", author: "Alex Xu", checkouts: 98 },
]

const circulationChartConfig = {
  checkouts: { label: "Check-outs", color: "hsl(var(--chart-1))" },
  returns: { label: "Returns", color: "hsl(var(--chart-2))" },
}

const attendanceChartConfig = {
  visitors: { label: "Visitors", color: "hsl(var(--chart-1))" },
}

const collectionChartConfig = {
  value: { label: "Items" },
  Books: { label: "Books", color: "hsl(var(--chart-1))" },
  Journals: { label: "Journals", color: "hsl(var(--chart-2))" },
  "E-Books": { label: "E-Books", color: "hsl(var(--chart-3))" },
  Theses: { label: "Theses", color: "hsl(var(--chart-4))" },
  Other: { label: "Other", color: "hsl(var(--chart-5))" },
}

const chartConfig = {
  circulation: circulationChartConfig,
  attendance: attendanceChartConfig,
  collection: collectionChartConfig,
}

export function ReportingContent() {
  const [selectedPeriod, setSelectedPeriod] = useState("year")
  const [activeTab, setActiveTab] = useState("circulation")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reporting</h1>
          <p className="text-muted-foreground">
            Analytics and reports for library operations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-[150px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Circulation</p>
                <p className="text-2xl font-bold">14,860</p>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <ArrowUpRight className="h-3 w-3" />
                  +12.5% vs last year
                </p>
              </div>
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Patrons</p>
                <p className="text-2xl font-bold">3,241</p>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <ArrowUpRight className="h-3 w-3" />
                  +8.2% vs last year
                </p>
              </div>
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Collection Growth</p>
                <p className="text-2xl font-bold">+1,892</p>
                <p className="text-xs text-muted-foreground mt-1">items added this year</p>
              </div>
              <TrendingUp className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Budget Utilization</p>
                <p className="text-2xl font-bold">85%</p>
                <p className="text-xs text-muted-foreground mt-1">$93,500 of $110,000</p>
              </div>
              <DollarSign className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="circulation">Circulation</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="collection">Collection</TabsTrigger>
          <TabsTrigger value="funds">Fund Usage</TabsTrigger>
        </TabsList>

        <TabsContent value="circulation" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Circulation Trends</CardTitle>
                    <CardDescription>Monthly check-outs and returns</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig.circulation} className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={circulationData}>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="checkouts"
                        stroke="var(--color-checkouts)"
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="returns"
                        stroke="var(--color-returns)"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Borrowed Books</CardTitle>
                <CardDescription>Most popular titles this year</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topBorrowedBooks.map((book) => (
                    <div key={book.rank} className="flex items-start gap-3">
                      <Badge variant="outline" className="w-6 h-6 rounded-full p-0 flex items-center justify-center">
                        {book.rank}
                      </Badge>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{book.title}</p>
                        <p className="text-xs text-muted-foreground">{book.author}</p>
                      </div>
                      <span className="text-sm font-semibold">{book.checkouts}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Weekly Attendance</CardTitle>
                  <CardDescription>Average daily visitors</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export PDF
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig.attendance} className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData}>
                    <XAxis dataKey="day" />
                    <YAxis />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="visitors" fill="var(--color-visitors)" radius={4} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="collection" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Collection Distribution</CardTitle>
                    <CardDescription>Items by material type</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig.collection} className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={collectionDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                        nameKey="name"
                      >
                        {collectionDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {collectionDistribution.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-muted-foreground">{item.name}</span>
                      <span className="text-sm font-medium ml-auto">
                        {item.value.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Collection Summary</CardTitle>
                <CardDescription>Overview of library holdings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <span className="text-sm">Total Items</span>
                    <span className="font-semibold">45,892</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <span className="text-sm">New This Year</span>
                    <span className="font-semibold text-success">+1,892</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <span className="text-sm">Written Off</span>
                    <span className="font-semibold text-destructive">-124</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <span className="text-sm">Unique Titles</span>
                    <span className="font-semibold">28,456</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <span className="text-sm">Average Age (years)</span>
                    <span className="font-semibold">8.4</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="funds" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Fund Usage Report</CardTitle>
                  <CardDescription>Budget allocation and spending by category</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <FileText className="mr-2 h-4 w-4" />
                    Export PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Allocated</TableHead>
                      <TableHead className="text-right">Spent</TableHead>
                      <TableHead className="text-right">Remaining</TableHead>
                      <TableHead className="text-right">Utilization</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {fundUsageData.map((fund) => {
                      const utilization = ((fund.spent / fund.allocated) * 100).toFixed(1)
                      return (
                        <TableRow key={fund.category}>
                          <TableCell className="font-medium">{fund.category}</TableCell>
                          <TableCell className="text-right">
                            ${fund.allocated.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            ${fund.spent.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right text-success">
                            ${fund.remaining.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge
                              variant={
                                parseFloat(utilization) > 90
                                  ? "destructive"
                                  : parseFloat(utilization) > 70
                                    ? "secondary"
                                    : "outline"
                              }
                              className={parseFloat(utilization) > 90 ? "bg-warning text-warning-foreground" : ""}
                            >
                              {utilization}%
                            </Badge>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                    <TableRow className="bg-muted/50 font-semibold">
                      <TableCell>Total</TableCell>
                      <TableCell className="text-right">$110,000</TableCell>
                      <TableCell className="text-right">$93,500</TableCell>
                      <TableCell className="text-right text-success">$16,500</TableCell>
                      <TableCell className="text-right">
                        <Badge>85.0%</Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
