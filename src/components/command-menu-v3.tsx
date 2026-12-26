"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  Briefcase,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Monitor,
  Moon,
  Search,
  Sun,
  Terminal,
  TrendingUp,
  Wrench,
  BookOpen,
} from "lucide-react"
import { useTheme } from "next-themes"

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { PROFILE_META } from "@/features/portfolio/data/user"

export function CommandMenuV3() {
  const router = useRouter()
  const { setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const navigate = useCallback(
    (href: string) => {
      setOpen(false)
      router.push(href)
    },
    [router]
  )

  const openExternal = useCallback((url: string) => {
    setOpen(false)
    window.open(url, "_blank", "noopener,noreferrer")
  }, [])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_META.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback ignored
    }
    setOpen(false)
  }, [])

  const changeTheme = useCallback(
    (theme: "light" | "dark" | "system") => {
      setTheme(theme)
      setOpen(false)
    },
    [setTheme]
  )

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="inline-flex h-8 items-center gap-2 rounded-sm border border-line bg-background px-2.5 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
      >
        <Search className="size-3.5" />
        <span className="hidden sm:inline">Search...</span>
        <kbd className="pointer-events-none hidden h-4 items-center gap-0.5 rounded-[3px] border border-line bg-muted px-1 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex">
          Ctrl K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search pages..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          <CommandGroup heading="Navigation">
            <CommandItem onSelect={() => navigate("/")}>
              <Home className="mr-2 size-4" />
              <span>Home</span>
              <CommandShortcut>G H</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/oss")}>
              <FolderGit2 className="mr-2 size-4" />
              <span>Open-Source Explorer</span>
              <CommandShortcut>G O</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/quant")}>
              <TrendingUp className="mr-2 size-4" />
              <span>Trading &amp; Quant Infrastructure</span>
              <CommandShortcut>G Q</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/projects")}>
              <Code2 className="mr-2 size-4" />
              <span>Projects &amp; Case Studies</span>
              <CommandShortcut>G P</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/blog")}>
              <BookOpen className="mr-2 size-4" />
              <span>Technical Writing</span>
              <CommandShortcut>G B</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/uses")}>
              <Wrench className="mr-2 size-4" />
              <span>Developer Setup (Uses)</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/resume")}>
              <FileText className="mr-2 size-4" />
              <span>Resume</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/contact")}>
              <Mail className="mr-2 size-4" />
              <span>Contact</span>
            </CommandItem>
            <CommandItem onSelect={() => navigate("/#experience")}>
              <Briefcase className="mr-2 size-4" />
              <span>Experience Timeline</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Actions">
            <CommandItem onSelect={copyEmail}>
              <Copy className="mr-2 size-4" />
              <span>{copied ? "Copied!" : `Copy email (${PROFILE_META.email})`}</span>
            </CommandItem>
            <CommandItem onSelect={() => openExternal(PROFILE_META.githubUrl)}>
              <GithubIcon className="mr-2 size-4" />
              <span>Open GitHub</span>
            </CommandItem>
            <CommandItem onSelect={() => openExternal(PROFILE_META.linkedinUrl)}>
              <LinkedinIcon className="mr-2 size-4" />
              <span>Open LinkedIn</span>
            </CommandItem>
            <CommandItem onSelect={() => openExternal(PROFILE_META.resumePdfUrl)}>
              <Terminal className="mr-2 size-4" />
              <span>Download Resume PDF</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Theme">
            <CommandItem onSelect={() => changeTheme("light")}>
              <Sun className="mr-2 size-4" />
              <span>Light Theme</span>
            </CommandItem>
            <CommandItem onSelect={() => changeTheme("dark")}>
              <Moon className="mr-2 size-4" />
              <span>Dark Theme</span>
            </CommandItem>
            <CommandItem onSelect={() => changeTheme("system")}>
              <Monitor className="mr-2 size-4" />
              <span>System Theme</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
