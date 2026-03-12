import { z } from "zod"

// 공통 필드 스키마
export const emailSchema = z.string().email("올바른 이메일 형식이 아닙니다")
export const passwordSchema = z.string().min(8, "비밀번호는 8자 이상이어야 합니다")
export const nameSchema = z.string().min(2, "이름은 2자 이상이어야 합니다")

// 로그인 스키마
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

// 회원가입 스키마
export const registerSchema = loginSchema
  .extend({
    name: nameSchema,
    confirmPassword: passwordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다",
    path: ["confirmPassword"],
  })

// 프로필 수정 스키마
export const profileSchema = z.object({
  name: nameSchema,
  email: emailSchema,
})

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>
export type ProfileFormValues = z.infer<typeof profileSchema>
