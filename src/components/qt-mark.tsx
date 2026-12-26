export function getQtMarkSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 32" fill="none"><path d="M4 28V4h4.5l7.5 11.5L23.5 4H28v24h-4V11.2l-6.4 9.6h-3.2L8 11.2V28H4Z" fill="currentColor"/><path d="M48 4c-6.627 0-12 5.373-12 12s5.373 12 12 12c2.88 0 5.52-1.01 7.59-2.7l3.2 3.2 2.83-2.83-3.16-3.16C59.43 20.66 60 18.4 60 16c0-6.627-5.373-12-12-12Zm0 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z" fill="currentColor"/><path d="M68 4h26v4H83v20h-4V8H68V4Z" fill="currentColor"/><rect x="88" y="24" width="4" height="4" fill="currentColor"/></svg>`
}

export function QtMark({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 32"
      fill="none"
      className={className}
      aria-label="MQT"
      {...props}
    >
      <path
        d="M4 28V4h4.5l7.5 11.5L23.5 4H28v24h-4V11.2l-6.4 9.6h-3.2L8 11.2V28H4Z"
        fill="currentColor"
      />
      <path
        d="M48 4c-6.627 0-12 5.373-12 12s5.373 12 12 12c2.88 0 5.52-1.01 7.59-2.7l3.2 3.2 2.83-2.83-3.16-3.16C59.43 20.66 60 18.4 60 16c0-6.627-5.373-12-12-12Zm0 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z"
        fill="currentColor"
      />
      <path d="M68 4h26v4H83v20h-4V8H68V4Z" fill="currentColor" />
      <rect x="88" y="24" width="4" height="4" fill="currentColor" />
    </svg>
  )
}
