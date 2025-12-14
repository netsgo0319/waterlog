"use client";

import { useOptimistic, useTransition } from "react";
import { IntakeButton } from "./IntakeButton";
import { logIntake } from "@/actions/intake";
import { GlassWater, CupSoda, Coffee } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";

export type IntakeLog = {
    id: number;
    amount_level: "FULL" | "HALF" | "SIP";
    created_at: string;
};

interface DailySummaryProps {
    initialLogs: IntakeLog[];
}

export function DailySummary({ initialLogs }: DailySummaryProps) {
    const [optimisticLogs, addOptimisticLog] = useOptimistic(
        initialLogs,
        (state, newLog: IntakeLog) => [...state, newLog]
    );
    const [isPending, startTransition] = useTransition();

    const handleIntake = async (amount: "FULL" | "HALF" | "SIP") => {
        startTransition(async () => {
            // 1. Optimistic Update
            const tempId = Math.random(); // Temporary ID
            addOptimisticLog({
                id: tempId,
                amount_level: amount,
                created_at: new Date().toISOString(),
            });

            // 2. Server Action
            try {
                await logIntake(amount);
            } catch (e) {
                console.error("Failed to log intake", e);
                // In a real app, we might want to revert the optimistic update or show a toast
            }
        });
    };

    // Calculate totals for display
    const totalCount = optimisticLogs.length;

    return (
        <div className="w-full max-w-md space-y-8">
            {/* Summary Section */}
            <div className="text-center space-y-2">
                <h2 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {totalCount} <span className="text-lg font-medium text-zinc-500">cups today</span>
                </h2>
                <p className="text-sm text-zinc-500">Keep hydrated!</p>
            </div>

            {/* Buttons Grid */}
            <div className="grid grid-cols-3 gap-4">
                <IntakeButton
                    amount="FULL"
                    label="Full Cup"
                    icon={<GlassWater className="h-6 w-6" />}
                    onClick={() => handleIntake("FULL")}
                    disabled={isPending}
                />
                <IntakeButton
                    amount="HALF"
                    label="Half Cup"
                    icon={<CupSoda className="h-6 w-6" />}
                    onClick={() => handleIntake("HALF")}
                    disabled={isPending}
                />
                <IntakeButton
                    amount="SIP"
                    label="Sip"
                    icon={<Coffee className="h-6 w-6" />}
                    onClick={() => handleIntake("SIP")}
                    disabled={isPending}
                />
            </div>

            {/* Recent Activity (Optional / Debug) */}
            <div className="mt-8">
                <h3 className="text-sm font-medium text-zinc-500 mb-4">Recent Activity</h3>
                <ul className="space-y-2">
                    {optimisticLogs.slice().reverse().map((log) => (
                        <li key={log.id} className="flex items-center justify-between p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900">
                            <span className="text-sm font-medium">
                                {log.amount_level === "FULL" && "Full Cup"}
                                {log.amount_level === "HALF" && "Half Cup"}
                                {log.amount_level === "SIP" && "Sip"}
                            </span>
                            <span className="text-xs text-zinc-400" suppressHydrationWarning={true}>
                                {format(new Date(log.created_at), "a h:mm", { locale: ko })}
                            </span>
                        </li>
                    ))}
                    {optimisticLogs.length === 0 && (
                        <li className="text-sm text-zinc-400 text-center py-4">No logs yet today.</li>
                    )}
                </ul>
            </div>
        </div>
    );
}
