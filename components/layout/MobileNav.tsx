"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Home, FileText, Droplets, X } from "lucide-react";
import { cn } from "@/utils/cn";

const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Reports", href: "/reports", icon: FileText },
];

export function MobileNav() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <div className="md:hidden">
            <button
                onClick={() => setIsOpen(true)}
                className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
                <Menu className="h-6 w-6" />
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/80"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Drawer */}
                    <div className="relative mr-auto flex h-full w-[80%] max-w-xs flex-col overflow-y-auto bg-background p-6 shadow-xl animate-in slide-in-from-left">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 font-semibold text-lg">
                                <Droplets className="h-6 w-6 text-blue-500" />
                                Water Log
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100"
                            >
                                <X className="h-4 w-4" />
                                <span className="sr-only">Close</span>
                            </button>
                        </div>
                        <nav className="flex flex-col gap-4 mt-8">
                            {navigation.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className={cn(
                                            "flex items-center gap-2 text-lg font-medium transition-colors",
                                            isActive
                                                ? "text-blue-500"
                                                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                                        )}
                                    >
                                        <item.icon className="h-5 w-5" />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </div>
            )}
        </div>
    );
}
