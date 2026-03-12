"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import CartModal from "./CartModal";

export default function Header() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <header className="sticky top-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
            <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {/* Logo */}
                    <div className="flex flex-col leading-tight">
                        <span className="text-xl font-extrabold tracking-tighter italic text-gray-900 dark:text-white">
                            <span className="accent-orange"></span> DashNova
                        </span>
                        <span className="text-[10px] uppercase tracking-widest text-gray-600 dark:text-gray-400">
                            Clean &amp; Clear
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    {/* <button
                        aria-label="Search"
                        className="text-gray-800 dark:text-gray-200 hover:text-orange-400 dark:hover:text-orange-400 transition-colors"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                            />
                        </svg>
                    </button> */}
                    {/* <button
                        aria-label="Profile"
                        className="text-gray-800 dark:text-gray-200 hover:text-orange-400 dark:hover:text-orange-400 transition-colors"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                            />
                        </svg>
                    </button> */}
                    {/* Theme Toggle Button */}
                    <button
                        aria-label="Cart"
                        onClick={() => document.getElementById("cart-modal")?.classList.toggle("hidden")}
                        className="text-gray-800 dark:text-gray-200 hover:text-orange-400 dark:hover:text-orange-400 transition-colors relative"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                            />
                        </svg>
                    </button>
                    <button
                        aria-label="Toggle Theme"
                        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                        className="text-gray-800 dark:text-gray-200 hover:text-orange-400 dark:hover:text-orange-400 transition-colors relative"
                    >
                        {mounted && (
                            resolvedTheme === "dark" ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />
                        )}
                        {!mounted && <div className="h-6 w-6" />}
                    </button>
                </div>
            </nav>
            <CartModal />
        </header>
    );
}