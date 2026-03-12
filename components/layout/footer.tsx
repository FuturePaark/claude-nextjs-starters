import Link from "next/link"
import { Zap } from "lucide-react"
import { Separator } from "@/components/ui/separator"

// 랜딩 페이지 푸터
export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* 브랜드 */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <Zap className="h-5 w-5 text-primary" />
              <span>스타터킷</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Next.js 16 기반 모던 웹 애플리케이션 스타터킷
            </p>
          </div>

          {/* 제품 링크 */}
          <div>
            <h4 className="mb-3 text-sm font-semibold">제품</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#features" className="hover:text-foreground transition-colors">기능</Link></li>
              <li><Link href="#pricing" className="hover:text-foreground transition-colors">가격</Link></li>
              <li><Link href="#changelog" className="hover:text-foreground transition-colors">변경 이력</Link></li>
            </ul>
          </div>

          {/* 리소스 링크 */}
          <div>
            <h4 className="mb-3 text-sm font-semibold">리소스</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#docs" className="hover:text-foreground transition-colors">문서</Link></li>
              <li><Link href="#blog" className="hover:text-foreground transition-colors">블로그</Link></li>
              <li><Link href="#support" className="hover:text-foreground transition-colors">지원</Link></li>
            </ul>
          </div>

          {/* 법적 링크 */}
          <div>
            <h4 className="mb-3 text-sm font-semibold">법적 고지</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#privacy" className="hover:text-foreground transition-colors">개인정보처리방침</Link></li>
              <li><Link href="#terms" className="hover:text-foreground transition-colors">이용약관</Link></li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} 스타터킷. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
