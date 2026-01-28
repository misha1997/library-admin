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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Search,
  User,
  BookOpen,
  Calendar,
  RotateCcw,
  Plus,
  AlertTriangle,
  CheckCircle,
} from "lucide-react"

interface BorrowedBook {
  id: string
  title: string
  barcode: string
  dueDate: string
  isOverdue: boolean
  daysOverdue?: number
}

interface Patron {
  id: string
  name: string
  cardNumber: string
  email: string
  status: "active" | "suspended" | "expired"
  borrowedCount: number
  maxBorrow: number
  hasDebts: boolean
  borrowedBooks: BorrowedBook[]
}

const mockPatron: Patron = {
  id: "1",
  name: "Михайло Петренко",
  cardNumber: "LIB-2024-1001",
  email: "m.petrenko@university.edu",
  status: "active",
  borrowedCount: 3,
  maxBorrow: 5,
  hasDebts: false,
  borrowedBooks: [
    {
      id: "1",
      title: "Чистий код",
      barcode: "LIB-2024-002001",
      dueDate: "2024-01-25",
      isOverdue: false,
    },
    {
      id: "2",
      title: "Шаблони проектування",
      barcode: "LIB-2024-003001",
      dueDate: "2024-01-18",
      isOverdue: true,
      daysOverdue: 7,
    },
    {
      id: "3",
      title: "Прагматичний програміст",
      barcode: "LIB-2024-004001",
      dueDate: "2024-01-28",
      isOverdue: false,
    },
  ],
}

const statusLabels = {
  active: "Активний",
  suspended: "Призупинено",
  expired: "Закінчився",
}

export function CheckOutPanel() {
  const [patronSearch, setPatronSearch] = useState("")
  const [bookBarcode, setBookBarcode] = useState("")
  const [selectedPatron, setSelectedPatron] = useState<Patron | null>(null)
  const [isSearching, setIsSearching] = useState(false)

  const handlePatronSearch = () => {
    setIsSearching(true)
    // Simulate API call
    setTimeout(() => {
      setSelectedPatron(mockPatron)
      setIsSearching(false)
    }, 500)
  }

  const handleCheckout = () => {
    if (bookBarcode && selectedPatron) {
      // Handle checkout logic
      console.log("Checking out:", bookBarcode, "for patron:", selectedPatron.id)
      setBookBarcode("")
    }
  }

  const handleReturn = (bookId: string) => {
    console.log("Returning book:", bookId)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left Panel - Patron Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Пошук читача
          </CardTitle>
          <CardDescription>
            Відскануйте або введіть номер читацького квитка
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Номер квитка або прізвище..."
                className="pl-9"
                value={patronSearch}
                onChange={(e) => setPatronSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handlePatronSearch()}
              />
            </div>
            <Button onClick={handlePatronSearch} disabled={isSearching}>
              {isSearching ? "Пошук..." : "Знайти"}
            </Button>
          </div>

          {selectedPatron && (
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-lg border bg-muted/30">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {selectedPatron.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{selectedPatron.name}</h4>
                    <Badge
                      variant={selectedPatron.status === "active" ? "default" : "destructive"}
                      className={
                        selectedPatron.status === "active"
                          ? "bg-success text-success-foreground"
                          : ""
                      }
                    >
                      {statusLabels[selectedPatron.status]}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground font-mono">
                    {selectedPatron.cardNumber}
                  </p>
                  <p className="text-sm text-muted-foreground">{selectedPatron.email}</p>
                  <div className="flex items-center gap-4 pt-2">
                    <div className="text-sm">
                      <span className="text-muted-foreground">На руках: </span>
                      <span
                        className={`font-medium ${
                          selectedPatron.borrowedCount >= selectedPatron.maxBorrow
                            ? "text-destructive"
                            : ""
                        }`}
                      >
                        {selectedPatron.borrowedCount}/{selectedPatron.maxBorrow}
                      </span>
                    </div>
                    {selectedPatron.hasDebts && (
                      <Badge variant="destructive" className="text-xs">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Є борги
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Check-out New Book */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Видати книгу</h4>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <BookOpen className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Відскануйте штрих-код книги..."
                      className="pl-9"
                      value={bookBarcode}
                      onChange={(e) => setBookBarcode(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleCheckout()}
                    />
                  </div>
                  <Button
                    onClick={handleCheckout}
                    disabled={
                      !bookBarcode ||
                      selectedPatron.borrowedCount >= selectedPatron.maxBorrow ||
                      selectedPatron.status !== "active"
                    }
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Видати
                  </Button>
                </div>
                {selectedPatron.borrowedCount >= selectedPatron.maxBorrow && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    Читач досяг максимального ліміту видач
                  </p>
                )}
              </div>
            </div>
          )}

          {!selectedPatron && !isSearching && (
            <div className="text-center py-8 text-muted-foreground">
              <User className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Знайдіть читача для початку роботи</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Right Panel - Borrowed Books */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Книги на руках
          </CardTitle>
          <CardDescription>
            {selectedPatron
              ? `${selectedPatron.borrowedCount} видань на руках`
              : "Оберіть читача для перегляду виданих книг"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {selectedPatron ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Назва</TableHead>
                    <TableHead>Термін повернення</TableHead>
                    <TableHead>Статус</TableHead>
                    <TableHead className="w-[100px]">Дія</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selectedPatron.borrowedBooks.map((book) => (
                    <TableRow key={book.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{book.title}</p>
                          <p className="text-xs text-muted-foreground font-mono">{book.barcode}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className={book.isOverdue ? "text-destructive" : ""}>
                            {book.dueDate}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {book.isOverdue ? (
                          <Badge variant="destructive">
                            {book.daysOverdue} днів прострочено
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-success/10 text-success border-success/30">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Вчасно
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <RotateCcw className="mr-1 h-3 w-3" />
                              Повернути
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Підтвердження повернення</AlertDialogTitle>
                              <AlertDialogDescription>
                                Повернути &quot;{book.title}&quot; (Штрих-код: {book.barcode})?
                                {book.isOverdue && (
                                  <span className="block mt-2 text-destructive">
                                    Примітка: Ця книга прострочена на {book.daysOverdue} днів. Може
                                    застосовуватися штраф.
                                  </span>
                                )}
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Скасувати</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleReturn(book.id)}>
                                Підтвердити повернення
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Читача не обрано</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
