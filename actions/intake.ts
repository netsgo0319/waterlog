"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function logIntake(amountLevel: "FULL" | "HALF" | "SIP") {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        throw new Error("Unauthorized");
    }

    const { error } = await supabase.from("intake_logs").insert({
        user_id: user.id,
        amount_level: amountLevel,
    });

    if (error) {
        console.error("Error logging intake:", error);
        throw new Error("Failed to log intake");
    }

    revalidatePath("/");
}

export async function deleteIntake(logId: number) {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        throw new Error("Unauthorized");
    }

    const { error } = await supabase
        .from("intake_logs")
        .delete()
        .eq("id", logId)
        .eq("user_id", user.id);

    if (error) {
        console.error("Error deleting intake:", error);
        throw new Error("Failed to delete intake");
    }

    revalidatePath("/");
}
