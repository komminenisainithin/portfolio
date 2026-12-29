"use client";

export default function ThemeToggle() {
  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";

    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Private browsing: the choice lasts for this visit only.
      }
    };

    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }
    const box = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--x", `${box.left + box.width / 2}px`);
    root.style.setProperty("--y", `${box.top + box.height / 2}px`);
    root.classList.add("theme-switch");
    document.startViewTransition(apply).finished.finally(() => root.classList.remove("theme-switch"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-soft text-brand"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 transition-transform duration-500 group-hover:rotate-180">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}
