import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import GuidePage from "@/app/guide/page"

describe("사용법 페이지", () => {
  it("기능별 안내 제목을 모두 보여 준다", () => {
    render(<GuidePage />)

    expect(
      screen.getByRole("heading", { level: 1, name: "사용법" })
    ).toBeInTheDocument()
    for (const title of [
      "할 일 추가",
      "완료 표시",
      "내용 고치기",
      "삭제",
      "목록 거르기",
      "저장",
    ]) {
      expect(
        screen.getByRole("heading", { level: 2, name: title })
      ).toBeInTheDocument()
    }
  })

  it("할 일 목록으로 돌아가는 링크가 있다", () => {
    render(<GuidePage />)

    expect(
      screen.getByRole("link", { name: "할 일 목록으로" })
    ).toHaveAttribute("href", "/")
  })
})
