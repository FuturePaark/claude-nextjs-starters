import { Users, Eye, DollarSign, TrendingUp } from "lucide-react"
import { PageHeader } from "@/components/common/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatRelative } from "@/lib/format"

const stats = [
  {
    title: "총 사용자",
    value: "2,350",
    description: "전월 대비",
    icon: Users,
    trend: { value: 12, isPositive: true },
  },
  {
    title: "월간 방문",
    value: "18.2K",
    description: "전월 대비",
    icon: Eye,
    trend: { value: 8, isPositive: true },
  },
  {
    title: "월간 수익",
    value: "₩4.2M",
    description: "전월 대비",
    icon: DollarSign,
    trend: { value: 15, isPositive: true },
  },
  {
    title: "전환율",
    value: "3.2%",
    description: "전월 대비",
    icon: TrendingUp,
    trend: { value: 2, isPositive: false },
  },
]

const recentActivities = [
  { user: "김철수", action: "새 프로젝트 생성", time: new Date(Date.now() - 5 * 60 * 1000) },
  { user: "이영희", action: "파일 업로드 완료", time: new Date(Date.now() - 30 * 60 * 1000) },
  { user: "박민준", action: "팀원 초대", time: new Date(Date.now() - 2 * 60 * 60 * 1000) },
  { user: "최지혜", action: "계정 설정 변경", time: new Date(Date.now() - 5 * 60 * 60 * 1000) },
  { user: "정도현", action: "보고서 다운로드", time: new Date(Date.now() - 24 * 60 * 60 * 1000) },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="대시보드"
        description="현황 개요"
        breadcrumbs={[{ label: "홈", href: "/" }, { label: "대시보드" }]}
      />

      {/* 통계 카드 그리드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 탭 섹션 */}
      <Tabs defaultValue="activities">
        <TabsList>
          <TabsTrigger value="activities">최근 활동</TabsTrigger>
          <TabsTrigger value="metrics">주요 지표</TabsTrigger>
        </TabsList>

        <TabsContent value="activities">
          <Card>
            <CardHeader>
              <CardTitle>최근 활동</CardTitle>
              <CardDescription>최근 사용자 활동 목록입니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium">{activity.user}</p>
                      <p className="text-xs text-muted-foreground">{activity.action}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {formatRelative(activity.time)}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="metrics">
          <Card>
            <CardHeader>
              <CardTitle>주요 지표</CardTitle>
              <CardDescription>핵심 성과 지표 요약입니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "평균 세션 시간", value: "4분 32초" },
                  { label: "이탈률", value: "42.3%" },
                  { label: "페이지뷰/세션", value: "3.8" },
                  { label: "신규 방문자 비율", value: "58.2%" },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-lg bg-muted/50 p-4">
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="mt-1 text-xl font-bold">{metric.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
