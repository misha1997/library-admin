"use client"

import React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Upload,
  FileImage,
  FileText,
  Link2,
  X,
  CheckCircle2,
  Loader2,
  Search,
  Lock,
  Globe,
  Calendar,
  Monitor,
  Palette,
  ZoomIn,
} from "lucide-react"

interface UploadedFile {
  id: string
  name: string
  size: string
  type: string
  progress: number
  status: "uploading" | "complete" | "error"
  linkedRecord?: string
}

const mockBibRecords = [
  { id: "BIB-2024-0891", title: "Medieval Illuminated Manuscript Vol. 3", author: "Unknown" },
  { id: "BIB-1623-0001", title: "Shakespeare First Folio", author: "William Shakespeare" },
  { id: "BIB-1920-0412", title: "City Newspaper Archive 1920", author: "Various" },
  { id: "BIB-2023-0234", title: "Botanical Illustrations", author: "J. Audubon" },
  { id: "BIB-1905-0089", title: "City Planning Documents", author: "Municipal Office" },
  { id: "BIB-1890-0008", title: "Journal of Natural History", author: "Royal Society" },
]

export function UploadCenterContent() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const [linkPopoverOpen, setLinkPopoverOpen] = useState<string | null>(null)
  const [isPublic, setIsPublic] = useState(false)
  const [metadata, setMetadata] = useState({
    resolution: "600",
    colorProfile: "sRGB",
    equipment: "",
    date: new Date().toISOString().split("T")[0],
  })

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files)
    const newFiles: UploadedFile[] = droppedFiles.map((file, index) => ({
      id: `file-${Date.now()}-${index}`,
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type || getFileType(file.name),
      progress: 0,
      status: "uploading" as const,
    }))
    
    setFiles((prev) => [...prev, ...newFiles])
    
    // Simulate upload progress
    newFiles.forEach((file) => {
      simulateUpload(file.id)
    })
  }, [])

  const simulateUpload = (fileId: string) => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 20
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setFiles((prev) =>
          prev.map((f) =>
            f.id === fileId ? { ...f, progress: 100, status: "complete" as const } : f
          )
        )
      } else {
        setFiles((prev) =>
          prev.map((f) => (f.id === fileId ? { ...f, progress: Math.min(progress, 99) } : f))
        )
      }
    }, 300)
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  const getFileType = (filename: string): string => {
    const ext = filename.split(".").pop()?.toLowerCase()
    if (["tiff", "tif"].includes(ext || "")) return "image/tiff"
    if (["jpg", "jpeg"].includes(ext || "")) return "image/jpeg"
    if (ext === "pdf") return "application/pdf"
    if (ext === "raw") return "image/raw"
    return "unknown"
  }

  const getFileIcon = (type: string) => {
    if (type.startsWith("image/")) return FileImage
    return FileText
  }

  const handleLinkRecord = (fileId: string, recordId: string, recordTitle: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, linkedRecord: `${recordId}: ${recordTitle}` } : f))
    )
    setLinkPopoverOpen(null)
  }

  const removeFile = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId))
    setSelectedFiles((prev) => prev.filter((id) => id !== fileId))
  }

  const toggleFileSelection = (fileId: string) => {
    setSelectedFiles((prev) =>
      prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]
    )
  }

  const applyGlobalMetadata = () => {
    setFiles((prev) =>
      prev.map((f) =>
        selectedFiles.includes(f.id) ? { ...f, linkedRecord: f.linkedRecord } : f
      )
    )
  }

  const completedFiles = files.filter((f) => f.status === "complete")
  const linkedFiles = files.filter((f) => f.linkedRecord)
  const canPublish = completedFiles.length > 0 && completedFiles.every((f) => f.linkedRecord)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Upload Center</h1>
          <p className="text-muted-foreground">
            Upload and link digital files to bibliographic records
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <CheckCircle2 className="h-3 w-3" />
            {linkedFiles.length}/{files.length} Linked
          </Badge>
          <Button disabled={!canPublish}>
            <Upload className="mr-2 h-4 w-4" />
            Publish All
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upload Dropzone & File List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Dropzone */}
          <Card>
            <CardHeader>
              <CardTitle>Multi-Format Dropzone</CardTitle>
              <CardDescription>
                Drag and drop files or click to browse. Supports .tiff, .pdf, .jpeg, .raw
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 transition-colors ${
                  isDragging
                    ? "border-primary bg-primary/5"
                    : "border-muted-foreground/25 hover:border-primary/50"
                }`}
              >
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="rounded-full bg-muted p-4">
                    <Upload className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-lg font-medium">Drop files here</p>
                    <p className="text-sm text-muted-foreground">
                      or click to browse from your computer
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="secondary">.tiff</Badge>
                    <Badge variant="secondary">.pdf</Badge>
                    <Badge variant="secondary">.jpeg</Badge>
                    <Badge variant="secondary">.raw</Badge>
                  </div>
                </div>
                <input
                  type="file"
                  multiple
                  accept=".tiff,.tif,.pdf,.jpg,.jpeg,.raw"
                  className="absolute inset-0 cursor-pointer opacity-0"
                  onChange={(e) => {
                    if (e.target.files) {
                      const inputFiles = Array.from(e.target.files)
                      const newFiles: UploadedFile[] = inputFiles.map((file, index) => ({
                        id: `file-${Date.now()}-${index}`,
                        name: file.name,
                        size: formatFileSize(file.size),
                        type: file.type || getFileType(file.name),
                        progress: 0,
                        status: "uploading" as const,
                      }))
                      setFiles((prev) => [...prev, ...newFiles])
                      newFiles.forEach((file) => simulateUpload(file.id))
                    }
                  }}
                />
              </div>
            </CardContent>
          </Card>

          {/* File List */}
          {files.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Uploaded Files</CardTitle>
                    <CardDescription>
                      {completedFiles.length} of {files.length} files ready for linking
                    </CardDescription>
                  </div>
                  {selectedFiles.length > 0 && (
                    <Badge variant="secondary">
                      {selectedFiles.length} selected
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {files.map((file) => {
                    const FileIcon = getFileIcon(file.type)
                    const isSelected = selectedFiles.includes(file.id)
                    return (
                      <div
                        key={file.id}
                        className={`flex items-center gap-4 rounded-lg border p-4 transition-colors ${
                          isSelected ? "border-primary bg-primary/5" : "hover:bg-muted/50"
                        }`}
                        onClick={() => toggleFileSelection(file.id)}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <FileIcon className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-medium truncate">{file.name}</p>
                            <span className="text-xs text-muted-foreground">{file.size}</span>
                          </div>
                          {file.status === "uploading" ? (
                            <div className="flex items-center gap-2 mt-1">
                              <Progress value={file.progress} className="h-1.5 flex-1" />
                              <span className="text-xs text-muted-foreground">
                                {Math.round(file.progress)}%
                              </span>
                            </div>
                          ) : file.linkedRecord ? (
                            <div className="flex items-center gap-1 mt-1">
                              <Link2 className="h-3 w-3 text-success" />
                              <span className="text-xs text-success truncate">
                                {file.linkedRecord}
                              </span>
                            </div>
                          ) : (
                            <p className="text-xs text-warning mt-1">Not linked to a record</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                          {file.status === "complete" && !file.linkedRecord && (
                            <Popover
                              open={linkPopoverOpen === file.id}
                              onOpenChange={(open) =>
                                setLinkPopoverOpen(open ? file.id : null)
                              }
                            >
                              <PopoverTrigger asChild>
                                <Button variant="outline" size="sm" className="bg-transparent">
                                  <Link2 className="mr-1 h-3 w-3" />
                                  Link
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-80 p-0" align="end">
                                <Command>
                                  <CommandInput placeholder="Search bibliographic records..." />
                                  <CommandList>
                                    <CommandEmpty>No records found.</CommandEmpty>
                                    <CommandGroup heading="Bibliographic Records">
                                      {mockBibRecords.map((record) => (
                                        <CommandItem
                                          key={record.id}
                                          onSelect={() =>
                                            handleLinkRecord(file.id, record.id, record.title)
                                          }
                                        >
                                          <div className="flex flex-col">
                                            <span className="font-medium">{record.title}</span>
                                            <span className="text-xs text-muted-foreground">
                                              {record.id} • {record.author}
                                            </span>
                                          </div>
                                        </CommandItem>
                                      ))}
                                    </CommandGroup>
                                  </CommandList>
                                </Command>
                              </PopoverContent>
                            </Popover>
                          )}
                          {file.status === "complete" && file.linkedRecord && (
                            <Badge variant="outline" className="bg-success/10 text-success border-success/30">
                              <CheckCircle2 className="mr-1 h-3 w-3" />
                              Linked
                            </Badge>
                          )}
                          {file.status === "uploading" && (
                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => removeFile(file.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Metadata Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Digital Metadata</CardTitle>
              <CardDescription>
                {selectedFiles.length > 0
                  ? `Apply to ${selectedFiles.length} selected files`
                  : "Select files to apply metadata"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <ZoomIn className="h-4 w-4" />
                  Resolution (DPI)
                </Label>
                <Select
                  value={metadata.resolution}
                  onValueChange={(v) => setMetadata((m) => ({ ...m, resolution: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="300">300 DPI - Standard</SelectItem>
                    <SelectItem value="400">400 DPI - High</SelectItem>
                    <SelectItem value="600">600 DPI - Archival</SelectItem>
                    <SelectItem value="1200">1200 DPI - Master</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Palette className="h-4 w-4" />
                  Color Profile
                </Label>
                <Select
                  value={metadata.colorProfile}
                  onValueChange={(v) => setMetadata((m) => ({ ...m, colorProfile: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sRGB">sRGB</SelectItem>
                    <SelectItem value="AdobeRGB">Adobe RGB (1998)</SelectItem>
                    <SelectItem value="ProPhotoRGB">ProPhoto RGB</SelectItem>
                    <SelectItem value="Grayscale">Grayscale</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Monitor className="h-4 w-4" />
                  Equipment Used
                </Label>
                <Input
                  placeholder="e.g., Epson Expression 12000XL"
                  value={metadata.equipment}
                  onChange={(e) => setMetadata((m) => ({ ...m, equipment: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Digitization Date
                </Label>
                <Input
                  type="date"
                  value={metadata.date}
                  onChange={(e) => setMetadata((m) => ({ ...m, date: e.target.value }))}
                />
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Access Control</Label>
                <div className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex items-center gap-3">
                    {isPublic ? (
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10">
                        <Globe className="h-4 w-4 text-success" />
                      </div>
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10">
                        <Lock className="h-4 w-4 text-warning" />
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium">
                        {isPublic ? "Public Access" : "Restricted"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {isPublic ? "Available to all users" : "Intranet only"}
                      </p>
                    </div>
                  </div>
                  <Switch checked={isPublic} onCheckedChange={setIsPublic} />
                </div>
              </div>

              <Button
                className="w-full"
                disabled={selectedFiles.length === 0}
                onClick={applyGlobalMetadata}
              >
                Apply to Selected ({selectedFiles.length})
              </Button>
            </CardContent>
          </Card>

          {/* Validation Warning */}
          {completedFiles.length > 0 && !canPublish && (
            <Card className="border-warning/50 bg-warning/5">
              <CardContent className="pt-6">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-warning/10">
                    <Link2 className="h-4 w-4 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Linking Required</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      All files must be linked to a bibliographic record before publishing.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
