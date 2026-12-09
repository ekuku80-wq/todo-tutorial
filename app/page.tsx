import Link from "next/link"

import { TodoApp } from "@/components/todo-app"

export default function Page() {
  return (
    <main className="relative min-h-svh overflow-hidden bg-background">
      {/* LG 원 모티프: 오른쪽 위에 큰 빨간 원을 살짝 걸쳐 둔다 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-primary/90"
      />
      <div className="relative mx-auto flex w-full max-w-md flex-col gap-8 p-6 pt-20">
        <header className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span aria-hidden className="size-2.5 rounded-full bg-primary" />
            <span className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">
              MY TASKS
            </span>
            <Link
              href="/guide"
              className="ml-auto text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              사용법
            </Link>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">TO DO</h1>
          <span aria-hidden className="h-1 w-10 bg-primary" />
        </header>
        <section className="rounded-xl border bg-card p-6 shadow-sm">
          <TodoApp />
        </section>
      </div>
    </main>
  )
}
