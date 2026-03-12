import { TrendingUp, Users, Eye, MousePointerClick } from "lucide-react"
import { PageHeader } from "@/components/common/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const stats = [
  {
    title: "총 페이지뷰",
    value: "124.5K",
    description: "전월 대비",
    icon: Eye,
    trend: { value: 18, isPositive: true },
  },
  {
    title: "순 방문자",
    value: "38.2K",
    description: "전월 대비",
    icon: Users,
    trend: { value: 11, isPositive: true },
  },
  {
    title: "평균 세션 시간",
    value: "4분 32초",
    description: "전월 대비",
    icon: TrendingUp,
    trend: { value: 5, isPositive: true },
  },
  {
    title: "이탈률",
    value: "42.3%",
    description: "전월 대비",
    icon: MousePointerClick,
    trend: { value: 3, isPositive: false },
  },
]

// 상위 페이지 목업 데이터
const topPages = [
  { path: "/", title: "홈", views: "42,310", change: "+12%" },
  { path: "/dashboard", title: "대시보드", views: "28,140", change: "+8%" },
  { path: "/login", title: "로그인", views: "19,870", change: "+21%" },
  { path: "/register", title: "회원가입", views: "14,230", change: "+15%" },
  { path: "/dashboard/users", title: "사용자 관리", views: "9,450", change: "-3%" },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="분석"
        description="트래픽 및 사용자 행동 데이터를 확인합니다."
        breadcrumbs={[
          { label: "대시보드", href: "/dashboard" },
          { label: "분석" },
        ]}
      />

      {/* 통계 카드 그리드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 상위 페이지 */}
      <Card>
        <CardHeader>
          <CardTitle>상위 페이지</CardTitle>
          <CardDescription>이번 달 가장 많이 방문된 페이지입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topPages.map((page, index) => (
              <div
                key={page.path}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 text-sm font-bold text-muted-foreground">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{page.title}</p>
                    <p className="text-xs text-muted-foreground">{page.path}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">{page.views}</span>
                  <Badge
                    variant="secondary"
                    className={
                      page.change.startsWith("+")
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                        : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    }
                  >
                    {page.change}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
