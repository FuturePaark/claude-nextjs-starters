import Link from "next/link"
import { Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/common/theme-toggle"

// 랜딩 페이지 헤더 (Server Component)
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Zap className="h-5 w-5 text-primary" />
          <span>스타터킷</span>
        </Link>

        {/* 네비게이션 */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link
            href="/#features"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            기능
          </Link>
          <Link
            href="/examples"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            예제
          </Link>
          <Link
            href="/#docs"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            문서
          </Link>
        </nav>

        {/* 우측 액션 */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" asChild>
            <Link href="/login">로그인</Link>
          </Button>
          <Button asChild>
            <Link href="/register">시작하기</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
