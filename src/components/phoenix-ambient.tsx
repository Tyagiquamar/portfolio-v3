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
      {/* Subtle monochrome aura matching the isometric wireframe */}
      <div className="phoenix-aura absolute inset-x-4 bottom-8 top-6 rounded-full" />

      {/* 3 delicate drifting monochrome feathers */}
      <div className="phoenix-feather phoenix-feather-1">
        <svg viewBox="0 0 24 44" fill="none" className="h-6 w-3.5">
          <path
            d="M12 2C16 10 19 20 15 32C13 37 11 40 9 42C8 35 5 25 7 15C8 9 10 5 12 2Z"
            className="fill-zinc-500/70 dark:fill-zinc-300/65"
          />
          <path
            d="M12 4C11.5 16 10.5 28 9 41"
            className="stroke-zinc-300 dark:stroke-zinc-100"
            strokeOpacity="0.55"
            strokeWidth="0.85"
          />
        </svg>
      </div>

      <div className="phoenix-feather phoenix-feather-2">
        <svg viewBox="0 0 24 44" fill="none" className="h-5 w-3">
          <path
            d="M12 2C16 10 19 20 15 32C13 37 11 40 9 42C8 35 5 25 7 15C8 9 10 5 12 2Z"
            className="fill-zinc-500/60 dark:fill-zinc-400/60"
          />
          <path
            d="M12 4C11.5 16 10.5 28 9 41"
            className="stroke-zinc-300 dark:stroke-zinc-200"
            strokeOpacity="0.5"
            strokeWidth="0.8"
          />
        </svg>
      </div>

      <div className="phoenix-feather phoenix-feather-3">
        <svg viewBox="0 0 24 44" fill="none" className="h-4 w-2.5">
          <path
            d="M12 2C16 10 19 20 15 32C13 37 11 40 9 42C8 35 5 25 7 15C8 9 10 5 12 2Z"
            className="fill-zinc-400/55 dark:fill-zinc-400/50"
          />
          <path
            d="M12 4C11.5 16 10.5 28 9 41"
            className="stroke-zinc-200 dark:stroke-zinc-200"
            strokeOpacity="0.45"
            strokeWidth="0.75"
          />
        </svg>
      </div>

      {/* Crisp desaturated monochrome treatment harmonized with the wireframe */}
      <div className="phoenix-body relative">
        <img
          src="/images/phoenix.png"
          alt=""
          width={208}
          height={208}
          draggable={false}
          className="h-auto w-full object-contain opacity-75 grayscale contrast-125 brightness-95 dark:opacity-85 dark:brightness-110"
        />
      </div>
    </div>
  )
}
