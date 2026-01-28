"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  BookOpen,
  Library,
  ArrowRightLeft,
  Users,
  FileBarChart,
  Package,
  BookMarked,
  ScanLine,
  Upload,
  Database,
  Activity,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const navigationItems = [
  {
    title: "Огляд",
    items: [
      {
        title: "Головна панель",
        href: "/",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Колекції",
    items: [
      {
        title: "Каталогізація",
        href: "/cataloging",
        icon: BookOpen,
      },
      {
        title: "Управління фондами",
        href: "/stock",
        icon: Package,
      },
    ],
  },
  {
    title: "Послуги",
    items: [
      {
        title: "Обіг",
        href: "/circulation",
        icon: ArrowRightLeft,
      },
      {
        title: "Читачі",
        href: "/patrons",
        icon: Users,
      },
    ],
  },
  {
    title: "Аналітика",
    items: [
      {
        title: "Звітність",
        href: "/reporting",
        icon: FileBarChart,
      },
    ],
  },
  {
    title: "Цифрова лабораторія",
    items: [
      {
        title: "Черга завдань",
        href: "/digital-lab",
        icon: ScanLine,
      },
      {
        title: "Центр завантаження",
        href: "/digital-lab/upload",
        icon: Upload,
      },
      {
        title: "Репозиторій",
        href: "/digital-lab/repository",
        icon: Database,
      },
      {
        title: "Журнал обробки",
        href: "/digital-lab/logs",
        icon: Activity,
      },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
            <BookMarked className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-sidebar-foreground">АЛІС</span>
            <span className="text-xs text-sidebar-foreground/60">Бібліотечна система</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2 py-4">
        {navigationItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel className="text-sidebar-foreground/50 text-xs uppercase tracking-wider px-2">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className="h-10"
                      >
                        <Link href={item.href}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground text-xs">
              ББ
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-sidebar-foreground">Бібліотекар</span>
            <span className="text-xs text-sidebar-foreground/60">librarian@alis.edu</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
