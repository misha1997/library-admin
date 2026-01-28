"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Activity,
  CheckCircle2,
  XCircle,
  Clock,
  Loader2,
  FileText,
  ScanLine,
  FileOutput,
  RefreshCw,
  Download,
  Filter,
  Server,
  Cpu,
  HardDrive,
} from "lucide-react"

interface LogEntry {
  id: string
  timestamp: string
  type: "ocr" | "conversion" | "upload" | "qa"
  status: "success" | "error" | "processing" | "queued"
  message: string
  details?: string
  duration?: string
  file?: string
}

const initialLogs: LogEntry[] = [
  {
    id: "log-001",
    timestamp: "2026-01-27 14:32:15",
    type: "ocr",
    status: "success",
    message: "OCR completed successfully",
    file: "medieval_manuscript_p45.tiff",
    duration: "2m 34s",
    details: "Recognized 2,456 characters with 99.2% confidence",
  },
  {
    id: "log-002",
    timestamp: "2026-01-27 14:30:45",
    type: "conversion",
    status: "success",
    message: "Format conversion completed",
    file: "newspaper_1920_vol12.pdf",
    duration: "45s",
    details: "Converted PDF to PDF/A-3 archival format",
  },
  {
    id: "log-003",
    timestamp: "2026-01-27 14:28:12",
    type: "ocr",
    status: "error",
    message: "OCR failed - image quality too low",
    file: "damaged_page_087.tiff",
    details: "Resolution below minimum threshold (200 DPI detected, 300 DPI required)",
  },
  {
    id: "log-004",
    timestamp: "2026-01-27 14:25:33",
    type: "upload",
    status: "success",
    message: "Batch upload completed",
    file: "botanical_set_batch_3.zip",
    duration: "1m 12s",
    details: "15 files uploaded, 312 MB total",
  },
  {
    id: "log-005",
    timestamp: "2026-01-27 14:22:18",
    type: "qa",
    status: "success",
    message: "Quality check passed",
    file: "city_plans_1905_p12.tiff",
    duration: "8s",
    details: "All quality metrics within acceptable range",
  },
]

const activeProcesses = [
  {
    id: "proc-001",
    file: "shakespeare_folio_p67.tiff",
    type: "OCR Processing",
    progress: 67,
    eta: "1m 23s",
  },
  {
    id: "proc-002",
    file: "historical_maps_batch.zip",
    type: "Format Conversion",
    progress: 45,
    eta: "3m 10s",
  },
  {
    id: "proc-003",
    file: "rare_book_scan_001.raw",
    type: "Quality Analysis",
    progress: 89,
    eta: "15s",
  },
]

const typeConfig = {
  ocr: { label: "OCR", icon: ScanLine, color: "text-primary" },
  conversion: { label: "Conversion", icon: FileOutput, color: "text-chart-2" },
  upload: { label: "Upload", icon: FileText, color: "text-chart-4" },
  qa: { label: "QA Check", icon: CheckCircle2, color: "text-chart-3" },
}

const statusConfig = {
  success: { label: "Success", color: "bg-success/10 text-success border-success/30", icon: CheckCircle2 },
  error: { label: "Error", color: "bg-destructive/10 text-destructive border-destructive/30", icon: XCircle },
  processing: { label: "Processing", color: "bg-primary/10 text-primary border-primary/30", icon: Loader2 },
  queued: { label: "Queued", color: "bg-muted text-muted-foreground border-border", icon: Clock },
}

export function ProcessingLogsContent() {
  const [logs, setLogs] = useState<LogEntry[]>(initialLogs)
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [isLive, setIsLive] = useState(true)

  // Simulate live log updates
  useEffect(() => {
    if (!isLive) return

    const interval = setInterval(() => {
      const types = ["ocr", "conversion", "upload", "qa"] as const
      const statuses = ["success", "success", "success", "error"] as const
      const randomType = types[Math.floor(Math.random() * types.length)]
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
      
      const newLog: LogEntry = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString().replace("T", " ").slice(0, 19),
        type: randomType,
        status: randomStatus,
        message: randomStatus === "success" 
          ? `${typeConfig[randomType].label} completed successfully`
          : `${typeConfig[randomType].label} failed`,
        file: `file_${Math.floor(Math.random() * 1000)}.tiff`,
        duration: `${Math.floor(Math.random() * 5)}m ${Math.floor(Math.random() * 60)}s`,
      }

      setLogs((prev) => [newLog, ...prev].slice(0, 50))
    }, 5000)

    return () => clearInterval(interval)
  }, [isLive])

  const filteredLogs = logs.filter((log) => {
    const matchesType = typeFilter === "all" || log.type === typeFilter
    const matchesStatus = statusFilter === "all" || log.status === statusFilter
    return matchesType && matchesStatus
  })

  const stats = {
    total: logs.length,
    success: logs.filter((l) => l.status === "success").length,
    errors: logs.filter((l) => l.status === "error").length,
    processing: activeProcesses.length,
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Processing Logs</h1>
          <p className="text-muted-foreground">
            Real-time monitoring of OCR and file conversion operations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={isLive ? "default" : "outline"}
            size="sm"
            onClick={() => setIsLive(!isLive)}
            className={!isLive ? "bg-transparent" : ""}
          >
            {isLive ? (
              <>
                <Activity className="mr-2 h-4 w-4 animate-pulse" />
                Live
              </>
            ) : (
              <>
                <Activity className="mr-2 h-4 w-4" />
                Paused
              </>
            )}
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Export Logs
          </Button>
        </div>
      </div>

      {/* System Health */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">CPU Usage</p>
                <p className="text-2xl font-bold">67%</p>
              </div>
              <Cpu className="h-8 w-8 text-primary/50" />
            </div>
            <Progress value={67} className="mt-2 h-1.5" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Memory</p>
                <p className="text-2xl font-bold">12.4 GB</p>
              </div>
              <Server className="h-8 w-8 text-chart-2/50" />
            </div>
            <Progress value={78} className="mt-2 h-1.5" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Storage</p>
                <p className="text-2xl font-bold">2.4 TB</p>
              </div>
              <HardDrive className="h-8 w-8 text-chart-4/50" />
            </div>
            <Progress value={48} className="mt-2 h-1.5" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Jobs</p>
                <p className="text-2xl font-bold">{activeProcesses.length}</p>
              </div>
              <Loader2 className="h-8 w-8 text-primary/50 animate-spin" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Active Processes */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Active Processes
            </CardTitle>
            <CardDescription>{activeProcesses.length} jobs running</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeProcesses.map((process) => (
                <div key={process.id} className="space-y-2 rounded-lg border p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium truncate pr-2">{process.file}</span>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 shrink-0">
                      <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                      {process.progress}%
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{process.type}</span>
                    <span>ETA: {process.eta}</span>
                  </div>
                  <Progress value={process.progress} className="h-1.5" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Log Stream */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Log Stream</CardTitle>
                <CardDescription>
                  {stats.success} successful, {stats.errors} errors
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-32">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="ocr">OCR</SelectItem>
                    <SelectItem value="conversion">Conversion</SelectItem>
                    <SelectItem value="upload">Upload</SelectItem>
                    <SelectItem value="qa">QA Check</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="error">Error</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px] pr-4">
              <div className="space-y-2">
                {filteredLogs.map((log) => {
                  const type = typeConfig[log.type]
                  const status = statusConfig[log.status]
                  const TypeIcon = type.icon
                  const StatusIcon = status.icon
                  return (
                    <div
                      key={log.id}
                      className={`flex items-start gap-3 rounded-lg border p-3 transition-colors ${
                        log.status === "error" ? "border-destructive/30 bg-destructive/5" : "hover:bg-muted/50"
                      }`}
                    >
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted ${type.color}`}>
                        <TypeIcon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{log.message}</span>
                            <Badge variant="outline" className={status.color}>
                              <StatusIcon className={`mr-1 h-3 w-3 ${log.status === "processing" ? "animate-spin" : ""}`} />
                              {status.label}
                            </Badge>
                          </div>
                          <span className="text-xs text-muted-foreground shrink-0">
                            {log.timestamp.split(" ")[1]}
                          </span>
                        </div>
                        {log.file && (
                          <p className="text-xs text-muted-foreground mt-1 truncate">
                            File: {log.file}
                            {log.duration && ` • Duration: ${log.duration}`}
                          </p>
                        )}
                        {log.details && (
                          <p className="text-xs text-muted-foreground mt-1">{log.details}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
