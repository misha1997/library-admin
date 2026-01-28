"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Pencil, Trash2 } from "lucide-react"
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

interface ItemManagementProps {
  bookId: string
  bookTitle: string
}

type ItemStatus = "Доступний" | "Видано" | "Ремонт" | "Втрачено" | "Заброньовано"

interface BookItem {
  id: string
  barcode: string
  inventoryNumber: string
  status: ItemStatus
  shelfLocation: string
  condition: string
  lastCheckedOut?: string
}

const mockItems: Record<string, BookItem[]> = {
  "1": [
    {
      id: "1-1",
      barcode: "LIB-2024-001001",
      inventoryNumber: "INV-45892",
      status: "Доступний",
      shelfLocation: "A-12-3",
      condition: "Добрий",
    },
    {
      id: "1-2",
      barcode: "LIB-2024-001002",
      inventoryNumber: "INV-45893",
      status: "Видано",
      shelfLocation: "A-12-3",
      condition: "Добрий",
      lastCheckedOut: "2024-01-15",
    },
    {
      id: "1-3",
      barcode: "LIB-2024-001003",
      inventoryNumber: "INV-45894",
      status: "Ремонт",
      shelfLocation: "A-12-3",
      condition: "Пошкоджений",
    },
    {
      id: "1-4",
      barcode: "LIB-2024-001004",
      inventoryNumber: "INV-45895",
      status: "Доступний",
      shelfLocation: "A-12-4",
      condition: "Добрий",
    },
  ],
  "2": [
    {
      id: "2-1",
      barcode: "LIB-2024-002001",
      inventoryNumber: "INV-45896",
      status: "Доступний",
      shelfLocation: "B-08-1",
      condition: "Відмінний",
    },
    {
      id: "2-2",
      barcode: "LIB-2024-002002",
      inventoryNumber: "INV-45897",
      status: "Видано",
      shelfLocation: "B-08-1",
      condition: "Добрий",
      lastCheckedOut: "2024-01-18",
    },
    {
      id: "2-3",
      barcode: "LIB-2024-002003",
      inventoryNumber: "INV-45898",
      status: "Заброньовано",
      shelfLocation: "B-08-2",
      condition: "Добрий",
    },
  ],
  "3": [
    {
      id: "3-1",
      barcode: "LIB-2024-003001",
      inventoryNumber: "INV-45899",
      status: "Видано",
      shelfLocation: "C-05-2",
      condition: "Добрий",
      lastCheckedOut: "2024-01-10",
    },
    {
      id: "3-2",
      barcode: "LIB-2024-003002",
      inventoryNumber: "INV-45900",
      status: "Видано",
      shelfLocation: "C-05-2",
      condition: "Задовільний",
      lastCheckedOut: "2024-01-12",
    },
  ],
}

const getStatusBadgeVariant = (status: ItemStatus) => {
  switch (status) {
    case "Доступний":
      return "default"
    case "Видано":
      return "secondary"
    case "Заброньовано":
      return "outline"
    case "Ремонт":
      return "destructive"
    case "Втрачено":
      return "destructive"
    default:
      return "outline"
  }
}

const getStatusClassName = (status: ItemStatus) => {
  if (status === "Доступний") {
    return "bg-success text-success-foreground"
  }
  if (status === "Заброньовано") {
    return "bg-warning text-warning-foreground"
  }
  return ""
}

export function ItemManagement({ bookId, bookTitle }: ItemManagementProps) {
  const items = mockItems[bookId] || []

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold">Примірники</h4>
          <p className="text-xs text-muted-foreground">
            {items.length} примірників &quot;{bookTitle}&quot;
          </p>
        </div>
        <Button size="sm" variant="outline">
          <Plus className="mr-2 h-3 w-3" />
          Додати примірник
        </Button>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Штрих-код</TableHead>
              <TableHead>Інв. номер</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Розташування</TableHead>
              <TableHead>Стан</TableHead>
              <TableHead className="w-[100px]">Дії</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-mono text-sm">{item.barcode}</TableCell>
                <TableCell className="font-mono text-sm">{item.inventoryNumber}</TableCell>
                <TableCell>
                  <Badge
                    variant={getStatusBadgeVariant(item.status)}
                    className={getStatusClassName(item.status)}
                  >
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell>{item.shelfLocation}</TableCell>
                <TableCell>
                  <span
                    className={
                      item.condition === "Пошкоджений" || item.condition === "Задовільний"
                        ? "text-warning"
                        : ""
                    }
                  >
                    {item.condition}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <Pencil className="h-3 w-3" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Списання примірника</AlertDialogTitle>
                          <AlertDialogDescription>
                            Ви впевнені, що хочете списати примірник {item.barcode}? Ця дія
                            потребує належного дозволу та буде зафіксована в журналі аудиту.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Скасувати</AlertDialogCancel>
                          <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            Списати
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                  Примірники для цього запису не знайдено
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
