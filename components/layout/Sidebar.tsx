"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FileText, Droplets } from "lucide-react";
import { cn } from "@/utils/cn"; // Assuming utils/cn exists or I should check. Tailwind merge is used in package.json so I assume there is a utility.

const navigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Reports", href: "/reports", icon: FileText },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="hidden border-r bg-zinc-50/40 dark:bg-zinc-900/40 md:block md:w-64 md:shrink-0">
            <div className="flex h-full flex-col gap-2 p-4">
                <div className="flex h-14 items-center px-2 font-semibold text-lg tracking-tight">
                    <Droplets className="mr-2 h-6 w-6 text-blue-500" />
                    Water Log
                </div>
                <nav className="flex flex-1 flex-col gap-1">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400"
                                        : "text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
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
    );
}
