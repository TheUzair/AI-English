"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  HomeIcon,
  BookOpenIcon,
  MicrophoneIcon,
  ChatBubbleBottomCenterTextIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  UserCircleIcon,
  VideoCameraIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon },
  { name: "AI Tutor", href: "/dashboard/tutor", icon: VideoCameraIcon },
  { name: "Grammar", href: "/dashboard/grammar", icon: ChatBubbleBottomCenterTextIcon },
  { name: "Pronunciation", href: "/dashboard/pronunciation", icon: MicrophoneIcon },
  { name: "Vocabulary", href: "/dashboard/vocabulary", icon: BookOpenIcon },
  { name: "Lessons", href: "/dashboard/lessons", icon: AcademicCapIcon },
  { name: "Progress", href: "/dashboard/progress", icon: ChartBarIcon },
  { name: "Settings", href: "/dashboard/settings", icon: Cog6ToothIcon },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col border-r border-border bg-muted/30">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link href="/dashboard" className="flex items-center">
          <span className="text-xl font-bold gradient-text">AI English</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-semibold transition-all",
                isActive
                  ? "bg-gradient-primary text-white shadow-md"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 shrink-0 transition-colors",
                  isActive ? "text-white" : "text-muted-foreground group-hover:text-foreground"
                )}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* User profile */}
      <div className="border-t border-border p-4">
        <Link
          href="/dashboard/profile"
          className="flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <UserCircleIcon className="h-8 w-8" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">John Doe</span>
            <span className="text-xs text-muted-foreground">View profile</span>
          </div>
        </Link>
      </div>
    </div>
  )
}
