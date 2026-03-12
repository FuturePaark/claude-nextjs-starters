import Link from "next/link"
import {
  Zap,
  Shield,
  Palette,
  Code2,
  Moon,
  Smartphone,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

const features = [
  {
    icon: Zap,
    title: "빠른 성능",
    description: "Next.js 16 App Router와 React 19로 최적화된 성능을 제공합니다.",
  },
  {
    icon: Shield,
    title: "타입 안전성",
    description: "TypeScript와 Zod로 런타임과 컴파일 타임 모두에서 타입을 검증합니다.",
  },
  {
    icon: Palette,
    title: "아름다운 UI",
    description: "shadcn/ui와 Tailwind CSS로 커스터마이징 가능한 디자인 시스템을 제공합니다.",
  },
  {
    icon: Code2,
    title: "개발자 경험",
    description: "ESLint, TypeScript 등 검증된 도구로 쾌적한 개발 환경을 구축합니다.",
  },
  {
    icon: Moon,
    title: "다크 모드",
    description: "next-themes로 시스템 설정을 따르는 다크/라이트 모드를 지원합니다.",
  },
  {
    icon: Smartphone,
    title: "반응형 디자인",
    description: "모바일부터 데스크탑까지 모든 화면 크기에 최적화된 레이아웃입니다.",
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero 섹션 */}
        <section className="container mx-auto px-4 py-24 text-center">
          <Badge variant="secondary" className="mb-6 text-sm">
            ✨ 새 버전 출시
          </Badge>
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            모던 웹 개발을 위한
            <br />
            <span className="text-primary">완벽한 스타터킷</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Next.js 16, TypeScript, shadcn/ui, Tailwind CSS로 구성된 프로덕션 레디
            스타터킷입니다. 바퀴를 재발명하지 않고 즉시 개발을 시작하세요.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <Link href="/dashboard">대시보드 보기</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">로그인</Link>
            </Button>
          </div>
        </section>

        {/* Features 섹션 */}
        <section id="features" className="container mx-auto px-4 py-16">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">핵심 기능</h2>
            <p className="text-muted-foreground">
              생산성을 높이는 검증된 라이브러리와 패턴들
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/50 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 문서 섹션 */}
        <section id="docs" className="container mx-auto px-4 py-16">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">빠른 시작</h2>
            <p className="text-muted-foreground">
              5분 안에 개발 환경을 구성하고 바로 시작하세요.
            </p>
          </div>
          <div className="mx-auto max-w-3xl space-y-4">
            {[
              { step: "01", title: "저장소 클론", code: "git clone https://github.com/your-org/starter-kit.git" },
              { step: "02", title: "의존성 설치", code: "npm install" },
              { step: "03", title: "개발 서버 실행", code: "npm run dev" },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 rounded-lg border p-5">
                <span className="shrink-0 text-sm font-bold text-primary">{item.step}</span>
                <div>
                  <p className="mb-2 font-medium">{item.title}</p>
                  <code className="rounded bg-muted px-3 py-1.5 text-sm font-mono">
                    {item.code}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA 섹션 */}
        <section className="bg-primary py-16 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              지금 바로 시작하세요
            </h2>
            <p className="mb-8 text-primary-foreground/80">
              설정 없이 즉시 사용 가능한 스타터킷으로 개발을 시작하세요.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">무료로 시작하기</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link href="#docs">문서 보기</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
