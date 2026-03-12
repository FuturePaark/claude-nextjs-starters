import { format, formatDistanceToNow } from "date-fns"
import { ko } from "date-fns/locale"

// 날짜를 한국어 형식으로 포맷
export const formatDate = (date: Date | string) =>
  format(new Date(date), "yyyy년 MM월 dd일", { locale: ko })

// 날짜를 상대적 시간으로 포맷 (예: "3일 전")
export const formatRelative = (date: Date | string) =>
  formatDistanceToNow(new Date(date), { addSuffix: true, locale: ko })

// 날짜를 짧은 형식으로 포맷 (예: "2024.01.15")
export const formatShortDate = (date: Date | string) =>
  format(new Date(date), "yyyy.MM.dd", { locale: ko })

// 날짜와 시간을 포맷 (예: "2024년 01월 15일 14:30")
export const formatDateTime = (date: Date | string) =>
  format(new Date(date), "yyyy년 MM월 dd일 HH:mm", { locale: ko })
