import { cn } from "@/lib/utils"

export function PhoenixAmbient({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none relative w-32 select-none sm:w-36",
        className
      )}
      aria-hidden="true"
    >
      {/* Subtle aura: obsidian sheen in light mode, crimson-amber glow in dark mode */}
      <div className="phoenix-aura absolute inset-x-4 bottom-8 top-6 rounded-full" />

      {/* 3 slowly drifting feathers: glossy obsidian in light mode, crimson/gold in dark mode */}
      <div className="phoenix-feather phoenix-feather-1">
        <svg viewBox="0 0 24 44" fill="none" className="h-6 w-3.5">
          <path
            d="M12 2C16 10 19 20 15 32C13 37 11 40 9 42C8 35 5 25 7 15C8 9 10 5 12 2Z"
            fill="url(#feather-grad-1)"
            className="dark:opacity-100 opacity-0"
          />
          <path
            d="M12 2C16 10 19 20 15 32C13 37 11 40 9 42C8 35 5 25 7 15C8 9 10 5 12 2Z"
            fill="url(#feather-obsidian-1)"
            className="dark:opacity-0 opacity-100"
          />
          <path
            d="M12 4C11.5 16 10.5 28 9 41"
            className="stroke-zinc-300 dark:stroke-amber-300"
            strokeOpacity="0.6"
            strokeWidth="0.85"
          />
          <defs>
            <linearGradient id="feather-grad-1" x1="12" y1="2" x2="10" y2="42">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="65%" stopColor="#991b1b" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="feather-obsidian-1" x1="12" y1="2" x2="10" y2="42">
              <stop offset="0%" stopColor="#09090b" />
              <stop offset="55%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#52525b" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="phoenix-feather phoenix-feather-2">
        <svg viewBox="0 0 24 44" fill="none" className="h-5 w-3">
          <path
            d="M12 2C16 10 19 20 15 32C13 37 11 40 9 42C8 35 5 25 7 15C8 9 10 5 12 2Z"
            fill="url(#feather-grad-2)"
            className="dark:opacity-100 opacity-0"
          />
          <path
            d="M12 2C16 10 19 20 15 32C13 37 11 40 9 42C8 35 5 25 7 15C8 9 10 5 12 2Z"
            fill="url(#feather-obsidian-2)"
            className="dark:opacity-0 opacity-100"
          />
          <path
            d="M12 4C11.5 16 10.5 28 9 41"
            className="stroke-zinc-300 dark:stroke-amber-200"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />
          <defs>
            <linearGradient id="feather-grad-2" x1="12" y1="2" x2="10" y2="42">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="70%" stopColor="#7f1d1d" />
              <stop offset="100%" stopColor="#fb923c" />
            </linearGradient>
            <linearGradient id="feather-obsidian-2" x1="12" y1="2" x2="10" y2="42">
              <stop offset="0%" stopColor="#18181b" />
              <stop offset="60%" stopColor="#09090b" />
              <stop offset="100%" stopColor="#71717a" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="phoenix-feather phoenix-feather-3">
        <svg viewBox="0 0 24 44" fill="none" className="h-4 w-2.5">
          <path
            d="M12 2C16 10 19 20 15 32C13 37 11 40 9 42C8 35 5 25 7 15C8 9 10 5 12 2Z"
            fill="url(#feather-grad-3)"
            className="dark:opacity-100 opacity-0"
          />
          <path
            d="M12 2C16 10 19 20 15 32C13 37 11 40 9 42C8 35 5 25 7 15C8 9 10 5 12 2Z"
            fill="url(#feather-obsidian-3)"
            className="dark:opacity-0 opacity-100"
          />
          <path
            d="M12 4C11.5 16 10.5 28 9 41"
            className="stroke-zinc-200 dark:stroke-amber-100"
            strokeOpacity="0.5"
            strokeWidth="0.75"
          />
          <defs>
            <linearGradient id="feather-grad-3" x1="12" y1="2" x2="10" y2="42">
              <stop offset="0%" stopColor="#b91c1c" />
              <stop offset="70%" stopColor="#7f1d1d" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="feather-obsidian-3" x1="12" y1="2" x2="10" y2="42">
              <stop offset="0%" stopColor="#09090b" />
              <stop offset="70%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#a1a1aa" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Light mode: shining obsidian black; Dark mode: full crimson/gold Dranzer */}
      <div className="phoenix-body relative">
        <img
          src="/images/phoenix.png"
          alt=""
          width={208}
          height={208}
          draggable={false}
          className="h-auto w-full object-contain opacity-95 grayscale brightness-[0.78] contrast-[1.75] dark:opacity-95 dark:grayscale-0 dark:brightness-100 dark:contrast-100"
        />
        {/* Occasional eye glimmer */}
        <span className="phoenix-eye-blink absolute top-[12.2%] left-[45.2%] hidden size-1 rounded-full bg-amber-300/90 dark:block" />
      </div>
    </div>
  )
}
