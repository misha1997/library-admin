"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Save, X } from "lucide-react"

interface BookEditFormProps {
  book?: {
    id: string
    title: string
    author: string
    isbn: string
    publicationType: string
    language: string
    year: number
    classification: string
  }
}

export function BookEditForm({ book }: BookEditFormProps) {
  const [formData, setFormData] = useState({
    title: book?.title || "",
    author: book?.author || "",
    isbn: book?.isbn || "",
    publicationType: book?.publicationType || "",
    language: book?.language || "",
    year: book?.year?.toString() || "",
    classification: book?.classification || "",
    classificationSystem: "LCC",
    publisher: "",
    edition: "",
    pages: "",
    subject: "",
    series: "",
    notes: "",
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Основна інформація
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="title">Назва *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="Введіть назву книги"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="author">Автор(и) *</Label>
            <Input
              id="author"
              value={formData.author}
              onChange={(e) => handleChange("author", e.target.value)}
              placeholder="Введіть ім'я автора(ів)"
              required
            />
          </div>
          <div>
            <Label htmlFor="isbn">ISBN</Label>
            <Input
              id="isbn"
              value={formData.isbn}
              onChange={(e) => handleChange("isbn", e.target.value)}
              placeholder="978-0-000-00000-0"
            />
          </div>
          <div>
            <Label htmlFor="publicationType">Тип видання *</Label>
            <Select
              value={formData.publicationType}
              onValueChange={(value) => handleChange("publicationType", value)}
            >
              <SelectTrigger id="publicationType">
                <SelectValue placeholder="Оберіть тип" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Книга">Книга</SelectItem>
                <SelectItem value="Журнал">Журнал</SelectItem>
                <SelectItem value="Дисертація">Дисертація</SelectItem>
                <SelectItem value="Періодика">Періодика</SelectItem>
                <SelectItem value="Електронна книга">Електронна книга</SelectItem>
                <SelectItem value="Аудіо">Аудіо</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="language">Мова *</Label>
            <Select
              value={formData.language}
              onValueChange={(value) => handleChange("language", value)}
            >
              <SelectTrigger id="language">
                <SelectValue placeholder="Оберіть мову" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Українська">Українська</SelectItem>
                <SelectItem value="Англійська">Англійська</SelectItem>
                <SelectItem value="Німецька">Німецька</SelectItem>
                <SelectItem value="Французька">Французька</SelectItem>
                <SelectItem value="Китайська">Китайська</SelectItem>
                <SelectItem value="Японська">Японська</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="year">Рік видання</Label>
            <Input
              id="year"
              type="number"
              value={formData.year}
              onChange={(e) => handleChange("year", e.target.value)}
              placeholder="РРРР"
              min="1000"
              max="2099"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Classification */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Класифікація
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="classificationSystem">Система класифікації</Label>
            <Select
              value={formData.classificationSystem}
              onValueChange={(value) => handleChange("classificationSystem", value)}
            >
              <SelectTrigger id="classificationSystem">
                <SelectValue placeholder="Оберіть систему" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="LCC">Бібліотека Конгресу (LCC)</SelectItem>
                <SelectItem value="DDC">Десяткова Дьюї (DDC)</SelectItem>
                <SelectItem value="UDC">Універсальна десяткова (УДК)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="classification">Шифр зберігання *</Label>
            <Input
              id="classification"
              value={formData.classification}
              onChange={(e) => handleChange("classification", e.target.value)}
              placeholder="напр., QA76.6"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="subject">Предметні рубрики</Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => handleChange("subject", e.target.value)}
              placeholder="Введіть предметні рубрики через крапку з комою"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Publication Details */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Деталі видання
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="publisher">Видавництво</Label>
            <Input
              id="publisher"
              value={formData.publisher}
              onChange={(e) => handleChange("publisher", e.target.value)}
              placeholder="Введіть назву видавництва"
            />
          </div>
          <div>
            <Label htmlFor="edition">Видання</Label>
            <Input
              id="edition"
              value={formData.edition}
              onChange={(e) => handleChange("edition", e.target.value)}
              placeholder="напр., 3-тє видання"
            />
          </div>
          <div>
            <Label htmlFor="pages">Сторінки</Label>
            <Input
              id="pages"
              type="number"
              value={formData.pages}
              onChange={(e) => handleChange("pages", e.target.value)}
              placeholder="Кількість сторінок"
            />
          </div>
          <div>
            <Label htmlFor="series">Серія</Label>
            <Input
              id="series"
              value={formData.series}
              onChange={(e) => handleChange("series", e.target.value)}
              placeholder="Введіть назву серії, якщо є"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Notes */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Додаткові примітки
        </h3>
        <div>
          <Label htmlFor="notes">Примітки</Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleChange("notes", e.target.value)}
            placeholder="Введіть додаткові примітки або коментарі"
            rows={3}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline">
          <X className="mr-2 h-4 w-4" />
          Скасувати
        </Button>
        <Button type="submit">
          <Save className="mr-2 h-4 w-4" />
          {book ? "Оновити запис" : "Створити запис"}
        </Button>
      </div>
    </form>
  )
}
