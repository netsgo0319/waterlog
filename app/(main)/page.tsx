import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { DailySummary } from "@/components/features/intake/DailySummary";
import { HistoryContainer } from "@/components/features/history/history-container";
import { IntakeLog } from "@/components/features/intake/DailySummary";

// Let's define the type here or import it if I exported it.
// I didn't export IntakeLog in DailySummary.tsx explicitly, just defined it.
// I'll redefine it here to be safe and match Supabase response.

export const dynamic = "force-dynamic";

export default async function Home() {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    // Get start of today (local time calculation on server is tricky, using UTC start of day for now)
    // Ideally we use user's timezone.
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const { data: logs, error } = await supabase
        .from("intake_logs")
        .select("*")
        .eq("user_id", user.id)
        .gte("created_at", today.toISOString())
        .order("created_at", { ascending: true });

    if (error) {
        console.error("Error fetching logs:", error);
    }

    // Cast to valid type matching component props
    const formattedLogs: IntakeLog[] = (logs || []).map(log => ({
        id: log.id,
        amount_level: log.amount_level as "FULL" | "HALF" | "SIP",
        created_at: log.created_at
    }));

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-zinc-50 dark:bg-black">
            <div className="w-full max-w-md">
                <header className="mb-8 flex items-center justify-between">
                    <h1 className="text-xl font-bold">Water Log</h1>
                    {/* Placeholder for user menu / logout */}
                    <div className="text-sm text-zinc-500">{user.email}</div>
                </header>
                <DailySummary initialLogs={formattedLogs} />

                <div className="mt-12 w-full">
                    <HistoryContainer />
                </div>
            </div>
        </main>
    );
}
