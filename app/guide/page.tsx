import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "사용법 | todo",
}

const STEPS: { title: string; items: string[] }[] = [
  {
    title: "할 일 추가",
    items: [
      "입력창에 할 일을 쓰고 Enter를 누르면 목록 맨 위에 추가됩니다.",
      "빈 칸이나 공백만 입력하면 추가되지 않습니다.",
      "한글을 입력하는 중에 누른 Enter로 같은 항목이 두 번 들어가지 않습니다.",
    ],
  },
  {
    title: "완료 표시",
    items: [
      "할 일 왼쪽의 체크박스를 누르면 완료로 바뀌고 글자에 줄이 그어집니다.",
      "다시 누르면 진행중으로 돌아갑니다.",
    ],
  },
  {
    title: "내용 고치기",
    items: [
      "할 일 글자를 두 번 클릭하면 바로 고칠 수 있습니다.",
      "Enter를 누르거나 다른 곳을 클릭하면 저장되고, Esc를 누르면 취소됩니다.",
      "내용을 모두 지우고 저장하면 원래 내용이 그대로 남습니다.",
    ],
  },
  {
    title: "삭제",
    items: [
      "할 일 오른쪽의 휴지통 아이콘을 누르면 그 항목이 지워집니다.",
      "완료한 일이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 생기고, 누르면 완료한 일을 한 번에 지웁니다.",
    ],
  },
  {
    title: "목록 거르기",
    items: [
      "전체 · 진행중 · 완료 탭으로 보고 싶은 할 일만 볼 수 있습니다.",
      "새 할 일을 추가하면 자동으로 전체 탭으로 돌아갑니다.",
    ],
  },
  {
    title: "저장",
    items: [
      "할 일은 지금 쓰는 브라우저에 자동으로 저장되어, 새로고침하거나 다시 열어도 남아 있습니다.",
      "같은 브라우저의 다른 탭에서 바꾼 내용도 바로 반영됩니다.",
      "다른 브라우저나 다른 기기와는 공유되지 않으며, 브라우저 데이터를 지우면 함께 사라집니다.",
    ],
  },
]

export default function GuidePage() {
  return (
    <main className="relative min-h-svh overflow-hidden bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/90"
      />
      <div className="relative mx-auto flex w-full max-w-md flex-col gap-8 p-6 pt-20">
        <header className="flex flex-col gap-3">
          <Link
            href="/"
            className="flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeftIcon className="size-4" />할 일 목록으로
          </Link>
          <div className="flex items-center gap-2">
            <span aria-hidden className="size-2.5 rounded-full bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">
              GUIDE
            </span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">사용법</h1>
          <span aria-hidden className="h-1 w-10 bg-primary" />
        </header>
        <ol className="flex flex-col gap-4">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-xl border bg-card p-5 shadow-sm"
            >
              <span
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
              >
                {i + 1}
              </span>
              <div className="flex flex-col gap-2">
                <h2 className="pt-1 font-semibold">{step.title}</h2>
                <ul className="flex list-disc flex-col gap-1 pl-4 text-sm text-muted-foreground marker:text-primary">
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </main>
  )
}
