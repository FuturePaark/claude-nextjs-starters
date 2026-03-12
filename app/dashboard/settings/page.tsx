"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"

import { profileSchema, type ProfileFormValues } from "@/lib/validators"
import { PageHeader } from "@/components/common/page-header"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "홍길동",
      email: "hong@example.com",
    },
  })

  function onSubmit(values: ProfileFormValues) {
    console.log(values)
    toast.success("프로필이 저장되었습니다.")
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="설정"
        description="계정 및 앱 설정을 관리합니다."
        breadcrumbs={[
          { label: "대시보드", href: "/dashboard" },
          { label: "설정" },
        ]}
      />

      <Tabs defaultValue="profile" className="max-w-2xl">
        <TabsList>
          <TabsTrigger value="profile">프로필</TabsTrigger>
          <TabsTrigger value="appearance">외관</TabsTrigger>
          <TabsTrigger value="notifications">알림</TabsTrigger>
        </TabsList>

        {/* 프로필 탭 */}
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>프로필</CardTitle>
              <CardDescription>이름과 이메일 정보를 수정합니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>이름</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>이메일</FormLabel>
                        <FormControl>
                          <Input type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit">저장</Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 외관 탭 */}
        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>외관</CardTitle>
              <CardDescription>테마 설정을 변경합니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">테마</p>
                  <p className="text-xs text-muted-foreground">
                    다크 모드와 라이트 모드를 전환합니다.
                  </p>
                </div>
                <ThemeToggle />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 알림 탭 */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>알림</CardTitle>
              <CardDescription>알림 수신 설정을 관리합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: "email-notif", label: "이메일 알림", description: "새 활동 시 이메일 수신" },
                { id: "push-notif", label: "푸시 알림", description: "브라우저 푸시 알림 수신" },
                { id: "marketing", label: "마케팅 알림", description: "프로모션 및 업데이트 수신" },
              ].map((item, index) => (
                <div key={item.id}>
                  {index > 0 && <Separator className="mb-4" />}
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor={item.id} className="text-sm font-medium">
                        {item.label}
                      </Label>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch
                      id={item.id}
                      defaultChecked={index === 0}
                      onCheckedChange={(checked) =>
                        toast.info(`${item.label} ${checked ? "활성화" : "비활성화"}`)
                      }
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
