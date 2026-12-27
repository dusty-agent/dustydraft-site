"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { visibleNavigation } from "../config/navigation";

export default function Header() {
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const closeMenu = () => setOpenPanel(null);

  const toggleMenu = (id: string) => {
    setOpenPanel((prev) => (prev === id ? null : id));
  };

  const desktopGroups = visibleNavigation.filter(
    (group) => group.id !== "company"
  );

  const activeGroups =
    openPanel === "all"
      ? visibleNavigation
      : visibleNavigation.filter(
          (group) => group.id === openPanel
        );

  // 메뉴 바깥 클릭 및 ESC 키 처리
  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenPanel(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPanel(null);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur-xl"
    >
      <div className="relative mx-auto flex h-16 max-w-5xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" onClick={closeMenu}>
          <img
            src="/images/dd.png"
            alt="DustyDraft"
            width={32}
            height={32}
            className="rounded-full"
          />
        </Link>

        {/* Main Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-5 text-sm md:gap-7"
        >
          {desktopGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              aria-expanded={openPanel === group.id}
              aria-controls="dd-navigation-panel"
              onClick={() => toggleMenu(group.id)}
              className={[
                "hidden transition hover:opacity-60 md:inline-flex",
                "items-center gap-1.5",
                openPanel === group.id
                  ? "font-semibold"
                  : "",
              ].join(" ")}
            >
              {group.label}

              <span
                aria-hidden="true"
                className={[
                  "text-[10px] transition-transform",
                  openPanel === group.id
                    ? "rotate-180"
                    : "",
                ].join(" ")}
              >
                ▾
              </span>
            </button>
          ))}

          {/* All Menu */}
          <button
            type="button"
            onClick={() => toggleMenu("all")}
            aria-label={
              openPanel === "all"
                ? "메뉴 닫기"
                : "전체 메뉴 열기"
            }
            aria-expanded={openPanel === "all"}
            aria-controls="dd-navigation-panel"
            className="text-xl leading-none transition hover:opacity-50"
          >
            {openPanel === "all" ? "×" : "☰"}
          </button>
        </nav>

        {/* Dropdown Panel */}
        {openPanel && activeGroups.length > 0 && (
          <div
            id="dd-navigation-panel"
            className={[
              "absolute right-4 top-full mt-2",
              "max-h-[calc(100dvh-6rem)] overflow-y-auto",
              "rounded-2xl border border-black/10",
              "bg-white shadow-xl",
              openPanel === "all"
                ? "w-[calc(100%-2rem)] md:w-[720px]"
                : "w-64",
            ].join(" ")}
          >
            <div
              className={
                openPanel === "all"
                  ? "grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 md:grid-cols-3"
                  : "p-3"
              }
            >
              {activeGroups.map((group) => (
                <section key={group.id}>
                  <p className="px-3 pb-3 pt-2 text-xs font-medium uppercase tracking-[0.18em] text-neutral-400">
                    {group.label}
                  </p>

                  {group.items.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      pathname.startsWith(
                        item.href + "/"
                      );

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenu}
                        className={[
                          "block rounded-lg px-3 py-2.5",
                          "text-sm transition",
                          isActive
                            ? "bg-neutral-100 font-medium"
                            : "hover:bg-neutral-100",
                        ].join(" ")}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}