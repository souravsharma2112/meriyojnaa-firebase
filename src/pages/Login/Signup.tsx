import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaApple, FaGithub, FaGoogle } from "react-icons/fa";
import Logo from "../../components/ui/Logo/Logo";

type SignupProps = {
  onAuthenticate?: () => void;
};

const Signup: React.FC<SignupProps> = ({ onAuthenticate }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (onAuthenticate) {
      onAuthenticate();
    }
    console.log("Signup", { email, password, confirmPassword });
  };

  const socialButtons = [
    { label: "Continue with Google", icon: <FaGoogle />, bg: "bg-white text-slate-700 border border-slate-200 hover:border-[#5F76EA] hover:text-[#5F76EA]" },
    { label: "Continue with GitHub", icon: <FaGithub />, bg: "bg-[#010944] text-white hover:bg-[#0d1b5f]" },
    { label: "Continue with Apple", icon: <FaApple />, bg: "bg-[#0f172a] text-white hover:bg-[#1e293b]" },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(95,118,234,0.2),_transparent_30%),linear-gradient(135deg,_#f8fbff_0%,_#eef3ff_45%,_#f8fbff_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl overflow-hidden rounded-[32px] border border-slate-200/70 bg-white/90 shadow-[0_25px_80px_rgba(15,23,42,0.16)] backdrop-blur lg:flex-row">
        <div className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#5F76EA] via-[#4b63d5] to-[#010944] p-8 text-white sm:p-10 lg:flex lg:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2),_transparent_35%)]" />
          <div className="relative z-10">
            <div className="mb-8 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium backdrop-blur">
              Build momentum from day one
            </div>
            <div className="mb-8">
              <Logo />
            </div>
            <h1 className="max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
              Create your Yojnaa account
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-blue-50 sm:text-base">
              Invite calm into your routine with beautifully organized tasks, plans, and reminders.
            </p>
          </div>

          <div className="relative z-10 space-y-3">
            {[
              "Set up routines in minutes",
              "Keep every plan in one place",
              "Stay consistent with a clear overview",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-blue-50 backdrop-blur">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-sm font-semibold text-white">
                  ✓
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-8 sm:px-8 lg:px-10">
          <div className="w-full max-w-md rounded-[24px] border border-slate-200/70 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] sm:p-8">
            <div className="mb-6 flex justify-center lg:hidden">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#5F76EA]/10 bg-[#EEF3FF] px-3 py-1 text-sm font-medium text-[#5F76EA]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#5F76EA]" />
                Yojnaa
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#5F76EA]">Create account</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Get started today</h2>
              <p className="mt-2 text-sm text-slate-500">Join thousands of people organizing their life with Yojnaa.</p>
            </div>

            <div className="space-y-3">
              {socialButtons.map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  className={`flex w-full items-center justify-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-md ${btn.bg}`}
                >
                  <span className="text-base">{btn.icon}</span>
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-sm text-slate-500">or sign up with email</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#5F76EA] focus:bg-white focus:ring-2 focus:ring-[#E8EEFF]"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#5F76EA] focus:bg-white focus:ring-2 focus:ring-[#E8EEFF]"
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-[#5F76EA] focus:bg-white focus:ring-2 focus:ring-[#E8EEFF]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#5F76EA] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#5F76EA]/20 transition hover:-translate-y-0.5 hover:bg-[#4b63d5]"
              >
                Create account
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-[#5F76EA] hover:text-[#4b63d5]">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
