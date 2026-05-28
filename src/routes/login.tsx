import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [{ title: "Login · Maybell" }],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Signup form
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");

  const { signup } = useAuth();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login(loginEmail, loginPassword);
    setLoading(false);
    if (result.success) {
      navigate({ to: "/" });
    } else {
      setError(result.error ?? "Login failed.");
    }
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (signupPassword !== signupConfirm) {
      setError("Passwords do not match.");
      return;
    }
    if (signupPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    const result = await signup(signupName, signupEmail, signupPhone, signupPassword);
    setLoading(false);
    if (result.success) {
      navigate({ to: "/" });
    } else {
      setError(result.error ?? "Signup failed.");
    }
  }

  return (
    <div className="min-h-screen bg-[var(--cream)] flex flex-col">
      {/* Top bar */}
      <div className="bg-[var(--ivory)] border-b border-[var(--gold)]/20 px-4 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
        <Link to="/" className="flex items-center gap-2 text-[var(--maroon)]/70 hover:text-[var(--maroon)] text-sm transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <Link to="/" className="font-logo text-3xl leading-none">
          <span className="text-gold-gradient">May</span><span className="text-[var(--maroon)]">bell</span>
        </Link>
        <div className="w-24" />
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">Welcome</p>
            <h1 className="font-display text-4xl text-[var(--maroon-deep)]">
              {tab === "login" ? "Sign In" : "Create Account"}
            </h1>
            <p className="font-serif-elegant italic text-[var(--maroon)]/60 mt-2 text-sm">
              {tab === "login"
                ? "Access your Maybell account"
                : "Join the Maybell family today"}
            </p>
          </div>

          {/* Tab switcher */}
          <div className="flex border border-[var(--gold)]/30 mb-8">
            <button
              onClick={() => { setTab("login"); setError(""); }}
              className={`flex-1 py-3 text-[11px] tracking-[0.2em] uppercase transition-all ${
                tab === "login"
                  ? "bg-[var(--maroon)] text-[var(--ivory)]"
                  : "text-[var(--maroon-deep)]/70 hover:text-[var(--maroon)]"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setTab("signup"); setError(""); }}
              className={`flex-1 py-3 text-[11px] tracking-[0.2em] uppercase transition-all ${
                tab === "signup"
                  ? "bg-[var(--maroon)] text-[var(--ivory)]"
                  : "text-[var(--maroon-deep)]/70 hover:text-[var(--maroon)]"
              }`}
            >
              Register
            </button>
          </div>

          <div className="bg-[var(--ivory)] border border-[var(--gold)]/25 p-8 shadow-[0_30px_80px_-50px_rgba(120,30,40,0.3)]">
            {error && (
              <div className="mb-5 px-4 py-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-sm">
                {error}
              </div>
            )}

            {tab === "login" ? (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 pr-10 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-0 top-3 text-[var(--maroon)]/50 hover:text-[var(--maroon)]"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button type="button" className="text-xs text-[var(--maroon)]/60 hover:text-[var(--maroon)] underline underline-offset-2">
                    Forgot password?
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all disabled:opacity-60"
                >
                  {loading ? "Signing in…" : "Sign In"}
                </button>
                <p className="text-center text-xs text-[var(--maroon)]/50 mt-2">
                  Demo: shreya@example.com / password123
                </p>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y-5">
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={signupPhone}
                    onChange={(e) => setSignupPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPass ? "text" : "password"}
                      required
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Min. 6 characters"
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 pr-10 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-0 top-3 text-[var(--maroon)]/50 hover:text-[var(--maroon)]"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    value={signupConfirm}
                    onChange={(e) => setSignupConfirm(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all disabled:opacity-60"
                >
                  {loading ? "Creating account…" : "Create Account"}
                </button>
              </form>
            )}
          </div>

          <p className="text-center text-xs text-[var(--maroon)]/50 mt-6">
            By continuing, you agree to Maybell's{" "}
            <a href="#" className="underline hover:text-[var(--maroon)]">Terms of Service</a>{" "}
            and{" "}
            <a href="#" className="underline hover:text-[var(--maroon)]">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
