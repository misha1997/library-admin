"use client"

import React, { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Eye,
  Pencil,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Download,
} from "lucide-react"
import { BookEditForm } from "./book-edit-form"
import { ItemManagement } from "./item-management"

type BookRecord = {
  id: string
  title: string
  author: string
  isbn: string
  publicationType: string
  language: string
  year: number
  classification: string
  copies: number
  available: number
  status: "active" | "restricted" | "archived"
}

const mockBooks: BookRecord[] = [
  {
    id: "1",
    title: "Вступ до алгоритмів",
    author: "Томас Х. Кормен",
    isbn: "978-0-262-03384-8",
    publicationType: "Книга",
    language: "Англійська",
    year: 2009,
    classification: "QA76.6",
    copies: 15,
    available: 8,
    status: "active",
  },
  {
    id: "2",
    title: "Чистий код",
    author: "Роберт К. Мартін",
    isbn: "978-0-13-235088-4",
    publicationType: "Книга",
    language: "Англійська",
    year: 2008,
    classification: "QA76.76",
    copies: 10,
    available: 3,
    status: "active",
  },
  {
    id: "3",
    title: "Шаблони проектування",
    author: "Еріх Гамма та ін.",
    isbn: "978-0-201-63361-0",
    publicationType: "Книга",
    language: "Англійська",
    year: 1994,
    classification: "QA76.64",
    copies: 8,
    available: 0,
    status: "restricted",
  },
  {
    id: "4",
    title: "Прагматичний програміст",
    author: "Девід Томас, Ендрю Хант",
    isbn: "978-0-13-595705-9",
    publicationType: "Книга",
    language: "Англійська",
    year: 2019,
    classification: "QA76.6",
    copies: 12,
    available: 5,
    status: "active",
  },
  {
    id: "5",
    title: "Структура та інтерпретація комп'ютерних програм",
    author: "Гарольд Абельсон, Джеральд Джей Сассман",
    isbn: "978-0-262-51087-5",
    publicationType: "Книга",
    language: "Англійська",
    year: 1996,
    classification: "QA76.6",
    copies: 6,
    available: 2,
    status: "active",
  },
  {
    id: "6",
    title: "Штучний інтелект: сучасний підхід",
    author: "Стюарт Рассел, Пітер Норвіг",
    isbn: "978-0-13-604259-4",
    publicationType: "Книга",
    language: "Англійська",
    year: 2020,
    classification: "Q335",
    copies: 20,
    available: 12,
    status: "active",
  },
]

const statusLabels = {
  active: "Активний",
  restricted: "Обмежений",
  archived: "Архівний",
}

export function CatalogingContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all")
  const [expandedRow, setExpandedRow] = useState<string | null>(null)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [selectedBook, setSelectedBook] = useState<BookRecord | null>(null)

  const filteredBooks = mockBooks.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery)
    const matchesType = selectedType === "all" || book.publicationType === selectedType
    const matchesLanguage = selectedLanguage === "all" || book.language === selectedLanguage
    return matchesSearch && matchesType && matchesLanguage
  })

  const handleEdit = (book: BookRecord) => {
    setSelectedBook(book)
    setEditDialogOpen(true)
  }

  const toggleRowExpansion = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Каталогізація</h1>
          <p className="text-muted-foreground">
            Управління бібліографічними записами та інвентарем примірників
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Експорт
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Додати запис
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Новий бібліографічний запис</DialogTitle>
                <DialogDescription>
                  Створіть новий запис каталогу з метаданими та класифікацією
                </DialogDescription>
              </DialogHeader>
              <BookEditForm />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Бібліографічні записи</CardTitle>
              <CardDescription>
                Знайдено {filteredBooks.length} записів
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col gap-4 mb-6 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Пошук за назвою, автором або ISBN..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-[150px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Тип" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Усі типи</SelectItem>
                  <SelectItem value="Книга">Книга</SelectItem>
                  <SelectItem value="Журнал">Журнал</SelectItem>
                  <SelectItem value="Дисертація">Дисертація</SelectItem>
                  <SelectItem value="Періодика">Періодика</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Мова" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Усі мови</SelectItem>
                  <SelectItem value="Українська">Українська</SelectItem>
                  <SelectItem value="Англійська">Англійська</SelectItem>
                  <SelectItem value="Німецька">Німецька</SelectItem>
                  <SelectItem value="Французька">Французька</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Data Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40px]"></TableHead>
                  <TableHead>Назва</TableHead>
                  <TableHead>Автор</TableHead>
                  <TableHead>ISBN</TableHead>
                  <TableHead>Класифікація</TableHead>
                  <TableHead>Примірники</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBooks.map((book) => (
                   <React.Fragment key={book.id}>
                    <TableRow key={book.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => toggleRowExpansion(book.id)}
                        >
                          {expandedRow === book.id ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </Button>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{book.title}</span>
                        </div>
                      </TableCell>
                      <TableCell>{book.author}</TableCell>
                      <TableCell className="font-mono text-sm">{book.isbn}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{book.classification}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className="text-success font-medium">{book.available}</span>
                        <span className="text-muted-foreground">/{book.copies}</span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            book.status === "active"
                              ? "default"
                              : book.status === "restricted"
                                ? "secondary"
                                : "outline"
                          }
                          className={
                            book.status === "active"
                              ? "bg-success text-success-foreground"
                              : ""
                          }
                        >
                          {statusLabels[book.status]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => toggleRowExpansion(book.id)}>
                              <Eye className="mr-2 h-4 w-4" />
                              Переглянути примірники
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(book)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Редагувати запис
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                    {expandedRow === book.id && (
                      <TableRow>
                        <TableCell colSpan={8} className="bg-muted/30 p-0">
                          <ItemManagement bookId={book.id} bookTitle={book.title} />
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Редагування бібліографічного запису</DialogTitle>
            <DialogDescription>
              Оновіть метадані та класифікацію запису каталогу
            </DialogDescription>
          </DialogHeader>
          {selectedBook && <BookEditForm book={selectedBook} />}
        </DialogContent>
      </Dialog>
    </div>
  )
}
