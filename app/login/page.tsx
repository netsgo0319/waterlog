import { login, signup } from '@/actions/auth'

export default function LoginPage({
    searchParams,
}: {
    searchParams: { message: string }
}) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <form className="flex flex-col w-full max-w-md p-8 gap-4 border rounded-lg shadow-sm">
                <h1 className="text-2xl font-bold mb-4">Water Log Login</h1>

                <label className="text-sm font-medium" htmlFor="email">
                    Email
                </label>
                <input
                    className="rounded-md px-4 py-2 border bg-background"
                    name="email"
                    placeholder="you@example.com"
                    required
                />

                <label className="text-sm font-medium" htmlFor="password">
                    Password
                </label>
                <input
                    className="rounded-md px-4 py-2 border bg-background"
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    required
                />

                <button
                    formAction={login}
                    className="bg-primary text-primary-foreground rounded-md px-4 py-2 mt-4 hover:bg-primary/90"
                >
                    Sign In
                </button>
                <button
                    formAction={signup}
                    className="border rounded-md px-4 py-2 text-foreground hover:bg-muted"
                >
                    Sign Up
                </button>

                {searchParams?.message && (
                    <p className="mt-4 text-destructive text-center text-sm">
                        {searchParams.message}
                    </p>
                )}
            </form>
        </div>
    )
}
