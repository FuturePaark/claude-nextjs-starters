"use client"

import { useState, useCallback } from "react"

// 모달/다이얼로그의 열기·닫기 상태를 관리하는 훅
export function useDisclose(initialState = false) {
  const [isOpen, setIsOpen] = useState(initialState)

  const onOpen = useCallback(() => setIsOpen(true), [])
  const onClose = useCallback(() => setIsOpen(false), [])
  const onToggle = useCallback(() => setIsOpen((prev) => !prev), [])

  return { isOpen, onOpen, onClose, onToggle }
}
