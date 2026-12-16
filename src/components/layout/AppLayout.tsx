import { NavLink, Outlet, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Braces,
  ChartColumn,
  Code2,
  Gamepad2,
  GraduationCap,
  Globe,
  House,
  Menu,
  Moon,
  PlayCircle,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { cn } from "../../utils/cn";

// Search loads the full content catalog, so keep it out of the initial bundle.
const SearchModal = lazy(() =>
  import("../navigation/SearchModal").then((module) => ({ default: module.SearchModal })),
);

const navItems = [
  { to: "/", label: "Home", icon: House },
  { to: "/roadmap", label: "Roadmap", icon: GraduationCap },
  { to: "/problems", label: "Problems", icon: Code2 },
  { to: "/patterns", label: "Patterns", icon: Braces },
  { to: "/visualizers", label: "Visualizers", icon: BookOpen },
  { to: "/learn", label: "Learn Languages", icon: Globe },
  { to: "/languages", label: "Languages", icon: Code2 },
  { to: "/videos", label: "Video Center", icon: PlayCircle },
  { to: "/games", label: "Code Games", icon: Gamepad2 },
  { to: "/playground", label: "Playground", icon: Terminal },
  { to: "/dashboard", label: "Dashboard", icon: ChartColumn },
];

export function AppLayout() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pageTitle = useMemo(() => {
    const found = navItems.find((n) => (n.to === "/" ? location.pathname === "/" : location.pathname.startsWith(n.to)));
    return found?.label ?? "AlgoMaster";
  }, [location.pathname]);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)", color: "var(--fg)" }}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="sticky top-0 z-40 border-b backdrop-blur" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg) 88%, transparent)" }}>
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg border lg:hidden" style={{ borderColor: "var(--border)" }} onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <NavLink to="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: "var(--primary)", color: "var(--bg-elevated)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 7.5 10 12l-5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 7h7M12 12h5M12 17h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="text-lg">Algo<span style={{ color: "var(--primary)" }}>Master</span></span>
            </NavLink>
          </div>

          <div className="hidden flex-1 items-center justify-center md:flex">
            <button onClick={() => setSearchOpen(true)} className="flex w-full max-w-md items-center gap-3 rounded-xl border px-3 py-2 text-sm" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)", color: "var(--fg-muted)" }} aria-label="Open search">
              <Search size={16} />
              <span className="flex-1 text-left">Search topics, problems, patterns...</span>
              <kbd className="rounded border px-1.5 py-0.5 text-[11px]" style={{ borderColor: "var(--border)" }}>Ctrl K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setSearchOpen(true)} className="inline-flex h-10 w-10 items-center justify-center rounded-lg border md:hidden" style={{ borderColor: "var(--border)" }} aria-label="Search">
              <Search size={18} />
            </button>
            <button onClick={toggleTheme} className="inline-flex h-10 w-10 items-center justify-center rounded-lg border" style={{ borderColor: "var(--border)" }} aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1600px]">
        <aside className={cn("fixed inset-y-0 left-0 top-16 z-30 w-72 border-r p-4 transition-transform lg:static lg:translate-x-0", mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")} style={{ borderColor: "var(--border)", background: "var(--bg)" }} aria-label="Sidebar navigation">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors", isActive ? "" : "hover:opacity-100")
                  }
                  style={({ isActive }) => ({
                    background: isActive ? "var(--primary-soft)" : "transparent",
                    color: isActive ? "var(--primary)" : "var(--fg-muted)",
                  })}
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          <div className="mt-6 rounded-2xl border p-4" style={{ borderColor: "var(--border)", background: "var(--bg-elevated)" }}>
            <p className="text-sm font-semibold">Learning tip</p>
            <p className="mt-2 text-sm leading-6" style={{ color: "var(--fg-muted)" }}>
              Learn a concept, watch the visualization, then solve 2-3 problems. Consistency beats speed.
            </p>
          </div>
          <div className="mt-6 px-1 text-xs" style={{ color: "var(--fg-muted)" }}>
            <p>Current: {pageTitle}</p>
            <p className="mt-2">Free & open-source.</p>
          </div>
        </aside>

        {mobileOpen && <button className="fixed inset-0 top-16 z-20 bg-black/20 lg:hidden" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}

        <div className="min-w-0 flex-1">
          <main id="main-content" className="min-h-[calc(100vh-4rem)]">
            <Outlet />
          </main>
          <footer className="border-t px-4 py-8 sm:px-6" style={{ borderColor: "var(--border)" }}>
            <div className="mx-auto flex max-w-[1280px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">AlgoMaster</p>
                <p className="mt-1 text-sm" style={{ color: "var(--fg-muted)" }}>A free, open-source DSA learning platform. Learn. Visualize. Practice.</p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--fg-muted)" }}>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
                <NavLink to="/roadmap" className="hover:underline">Roadmap</NavLink>
                <NavLink to="/problems" className="hover:underline">Problems</NavLink>
                <NavLink to="/languages" className="hover:underline">Languages</NavLink>
                <NavLink to="/playground" className="hover:underline">Playground</NavLink>
                <NavLink to="/dashboard" className="hover:underline">Progress</NavLink>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal open onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
