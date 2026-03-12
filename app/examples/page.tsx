"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Download,
  Mail,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Info,
  Terminal,
  Bell,
  User,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react"
import { toast } from "sonner"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { PasswordInput } from "@/components/forms/password-input"
import { SearchInput } from "@/components/forms/search-input"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"

// 목차 섹션 정의
const sections = [
  { id: "buttons", label: "버튼" },
  { id: "badges", label: "뱃지" },
  { id: "cards", label: "카드" },
  { id: "alerts", label: "알림" },
  { id: "forms", label: "폼" },
  { id: "dialog", label: "다이얼로그" },
  { id: "tabs", label: "탭" },
  { id: "progress", label: "프로그레스" },
  { id: "skeleton", label: "스켈레톤" },
  { id: "avatar", label: "아바타" },
  { id: "dropdown", label: "드롭다운" },
  { id: "toast", label: "토스트" },
  { id: "inputs", label: "입력 필드" },
  { id: "toggle", label: "테마 토글" },
]

// 섹션 래퍼 컴포넌트
function ExampleSection({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4">
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <Separator />
      <div className="space-y-4">{children}</div>
    </section>
  )
}

// 예제 박스 래퍼
function Demo({
  label,
  children,
}: {
  label?: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-lg border bg-card">
      {label && (
        <div className="border-b px-4 py-2">
          <span className="text-xs font-medium text-muted-foreground">{label}</span>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3 p-5">{children}</div>
    </div>
  )
}

// 폼 유효성 검사 스키마
const exampleFormSchema = z.object({
  email: z.string().email("올바른 이메일을 입력하세요"),
  message: z.string().min(10, "10자 이상 입력하세요"),
})
type ExampleFormValues = z.infer<typeof exampleFormSchema>

export default function ExamplesPage() {
  const [progress, setProgress] = useState(60)
  const [switchOn, setSwitchOn] = useState(false)
  const [checked, setChecked] = useState(false)

  const form = useForm<ExampleFormValues>({
    resolver: zodResolver(exampleFormSchema),
    defaultValues: { email: "", message: "" },
  })

  function onFormSubmit(values: ExampleFormValues) {
    console.log(values)
    toast.success("폼 제출 완료", { description: values.email })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <div className="container mx-auto flex flex-1 gap-8 px-4 py-10">
        {/* 좌측 목차 */}
        <aside className="hidden w-44 shrink-0 lg:block">
          <div className="sticky top-24">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              목차
            </p>
            <ScrollArea className="h-[calc(100vh-8rem)]">
              <nav className="space-y-1 pr-2">
                {sections.map((s) => (
                  <Link
                    key={s.id}
                    href={`#${s.id}`}
                    className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {s.label}
                  </Link>
                ))}
              </nav>
            </ScrollArea>
          </div>
        </aside>

        {/* 우측 예제 콘텐츠 */}
        <main className="min-w-0 flex-1 space-y-14">
          <div>
            <h1 className="text-3xl font-bold">컴포넌트 예제</h1>
            <p className="mt-2 text-muted-foreground">
              스타터킷에 포함된 UI 컴포넌트들의 사용 예제입니다.
            </p>
          </div>

          {/* ── 버튼 ── */}
          <ExampleSection id="buttons" title="버튼" description="variant와 size를 조합한 Button 컴포넌트입니다.">
            <Demo label="Variant">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </Demo>
            <Demo label="Size">
              <Button size="lg">Large</Button>
              <Button size="default">Default</Button>
              <Button size="sm">Small</Button>
            </Demo>
            <Demo label="아이콘 포함">
              <Button>
                <Mail />
                이메일 보내기
              </Button>
              <Button variant="outline">
                <Download />
                다운로드
              </Button>
              <Button variant="destructive">
                <Trash2 />
                삭제
              </Button>
              <Button size="icon" variant="outline">
                <Plus />
              </Button>
            </Demo>
            <Demo label="비활성화">
              <Button disabled>비활성화</Button>
              <Button variant="outline" disabled>비활성화</Button>
            </Demo>
          </ExampleSection>

          {/* ── 뱃지 ── */}
          <ExampleSection id="badges" title="뱃지" description="상태나 카테고리 표시에 사용하는 Badge 컴포넌트입니다.">
            <Demo label="Variant">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </Demo>
            <Demo label="사용 예시">
              <Badge variant="default">신규</Badge>
              <Badge variant="secondary">진행 중</Badge>
              <Badge variant="outline">대기</Badge>
              <Badge variant="destructive">오류</Badge>
              <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                활성
              </Badge>
              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                정보
              </Badge>
            </Demo>
          </ExampleSection>

          {/* ── 카드 ── */}
          <ExampleSection id="cards" title="카드" description="콘텐츠를 감싸는 Card 컴포넌트입니다.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>기본 카드</CardTitle>
                  <CardDescription>CardHeader, CardContent로 구성된 기본 카드입니다.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">카드 본문 내용이 여기에 들어갑니다.</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>액션 카드</CardTitle>
                  <CardDescription>하단에 버튼이 있는 카드입니다.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">확인이 필요한 내용을 여기에 표시합니다.</p>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button size="sm">확인</Button>
                  <Button size="sm" variant="outline">취소</Button>
                </CardFooter>
              </Card>
            </div>
          </ExampleSection>

          {/* ── 알림 ── */}
          <ExampleSection id="alerts" title="알림" description="인라인 상태 메시지를 표시하는 Alert 컴포넌트입니다.">
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>기본 알림</AlertTitle>
              <AlertDescription>
                일반적인 안내 메시지를 표시할 때 사용합니다.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>오류 발생</AlertTitle>
              <AlertDescription>
                작업을 처리하는 중 오류가 발생했습니다. 다시 시도해 주세요.
              </AlertDescription>
            </Alert>
            <Alert className="border-emerald-500/50 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <AlertTitle>성공</AlertTitle>
              <AlertDescription>
                작업이 성공적으로 완료되었습니다.
              </AlertDescription>
            </Alert>
            <Alert className="border-blue-500/50 text-blue-700 dark:text-blue-400">
              <Info className="h-4 w-4" />
              <AlertTitle>안내</AlertTitle>
              <AlertDescription>
                이 작업은 되돌릴 수 없습니다. 신중하게 진행하세요.
              </AlertDescription>
            </Alert>
          </ExampleSection>

          {/* ── 폼 ── */}
          <ExampleSection id="forms" title="폼" description="react-hook-form + zod 연동 폼 컴포넌트입니다.">
            <Card className="max-w-md">
              <CardHeader>
                <CardTitle>문의하기</CardTitle>
                <CardDescription>폼 유효성 검사 예제입니다. 빈 값 제출 시 오류 메시지를 확인하세요.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>이메일</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="name@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>메시지</FormLabel>
                          <FormControl>
                            <Textarea placeholder="문의 내용을 입력하세요 (10자 이상)" rows={3} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full">제출하기</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </ExampleSection>

          {/* ── 다이얼로그 ── */}
          <ExampleSection id="dialog" title="다이얼로그" description="모달 창을 표시하는 Dialog 컴포넌트입니다.">
            <Demo label="기본 다이얼로그">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>다이얼로그 열기</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>계정 삭제</DialogTitle>
                    <DialogDescription>
                      이 작업은 되돌릴 수 없습니다. 계정이 영구적으로 삭제되며 모든 데이터가 서버에서 제거됩니다.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline">취소</Button>
                    <Button variant="destructive">삭제 확인</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">정보 다이얼로그</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>업데이트 알림</DialogTitle>
                    <DialogDescription>
                      새로운 버전(v2.0.0)이 출시되었습니다. 지금 업데이트하여 새로운 기능을 경험해 보세요.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button>업데이트</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </Demo>
          </ExampleSection>

          {/* ── 탭 ── */}
          <ExampleSection id="tabs" title="탭" description="콘텐츠를 탭으로 구분하는 Tabs 컴포넌트입니다.">
            <Tabs defaultValue="overview" className="max-w-lg">
              <TabsList>
                <TabsTrigger value="overview">개요</TabsTrigger>
                <TabsTrigger value="analytics">분석</TabsTrigger>
                <TabsTrigger value="settings">설정</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <Card>
                  <CardHeader>
                    <CardTitle>개요</CardTitle>
                    <CardDescription>프로젝트의 전반적인 현황입니다.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">총 사용자 1,234명 · 오늘 방문 320명</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="analytics">
                <Card>
                  <CardHeader>
                    <CardTitle>분석</CardTitle>
                    <CardDescription>트래픽 분석 데이터입니다.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">페이지뷰 18.2K · 이탈률 42%</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="settings">
                <Card>
                  <CardHeader>
                    <CardTitle>설정</CardTitle>
                    <CardDescription>프로젝트 설정을 관리합니다.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">알림 활성화 · 공개 설정: 비공개</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </ExampleSection>

          {/* ── 프로그레스 ── */}
          <ExampleSection id="progress" title="프로그레스" description="작업 진행률을 표시하는 Progress 컴포넌트입니다.">
            <div className="max-w-md space-y-5">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span>업로드 진행률</span>
                  <span className="text-muted-foreground">{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.max(0, p - 10))}>
                  -10%
                </Button>
                <Button size="sm" variant="outline" onClick={() => setProgress((p) => Math.min(100, p + 10))}>
                  +10%
                </Button>
              </div>
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>TypeScript</span><span>90%</span>
                  </div>
                  <Progress value={90} />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>React</span><span>75%</span>
                  </div>
                  <Progress value={75} />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Next.js</span><span>55%</span>
                  </div>
                  <Progress value={55} />
                </div>
              </div>
            </div>
          </ExampleSection>

          {/* ── 스켈레톤 ── */}
          <ExampleSection id="skeleton" title="스켈레톤" description="콘텐츠 로딩 중 표시하는 Skeleton 컴포넌트입니다.">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-3">
                <p className="text-xs font-medium text-muted-foreground">카드 로딩</p>
                <Card>
                  <CardHeader>
                    <Skeleton className="h-5 w-1/2" />
                    <Skeleton className="h-3 w-3/4" />
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-5/6" />
                    <Skeleton className="h-3 w-4/6" />
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-3">
                <p className="text-xs font-medium text-muted-foreground">프로필 로딩</p>
                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border p-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-2/5" />
                    <Skeleton className="h-3 w-3/5" />
                  </div>
                </div>
              </div>
            </div>
          </ExampleSection>

          {/* ── 아바타 ── */}
          <ExampleSection id="avatar" title="아바타" description="사용자 프로필 이미지를 표시하는 Avatar 컴포넌트입니다.">
            <Demo label="크기별">
              <Avatar className="h-8 w-8">
                <AvatarImage src="" />
                <AvatarFallback className="text-xs">김</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src="" />
                <AvatarFallback>이</AvatarFallback>
              </Avatar>
              <Avatar className="h-14 w-14">
                <AvatarImage src="" />
                <AvatarFallback className="text-lg">박</AvatarFallback>
              </Avatar>
            </Demo>
            <Demo label="그룹 아바타">
              <div className="flex -space-x-2">
                {["김", "이", "박", "최", "정"].map((name) => (
                  <Avatar key={name} className="h-9 w-9 border-2 border-background">
                    <AvatarFallback className="text-xs">{name}</AvatarFallback>
                  </Avatar>
                ))}
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-medium">
                  +3
                </div>
              </div>
            </Demo>
          </ExampleSection>

          {/* ── 드롭다운 ── */}
          <ExampleSection id="dropdown" title="드롭다운 메뉴" description="클릭 시 메뉴를 펼치는 DropdownMenu 컴포넌트입니다.">
            <Demo label="사용 예시">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    메뉴 열기
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>내 계정</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    프로필
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Bell className="mr-2 h-4 w-4" />
                    알림
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    설정
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    로그아웃
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button>
                    액션
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => toast.info("수정 클릭")}>수정</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => toast.info("복사 클릭")}>복사</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive" onClick={() => toast.error("삭제 클릭")}>
                    삭제
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </Demo>
          </ExampleSection>

          {/* ── 토스트 ── */}
          <ExampleSection id="toast" title="토스트 알림" description="화면 하단에 잠깐 표시되는 Sonner Toast 컴포넌트입니다.">
            <Demo label="타입별">
              <Button onClick={() => toast("기본 토스트 메시지입니다.")}>
                기본
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  toast.success("성공!", { description: "작업이 완료되었습니다." })
                }
              >
                성공
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast.error("오류 발생", { description: "다시 시도해 주세요." })
                }
              >
                오류
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast.warning("주의", { description: "이 작업은 되돌릴 수 없습니다." })
                }
              >
                경고
              </Button>
              <Button
                variant="ghost"
                onClick={() =>
                  toast.info("안내", { description: "새로운 업데이트가 있습니다." })
                }
              >
                정보
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast.loading("처리 중...", { description: "잠시만 기다려 주세요." })
                }
              >
                로딩
              </Button>
            </Demo>
          </ExampleSection>

          {/* ── 입력 필드 ── */}
          <ExampleSection id="inputs" title="입력 필드" description="다양한 입력 컴포넌트 모음입니다.">
            <div className="grid max-w-md gap-4">
              <div className="space-y-1.5">
                <Label>기본 Input</Label>
                <Input placeholder="텍스트를 입력하세요" />
              </div>
              <form>
                <div className="space-y-1.5">
                  <Label>비밀번호 Input</Label>
                  <PasswordInput placeholder="비밀번호를 입력하세요" autoComplete="off" />
                </div>
              </form>
              <div className="space-y-1.5">
                <Label>검색 Input</Label>
                <SearchInput placeholder="검색어를 입력하세요" />
              </div>
              <div className="space-y-1.5">
                <Label>Textarea</Label>
                <Textarea placeholder="여러 줄 텍스트를 입력하세요" rows={3} />
              </div>
              <div className="space-y-1.5">
                <Label>Select</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="옵션을 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="option1">옵션 1</SelectItem>
                    <SelectItem value="option2">옵션 2</SelectItem>
                    <SelectItem value="option3">옵션 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Switch
                    id="switch-demo"
                    checked={switchOn}
                    onCheckedChange={setSwitchOn}
                  />
                  <Label htmlFor="switch-demo">Switch {switchOn ? "켜짐" : "꺼짐"}</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="checkbox-demo"
                    checked={checked}
                    onCheckedChange={(v) => setChecked(!!v)}
                  />
                  <Label htmlFor="checkbox-demo">Checkbox {checked ? "선택됨" : ""}</Label>
                </div>
              </div>
            </div>
          </ExampleSection>

          {/* ── 테마 토글 ── */}
          <ExampleSection id="toggle" title="테마 토글" description="다크/라이트 모드를 전환하는 ThemeToggle 컴포넌트입니다.">
            <Demo label="ThemeToggle">
              <ThemeToggle />
              <p className="text-sm text-muted-foreground">
                아이콘 클릭 시 다크 ↔ 라이트 모드가 전환됩니다.
              </p>
            </Demo>
          </ExampleSection>
        </main>
      </div>

      <Footer />
    </div>
  )
}
