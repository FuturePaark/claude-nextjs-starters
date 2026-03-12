"use client"

import { type ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"
import { toast } from "sonner"

import { PageHeader } from "@/components/common/page-header"
import { DataTable } from "@/components/dashboard/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { formatDate } from "@/lib/format"

interface User {
  id: string
  name: string
  email: string
  role: "admin" | "user" | "manager"
  status: "active" | "inactive"
  createdAt: string
}

// 목업 사용자 데이터
const users: User[] = [
  { id: "1", name: "김철수", email: "kim@example.com", role: "admin", status: "active", createdAt: "2024-01-15" },
  { id: "2", name: "이영희", email: "lee@example.com", role: "user", status: "active", createdAt: "2024-02-20" },
  { id: "3", name: "박민준", email: "park@example.com", role: "manager", status: "active", createdAt: "2024-03-10" },
  { id: "4", name: "최지혜", email: "choi@example.com", role: "user", status: "inactive", createdAt: "2024-04-05" },
  { id: "5", name: "정도현", email: "jung@example.com", role: "user", status: "active", createdAt: "2024-05-18" },
  { id: "6", name: "강수진", email: "kang@example.com", role: "user", status: "active", createdAt: "2024-06-22" },
  { id: "7", name: "윤상호", email: "yoon@example.com", role: "manager", status: "inactive", createdAt: "2024-07-11" },
  { id: "8", name: "임나영", email: "lim@example.com", role: "user", status: "active", createdAt: "2024-08-30" },
  { id: "9", name: "오태윤", email: "oh@example.com", role: "user", status: "active", createdAt: "2024-09-14" },
  { id: "10", name: "신미래", email: "shin@example.com", role: "admin", status: "active", createdAt: "2024-10-03" },
]

const roleLabels = {
  admin: "관리자",
  manager: "매니저",
  user: "일반",
}

const roleVariants = {
  admin: "default" as const,
  manager: "secondary" as const,
  user: "outline" as const,
}

// 테이블 컬럼 정의
const columns: ColumnDef<User>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="전체 선택"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="행 선택"
      />
    ),
    enableSorting: false,
  },
  {
    accessorKey: "name",
    header: "이름",
  },
  {
    accessorKey: "email",
    header: "이메일",
  },
  {
    accessorKey: "role",
    header: "역할",
    cell: ({ row }) => {
      const role = row.getValue("role") as User["role"]
      return (
        <Badge variant={roleVariants[role]}>{roleLabels[role]}</Badge>
      )
    },
  },
  {
    accessorKey: "status",
    header: "상태",
    cell: ({ row }) => {
      const status = row.getValue("status") as User["status"]
      return (
        <Badge
          variant={status === "active" ? "default" : "secondary"}
          className={
            status === "active"
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
              : ""
          }
        >
          {status === "active" ? "활성" : "비활성"}
        </Badge>
      )
    },
  },
  {
    accessorKey: "createdAt",
    header: "가입일",
    cell: ({ row }) => formatDate(row.getValue("createdAt")),
  },
  {
    id: "actions",
    header: "액션",
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">메뉴 열기</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => toast.info(`${row.original.name} 상세 보기`)}>
            상세 보기
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => toast.info(`${row.original.name} 수정`)}>
            수정
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-destructive"
            onClick={() => toast.error(`${row.original.name} 삭제`)}
          >
            삭제
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableSorting: false,
  },
]

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="사용자 관리"
        description="등록된 사용자 목록을 관리합니다."
        breadcrumbs={[
          { label: "대시보드", href: "/dashboard" },
          { label: "사용자 관리" },
        ]}
        action={
          <Button onClick={() => toast.success("사용자 추가 모달 열기")}>
            사용자 추가
          </Button>
        }
      />
      <DataTable columns={columns} data={users} searchPlaceholder="사용자 검색..." />
    </div>
  )
}
