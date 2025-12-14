import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { signOut } from "@/actions/auth";
import { MobileNav } from "@/components/layout/MobileNav";

export async function Header() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    return (
        <header className="flex h-14 items-center gap-4 border-b bg-background px-6 lg:h-[60px]">
            <div className="flex-1 flex items-center gap-4">
                <MobileNav />
                <span className="font-semibold md:hidden">Water Log</span>
            </div>
            <div className="flex items-center gap-4">
                {user ? (
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-zinc-500 hidden sm:inline-block">
                            {user.email}
                        </span>
                        <form action={signOut}>
                            <button
                                className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors"
                            >
                                Logout
                            </button>
                        </form>
                    </div>
                ) : (
                    <Link
                        href="/login"
                        className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors"
                    >
                        Login
                    </Link>
                )}
            </div>
        </header>
    );
}
