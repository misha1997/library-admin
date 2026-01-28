"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  BookPlus,
  RotateCcw,
  Package,
  TrendingUp,
} from "lucide-react"

const stats = [
  {
    title: "Видано сьогодні",
    value: "47",
    change: "+12%",
    trend: "up",
    icon: BookOpen,
    description: "порівняно з учора",
  },
  {
    title: "Замовлень у черзі",
    value: "23",
    change: "+5",
    trend: "up",
    icon: Clock,
    description: "нових з 9:00",
  },
  {
    title: "Критичні прострочення",
    value: "8",
    change: "-3",
    trend: "down",
    icon: AlertTriangle,
    description: "порівняно з минулим тижнем",
    urgent: true,
  },
  {
    title: "Нові надходження",
    value: "156",
    change: "+24",
    trend: "up",
    icon: Package,
    description: "цього місяця",
  },
]

const recentActivity = [
  {
    id: 1,
    type: "return",
    title: "Книгу повернено",
    description: '"Великий Гетсбі" повернено М. Джонсон',
    time: "2 хв тому",
    icon: RotateCcw,
  },
  {
    id: 2,
    type: "checkout",
    title: "Книгу видано",
    description: '"Чистий код" видано А. Вільямсу',
    time: "5 хв тому",
    icon: BookOpen,
  },
  {
    id: 3,
    type: "acquisition",
    title: "Нове надходження",
    description: '15 примірників "Вступ до алгоритмів" додано',
    time: "12 хв тому",
    icon: BookPlus,
  },
  {
    id: 4,
    type: "return",
    title: "Книгу повернено",
    description: '"Шаблони проектування" повернено Дж. Сміт',
    time: "18 хв тому",
    icon: RotateCcw,
  },
  {
    id: 5,
    type: "checkout",
    title: "Книгу видано",
    description: '"JavaScript: кращі практики" видано К. Браун',
    time: "25 хв тому",
    icon: BookOpen,
  },
  {
    id: 6,
    type: "acquisition",
    title: "Нове надходження",
    description: '8 примірників "Системне проектування" додано',
    time: "32 хв тому",
    icon: BookPlus,
  },
]

const quickStats = [
  { label: "Загальний фонд", value: "45 892" },
  { label: "Активних читачів", value: "3 241" },
  { label: "На руках", value: "1 847" },
  { label: "Бронювань", value: "312" },
]

export function DashboardContent() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Головна панель</h1>
          <p className="text-muted-foreground">
            Ласкаво просимо. Ось огляд вашої бібліотеки.
          </p>
        </div>
        <Button>
          <BookPlus className="mr-2 h-4 w-4" />
          Швидка видача
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className={stat.urgent ? "border-destructive/50" : ""}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon
                className={`h-4 w-4 ${stat.urgent ? "text-destructive" : "text-muted-foreground"}`}
              />
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className={`text-2xl font-bold ${stat.urgent ? "text-destructive" : ""}`}>
                  {stat.value}
                </span>
                <span
                  className={`flex items-center text-xs font-medium ${
                    stat.trend === "up"
                      ? stat.urgent
                        ? "text-destructive"
                        : "text-success"
                      : "text-success"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {stat.change}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Activity Feed */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Остання активність</CardTitle>
                <CardDescription>Останні операції та записи</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                Переглянути все
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      activity.type === "return"
                        ? "bg-success/10 text-success"
                        : activity.type === "checkout"
                          ? "bg-primary/10 text-primary"
                          : "bg-warning/10 text-warning"
                    }`}
                  >
                    <activity.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{activity.title}</p>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Огляд бібліотеки
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {quickStats.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                    <span className="text-sm font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Очікують дії</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Сповіщень про прострочення</span>
                <Badge variant="destructive">12</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Замовлень для видачі</span>
                <Badge variant="secondary">8</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Примірників на ремонті</span>
                <Badge variant="outline">5</Badge>
              </div>
              <Button variant="outline" className="w-full mt-2 bg-transparent" size="sm">
                Переглянути всі завдання
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
