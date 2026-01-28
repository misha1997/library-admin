"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ScanLine,
  HardDrive,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreHorizontal,
  Eye,
  Hand,
  XCircle,
  ArrowUpRight,
  Loader2,
  FileText,
  BookOpen,
  Newspaper,
} from "lucide-react"

const stats = [
  {
    title: "Scans Completed Today",
    value: "34",
    icon: CheckCircle2,
    description: "+8 from yesterday",
    trend: "up",
  },
  {
    title: "Pending High-Priority",
    value: "7",
    icon: Clock,
    description: "3 critical items",
    urgent: true,
  },
  {
    title: "Server Storage",
    value: "2.4 TB",
    icon: HardDrive,
    description: "of 5 TB used (48%)",
    progress: 48,
  },
]

const activePipeline = [
  {
    id: 1,
    title: "Medieval Manuscript Vol. 3",
    stage: "OCR Processing",
    progress: 67,
    status: "processing",
  },
  {
    id: 2,
    title: "1890 City Records",
    stage: "Format Conversion",
    progress: 45,
    status: "processing",
  },
  {
    id: 3,
    title: "Historical Maps Collection",
    stage: "Quality Check",
    progress: 90,
    status: "processing",
  },
  {
    id: 4,
    title: "Rare Book: First Edition",
    stage: "Metadata Entry",
    progress: 100,
    status: "awaiting",
  },
]

const taskQueue = [
  {
    id: "DIG-001",
    title: "Medieval Illuminated Manuscript",
    type: "Manuscript",
    priority: "Critical",
    sourceId: "MS-2024-0891",
    requestDate: "2026-01-25",
    requester: "Special Collections",
  },
  {
    id: "DIG-002",
    title: "Shakespeare First Folio (Pages 45-89)",
    type: "Rare Book",
    priority: "Critical",
    sourceId: "RB-1623-0001",
    requestDate: "2026-01-24",
    requester: "Research Dept",
  },
  {
    id: "DIG-003",
    title: "1920s Newspaper Archive - Vol 12",
    type: "Periodical",
    priority: "High",
    sourceId: "PER-1920-0412",
    requestDate: "2026-01-24",
    requester: "Digital Archives",
  },
  {
    id: "DIG-004",
    title: "Botanical Illustrations Set",
    type: "Manuscript",
    priority: "Normal",
    sourceId: "MS-2023-0234",
    requestDate: "2026-01-23",
    requester: "Science Library",
  },
  {
    id: "DIG-005",
    title: "City Planning Documents 1905",
    type: "Rare Book",
    priority: "High",
    sourceId: "RB-1905-0089",
    requestDate: "2026-01-22",
    requester: "Local History",
  },
  {
    id: "DIG-006",
    title: "Journal of Natural History Vol 8",
    type: "Periodical",
    priority: "Normal",
    sourceId: "PER-1890-0008",
    requestDate: "2026-01-21",
    requester: "Science Library",
  },
]

const priorityColors: Record<string, string> = {
  Critical: "bg-destructive text-destructive-foreground",
  High: "bg-warning text-warning-foreground",
  Normal: "bg-secondary text-secondary-foreground",
}

const typeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Manuscript: FileText,
  "Rare Book": BookOpen,
  Periodical: Newspaper,
}

export function DigitalLabContent() {
  const [claimedTasks, setClaimedTasks] = useState<string[]>([])

  const handleClaimTask = (taskId: string) => {
    setClaimedTasks((prev) => [...prev, taskId])
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Digital Lab</h1>
          <p className="text-muted-foreground">
            Manage digitalization tasks and monitor processing pipelines
          </p>
        </div>
        <Button>
          <ScanLine className="mr-2 h-4 w-4" />
          New Scan Request
        </Button>
      </div>

      {/* Performance Metrics */}
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title} className={stat.urgent ? "border-warning/50" : ""}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon
                className={`h-4 w-4 ${stat.urgent ? "text-warning" : "text-muted-foreground"}`}
              />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
              {stat.progress !== undefined && (
                <Progress value={stat.progress} className="mt-2 h-2" />
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Active Processing Pipeline
          </CardTitle>
          <CardDescription>Files currently undergoing OCR and format conversion</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {activePipeline.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-lg border p-4 bg-muted/30"
              >
                <div className="flex items-start justify-between">
                  <span className="text-sm font-medium line-clamp-1">{item.title}</span>
                  {item.status === "processing" ? (
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                      <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                      Active
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30">
                      Pending
                    </Badge>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{item.stage}</span>
                    <span className="font-medium">{item.progress}%</span>
                  </div>
                  <Progress value={item.progress} className="h-1.5" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Task Queue */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Intelligent Task Queue</CardTitle>
              <CardDescription>Priority-based digitalization requests</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="bg-transparent">
              View All
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Priority</TableHead>
                <TableHead>Document</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Source ID</TableHead>
                <TableHead>Requested</TableHead>
                <TableHead>Requester</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {taskQueue.map((task) => {
                const TypeIcon = typeIcons[task.type] || FileText
                const isClaimed = claimedTasks.includes(task.id)
                return (
                  <TableRow key={task.id} className={isClaimed ? "opacity-50" : ""}>
                    <TableCell>
                      <Badge className={priorityColors[task.priority]}>
                        {task.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <TypeIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{task.title}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{task.type}</TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                        {task.sourceId}
                      </code>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{task.requestDate}</TableCell>
                    <TableCell className="text-muted-foreground">{task.requester}</TableCell>
                    <TableCell className="text-right">
                      {isClaimed ? (
                        <Badge variant="secondary">
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Claimed
                        </Badge>
                      ) : (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleClaimTask(task.id)}>
                              <Hand className="mr-2 h-4 w-4" />
                              Claim Task
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Eye className="mr-2 h-4 w-4" />
                              View Bibliographic Context
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <XCircle className="mr-2 h-4 w-4" />
                              Mark as Unscannable
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
