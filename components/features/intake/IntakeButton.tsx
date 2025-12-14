"use client";

import { Plus } from "lucide-react";

interface IntakeButtonProps {
    amount: "FULL" | "HALF" | "SIP";
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
    disabled?: boolean;
}

export function IntakeButton({
    amount,
    label,
    icon,
    onClick,
    disabled
}: IntakeButtonProps) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            data-amount={amount}
            className={
                "group relative flex flex-col items-center justify-center gap-2 rounded-2xl bg-white p-4 text-zinc-900 shadow-sm ring-1 ring-zinc-200 transition-all hover:bg-zinc-50 hover:ring-zinc-300 active:scale-95 disabled:opacity-50 dark:bg-zinc-900 dark:text-zinc-100 dark:ring-zinc-800 dark:hover:bg-zinc-800"
            }
        >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                {icon}
            </div>
            <span className="font-medium text-sm">{label}</span>
            <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
                <Plus className="h-4 w-4 text-zinc-400" />
            </div>
        </button>
    );
}
