"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Database,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  AlertCircle,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Sun,
  FileImage,
  Download,
  Edit,
  X,
  Globe,
  Lock,
} from "lucide-react"

interface DigitalObject {
  id: string
  title: string
  bibId: string
  format: string
  resolution: string
  size: string
  status: "published" | "awaiting_qa" | "incomplete"
  accessLevel: "public" | "restricted"
  digitizedDate: string
  operator: string
  thumbnailUrl?: string
}

const digitalObjects: DigitalObject[] = [
  {
    id: "DO-001",
    title: "Medieval Illuminated Manuscript Vol. 3",
    bibId: "BIB-2024-0891",
    format: "TIFF",
    resolution: "600 DPI",
    size: "245 MB",
    status: "published",
    accessLevel: "public",
    digitizedDate: "2026-01-20",
    operator: "J. Smith",
  },
  {
    id: "DO-002",
    title: "Shakespeare First Folio (Pages 45-89)",
    bibId: "BIB-1623-0001",
    format: "TIFF",
    resolution: "1200 DPI",
    size: "1.2 GB",
    status: "awaiting_qa",
    accessLevel: "restricted",
    digitizedDate: "2026-01-24",
    operator: "M. Johnson",
  },
  {
    id: "DO-003",
    title: "1920s Newspaper Archive - Vol 12",
    bibId: "BIB-1920-0412",
    format: "PDF/A",
    resolution: "400 DPI",
    size: "89 MB",
    status: "incomplete",
    accessLevel: "public",
    digitizedDate: "2026-01-25",
    operator: "A. Williams",
  },
  {
    id: "DO-004",
    title: "Botanical Illustrations Set",
    bibId: "BIB-2023-0234",
    format: "TIFF",
    resolution: "600 DPI",
    size: "312 MB",
    status: "published",
    accessLevel: "public",
    digitizedDate: "2026-01-18",
    operator: "J. Smith",
  },
  {
    id: "DO-005",
    title: "City Planning Documents 1905",
    bibId: "BIB-1905-0089",
    format: "TIFF",
    resolution: "600 DPI",
    size: "178 MB",
    status: "awaiting_qa",
    accessLevel: "restricted",
    digitizedDate: "2026-01-23",
    operator: "K. Brown",
  },
  {
    id: "DO-006",
    title: "Historical Maps Collection",
    bibId: "BIB-1850-0045",
    format: "TIFF",
    resolution: "1200 DPI",
    size: "2.4 GB",
    status: "published",
    accessLevel: "public",
    digitizedDate: "2026-01-15",
    operator: "M. Johnson",
  },
]

const statusConfig = {
  published: { label: "Published", color: "bg-success/10 text-success border-success/30", icon: CheckCircle2 },
  awaiting_qa: { label: "Awaiting QA", color: "bg-warning/10 text-warning border-warning/30", icon: Clock },
  incomplete: { label: "Incomplete", color: "bg-destructive/10 text-destructive border-destructive/30", icon: AlertCircle },
}

export function RepositoryContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedObject, setSelectedObject] = useState<DigitalObject | null>(null)
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)
  const [contrast, setContrast] = useState(100)

  const filteredObjects = digitalObjects.filter((obj) => {
    const matchesSearch =
      obj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      obj.bibId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || obj.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: digitalObjects.length,
    published: digitalObjects.filter((o) => o.status === "published").length,
    awaitingQa: digitalObjects.filter((o) => o.status === "awaiting_qa").length,
    incomplete: digitalObjects.filter((o) => o.status === "incomplete").length,
  }

  const handleZoomIn = () => setZoom((z) => Math.min(z + 25, 200))
  const handleZoomOut = () => setZoom((z) => Math.max(z - 25, 50))
  const handleRotate = () => setRotation((r) => (r + 90) % 360)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Digital Repository</h1>
          <p className="text-muted-foreground">
            Archive of processed digital objects with QA tools
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Database className="h-3 w-3" />
            {stats.total} Objects
          </Badge>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Objects</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <Database className="h-8 w-8 text-muted-foreground/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Published</p>
                <p className="text-2xl font-bold text-success">{stats.published}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-success/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Awaiting QA</p>
                <p className="text-2xl font-bold text-warning">{stats.awaitingQa}</p>
              </div>
              <Clock className="h-8 w-8 text-warning/50" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Incomplete</p>
                <p className="text-2xl font-bold text-destructive">{stats.incomplete}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive/50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Digital Objects</CardTitle>
              <CardDescription>Browse and manage digitized materials</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by title or ID..."
                  className="pl-9 w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="awaiting_qa">Awaiting QA</SelectItem>
                  <SelectItem value="incomplete">Incomplete</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Bib ID</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Resolution</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Access</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredObjects.map((obj) => {
                const status = statusConfig[obj.status]
                const StatusIcon = status.icon
                return (
                  <TableRow key={obj.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <FileImage className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium">{obj.title}</p>
                          <p className="text-xs text-muted-foreground">{obj.size}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                        {obj.bibId}
                      </code>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{obj.format}</TableCell>
                    <TableCell className="text-muted-foreground">{obj.resolution}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={status.color}>
                        <StatusIcon className="mr-1 h-3 w-3" />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {obj.accessLevel === "public" ? (
                        <Badge variant="outline" className="bg-success/10 text-success border-success/30">
                          <Globe className="mr-1 h-3 w-3" />
                          Public
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30">
                          <Lock className="mr-1 h-3 w-3" />
                          Restricted
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setSelectedObject(obj)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* QA Previewer Dialog */}
      <Dialog open={!!selectedObject} onOpenChange={() => setSelectedObject(null)}>
        <DialogContent className="w-[100vw] h-[85vh]">
          <DialogHeader>
            <DialogTitle>Quality Assurance Previewer</DialogTitle>
            <DialogDescription>
              Review and verify digital object quality before publishing
            </DialogDescription>
          </DialogHeader>
          {selectedObject && (
            <div className="grid h-full gap-6 lg:grid-cols-2 overflow-hidden">
              {/* Image Viewer */}
              <div className="flex flex-col gap-4 min-h-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={handleZoomOut}>
                      <ZoomOut className="h-4 w-4" />
                    </Button>
                    <span className="text-sm font-medium w-16 text-center">{zoom}%</span>
                    <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={handleZoomIn}>
                      <ZoomIn className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={handleRotate}>
                      <RotateCw className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sun className="h-4 w-4 text-muted-foreground" />
                    <Slider
                      value={[contrast]}
                      onValueChange={([v]) => setContrast(v)}
                      min={50}
                      max={150}
                      step={5}
                      className="w-24"
                    />
                  </div>
                </div>
                <div className="flex-1 rounded-lg border bg-muted/30 flex items-center justify-center overflow-auto min-h-0">
                  <div
                    className="flex items-center justify-center p-8"
                    style={{
                      transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                      filter: `contrast(${contrast}%)`,
                      transition: "transform 0.2s, filter 0.2s",
                    }}
                  >
                    <div className="relative w-80 h-96 bg-card rounded-lg border shadow-lg flex flex-col items-center justify-center gap-4">
                      <FileImage className="h-20 w-20 text-muted-foreground/30" />
                      <div className="text-center px-4">
                        <p className="text-sm font-medium">{selectedObject.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {selectedObject.format} • {selectedObject.resolution}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Metadata Form */}
              <div className="flex flex-col gap-4 overflow-auto min-h-0">
                <Tabs defaultValue="metadata">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="metadata">Metadata</TabsTrigger>
                    <TabsTrigger value="history">History</TabsTrigger>
                  </TabsList>
                  <TabsContent value="metadata" className="space-y-4 mt-4">
                    <div className="flex items-center justify-between">
                      <Label>Status</Label>
                      {(() => {
                        const status = statusConfig[selectedObject.status]
                        const StatusIcon = status.icon
                        return (
                          <Badge variant="outline" className={status.color}>
                            <StatusIcon className="mr-1 h-3 w-3" />
                            {status.label}
                          </Badge>
                        )
                      })()}
                    </div>

                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input defaultValue={selectedObject.title} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Bibliographic ID</Label>
                        <Input defaultValue={selectedObject.bibId} disabled />
                      </div>
                      <div className="space-y-2">
                        <Label>Digital Object ID</Label>
                        <Input defaultValue={selectedObject.id} disabled />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Format</Label>
                        <Input defaultValue={selectedObject.format} />
                      </div>
                      <div className="space-y-2">
                        <Label>Resolution</Label>
                        <Input defaultValue={selectedObject.resolution} />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>File Size</Label>
                        <Input defaultValue={selectedObject.size} disabled />
                      </div>
                      <div className="space-y-2">
                        <Label>Access Level</Label>
                        <Select defaultValue={selectedObject.accessLevel}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="public">Public (Open Access)</SelectItem>
                            <SelectItem value="restricted">Restricted (Intranet)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Digitized Date</Label>
                        <Input type="date" defaultValue={selectedObject.digitizedDate} />
                      </div>
                      <div className="space-y-2">
                        <Label>Operator</Label>
                        <Input defaultValue={selectedObject.operator} disabled />
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      {selectedObject.status === "awaiting_qa" && (
                        <>
                          <Button className="flex-1">
                            <CheckCircle2 className="mr-2 h-4 w-4" />
                            Approve & Publish
                          </Button>
                          <Button variant="destructive" className="flex-1">
                            <X className="mr-2 h-4 w-4" />
                            Reject
                          </Button>
                        </>
                      )}
                      {selectedObject.status === "incomplete" && (
                        <Button className="flex-1">
                          <Edit className="mr-2 h-4 w-4" />
                          Complete Metadata
                        </Button>
                      )}
                      {selectedObject.status === "published" && (
                        <Button variant="outline" className="flex-1 bg-transparent">
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Metadata
                        </Button>
                      )}
                    </div>
                  </TabsContent>
                  <TabsContent value="history" className="mt-4">
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success/10">
                          <CheckCircle2 className="h-4 w-4 text-success" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">File uploaded</p>
                          <p className="text-xs text-muted-foreground">
                            {selectedObject.digitizedDate} by {selectedObject.operator}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Edit className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Metadata entered</p>
                          <p className="text-xs text-muted-foreground">
                            {selectedObject.digitizedDate} by {selectedObject.operator}
                          </p>
                        </div>
                      </div>
                      {selectedObject.status === "published" && (
                        <div className="flex gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success/10">
                            <Globe className="h-4 w-4 text-success" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">Published</p>
                            <p className="text-xs text-muted-foreground">
                              {selectedObject.digitizedDate} by QA Team
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
