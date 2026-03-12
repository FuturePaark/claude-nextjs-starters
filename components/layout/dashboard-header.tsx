"use client"

import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SearchInput } from "@/components/forms/search-input"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { MobileSidebar } from "@/components/layout/sidebar"

// 대시보드 상단바 (모바일 메뉴 + SearchInput + Bell + Avatar + DropdownMenu)
export function DashboardHeader() {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-4">
      {/* 모바일 햄버거 버튼 */}
      <div className="md:hidden">
        <MobileSidebar />
      </div>

      {/* 검색 */}
      <div className="flex-1 md:max-w-xs">
        <SearchInput placeholder="검색..." />
      </div>

      {/* 우측 액션 */}
      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />

        {/* 알림 버튼 */}
        <Button variant="ghost" size="icon" aria-label="알림">
          <Bell className="h-4 w-4" />
        </Button>

        {/* 사용자 드롭다운 */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full" aria-label="사용자 메뉴">
              <Avatar className="h-8 w-8">
                <AvatarImage src="" alt="사용자 아바타" />
                <AvatarFallback>홍</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>내 계정</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>프로필</DropdownMenuItem>
            <DropdownMenuItem>설정</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              로그아웃
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
