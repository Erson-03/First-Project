import {
  type FormEvent,
  type ReactNode,
  useState,
} from "react";

import {
  ArrowRight,
  BarChart3,
  Check,
  DollarSign,
  Eye,
  EyeOff,
  FileText,
  Landmark,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";

import {
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "@/state/AuthContext";

type AuthMode = "login" | "signup";

type LocationState = {
  from?: string;
};

export default function Login() {
  const [mode, setMode] = useState<AuthMode>("login");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] =
    useState(false);

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] = useState<
    "success" | "error" | ""
  >("");

  const [isLoading, setIsLoading] = useState(false);

  const {
    login,
    register,
    isAuthenticated,
  } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const locationState =
    location.state as LocationState | null;

  const destination = locationState?.from || "/";

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  function changeMode(newMode: AuthMode) {
    setMode(newMode);
    setMessage("");
    setMessageType("");
    setShowPassword(false);

    setFullName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");
    setMessageType("");
    setIsLoading(true);

    window.setTimeout(() => {
      if (mode === "signup") {
        if (!fullName.trim()) {
          setMessage("Please enter your full name.");
          setMessageType("error");
          setIsLoading(false);
          return;
        }

        if (!email.trim()) {
          setMessage("Please enter your email address.");
          setMessageType("error");
          setIsLoading(false);
          return;
        }

        if (password.length < 6) {
          setMessage(
            "Password must contain at least 6 characters."
          );
          setMessageType("error");
          setIsLoading(false);
          return;
        }

        if (password !== confirmPassword) {
          setMessage("Passwords do not match.");
          setMessageType("error");
          setIsLoading(false);
          return;
        }

        const success = register(
          fullName.trim(),
          email.trim(),
          password
        );

        if (success) {
          setMode("login");
          setMessage(
            "Account created successfully. You can now sign in."
          );
          setMessageType("success");

          setFullName("");
          setPassword("");
          setConfirmPassword("");
        } else {
          setMessage("Unable to create your account.");
          setMessageType("error");
        }

        setIsLoading(false);
        return;
      }

      const success = login(
        email.trim(),
        password,
        rememberMe
      );

      if (success) {
        setMessage(
          "Login successful. Opening your workspace..."
        );

        setMessageType("success");

        window.setTimeout(() => {
          navigate(destination, {
            replace: true,
          });
        }, 500);
      } else {
        setMessage(
          "Incorrect email or password. Create an account first."
        );

        setMessageType("error");
      }

      setIsLoading(false);
    }, 500);
  }

  return (
    <main className="min-h-screen bg-white">
      <section className="grid min-h-screen lg:grid-cols-[48%_52%]">
        {/* LEFT SIDE */}
        <aside className="relative hidden overflow-hidden bg-[#17060d] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          {/* Background gradients */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(124,15,46,0.45),transparent_35%),radial-gradient(circle_at_15%_85%,rgba(143,17,52,0.38),transparent_40%),linear-gradient(135deg,#13050b_0%,#300914_52%,#17050c_100%)]" />

          {/* Decorative city shapes */}
          <div className="absolute bottom-0 right-0 h-[70%] w-[65%] opacity-25">
            <div className="absolute bottom-0 right-[12%] h-[62%] w-16 bg-[#6b1029]" />
            <div className="absolute bottom-0 right-[26%] h-[45%] w-20 bg-[#580d22]" />
            <div className="absolute bottom-0 right-[42%] h-[34%] w-14 bg-[#710f2d]" />
            <div className="absolute bottom-0 right-[2%] h-[38%] w-12 bg-[#480a1b]" />
          </div>

          {/* Gold diagonal edge */}
          <div className="absolute -right-8 top-0 h-full w-14 rotate-[7deg] bg-[#e0a72f]" />

          <div className="relative z-10">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#490d20] text-[#efb63e]">
                <Landmark size={31} />
              </div>

              <div>
                <p className="text-lg font-bold tracking-[0.08em]">
                  PATRIOT PACIFIC
                </p>

                <p className="mt-1 text-[10px] font-semibold tracking-[0.35em] text-[#e4d3d8]">
                  FINANCIAL CORP
                </p>
              </div>
            </div>

            {/* Main text */}
            <div className="mt-24 max-w-lg">
              <h1 className="text-5xl font-bold leading-[1.25] tracking-tight xl:text-6xl">
                Your Pipeline.
                <br />

                Your Performance.
                <br />

                <span className="text-[#e6ad37]">
                  Your Success.
                </span>
              </h1>

              <p className="mt-7 max-w-sm text-lg leading-8 text-[#dfd2d7]">
                Everything you need to grow your loan
                business.
              </p>

              <div className="mt-7 h-1 w-16 rounded-full bg-[#e6ad37]" />
            </div>

            {/* Features */}
            <div className="mt-10 space-y-6">
              <FeatureItem
                icon={<BarChart3 size={22} />}
                label="Real-time Loan Tracking"
              />

              <FeatureItem
                icon={<DollarSign size={22} />}
                label="Commission Management"
              />

              <FeatureItem
                icon={<FileText size={22} />}
                label="Document Organization"
              />

              <FeatureItem
                icon={<UsersRound size={22} />}
                label="User & Access Control"
              />
            </div>
          </div>

          <div className="relative z-10 text-xs text-[#b89ca5]">
            © 2026 Patriot Pacific Financial Corp.
          </div>
        </aside>

        {/* RIGHT SIDE */}
        <section className="flex min-h-screen items-center justify-center bg-[#fffdfc] px-5 py-10 sm:px-10 lg:px-16">
          <div className="w-full max-w-2xl">
            {/* Mobile branding */}
            <div className="mb-9 flex items-center gap-3 lg:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5a0d24] text-[#efb63e]">
                <Landmark size={25} />
              </div>

              <div>
                <p className="font-bold tracking-wide text-[#4c0d1d]">
                  PATRIOT PACIFIC
                </p>

                <p className="text-[9px] tracking-[0.25em] text-[#96757f]">
                  FINANCIAL CORP
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-[#9e1736]">
              <button
                type="button"
                onClick={() => changeMode("login")}
                className={`px-5 py-4 text-sm font-bold uppercase tracking-wide transition ${
                  mode === "login"
                    ? "bg-gradient-to-r from-[#7c0d29] to-[#a41738] text-white"
                    : "bg-white text-[#7c0d29] hover:bg-[#fff3f5]"
                }`}
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={() => changeMode("signup")}
                className={`px-5 py-4 text-sm font-bold uppercase tracking-wide transition ${
                  mode === "signup"
                    ? "bg-gradient-to-r from-[#7c0d29] to-[#a41738] text-white"
                    : "bg-white text-[#7c0d29] hover:bg-[#fff3f5]"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Heading */}
            <div className="mt-12 text-center">
              <h2 className="text-4xl font-bold text-[#710d25]">
                {mode === "login"
                  ? "Welcome back!"
                  : "Create your account"}
              </h2>

              <p className="mt-3 text-base text-[#817277]">
                {mode === "login"
                  ? "Sign in to continue"
                  : "Sign up to access your workspace"}
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-5"
            >
              {mode === "signup" && (
                <InputField
                  label="Full Name"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={setFullName}
                  icon={<UserRound size={20} />}
                  autoComplete="name"
                />
              )}

              <InputField
                label="Email Address"
                type="email"
                placeholder="name@patriotpacific.com"
                value={email}
                onChange={setEmail}
                icon={<Mail size={20} />}
                autoComplete="email"
              />

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-[#31292c]"
                >
                  Password
                </label>

                <div className="group relative">
                  <LockKeyhole
                    size={20}
                    className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8d8588] group-focus-within:text-[#8c1230]"
                  />

                  <input
                    id="password"
                    type={
                      showPassword ? "text" : "password"
                    }
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Enter your password"
                    required
                    minLength={6}
                    autoComplete={
                      mode === "login"
                        ? "current-password"
                        : "new-password"
                    }
                    className="w-full rounded-xl border border-[#ded8da] bg-white py-4 pl-14 pr-14 text-base text-[#30282b] outline-none transition placeholder:text-[#a8a0a3] focus:border-[#941532] focus:ring-4 focus:ring-[#941532]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (current) => !current
                      )
                    }
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-[#80777a] hover:text-[#7c0d29]"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={21} />
                    ) : (
                      <Eye size={21} />
                    )}
                  </button>
                </div>
              </div>

              {mode === "signup" && (
                <InputField
                  label="Confirm Password"
                  type={
                    showPassword ? "text" : "password"
                  }
                  placeholder="Enter your password again"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  icon={<LockKeyhole size={20} />}
                  autoComplete="new-password"
                />
              )}

              {mode === "login" && (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <label className="flex cursor-pointer items-center gap-3 text-sm text-[#3c3336]">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded border ${
                        rememberMe
                          ? "border-[#991533] bg-[#991533] text-white"
                          : "border-[#cfc5c8] bg-white"
                      }`}
                    >
                      {rememberMe && (
                        <Check size={14} />
                      )}
                    </span>

                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(event) =>
                        setRememberMe(
                          event.target.checked
                        )
                      }
                      className="sr-only"
                    />

                    Remember me
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setMessage(
                        "Password recovery will be connected to the backend later."
                      );

                      setMessageType("success");
                    }}
                    className="text-left text-sm font-medium text-[#8c1230] hover:underline sm:text-right"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {message && (
                <div
                  role="alert"
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    messageType === "error"
                      ? "border-red-200 bg-red-50 text-red-700"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="group flex w-full items-center justify-center gap-4 rounded-xl bg-gradient-to-r from-[#6f0b24] to-[#a51538] px-6 py-4 text-lg font-semibold text-white shadow-[0_12px_25px_rgba(126,13,42,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(126,13,42,0.30)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading
                  ? "Please wait..."
                  : mode === "login"
                    ? "Sign In"
                    : "Create Account"}

                {!isLoading && (
                  <ArrowRight
                    size={23}
                    className="transition group-hover:translate-x-1"
                  />
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-8 flex items-center gap-5">
              <div className="h-px flex-1 bg-[#ded8da]" />

              <span className="text-sm text-[#84777c]">
                or continue with
              </span>

              <div className="h-px flex-1 bg-[#ded8da]" />
            </div>

            {/* Social buttons */}
            <div className="grid gap-3 sm:grid-cols-3">
              <SocialButton
                name="Google"
                symbol="G"
              />

              <SocialButton
                name="Microsoft"
                symbol="⊞"
              />

              <SocialButton
                name="Apple"
                symbol="●"
              />
            </div>

            {/* Change form */}
            <p className="mt-10 text-center text-sm text-[#665a5e]">
              {mode === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() =>
                  changeMode(
                    mode === "login"
                      ? "signup"
                      : "login"
                  )
                }
                className="ml-2 font-bold text-[#8c1230] hover:underline"
              >
                {mode === "login"
                  ? "Sign up"
                  : "Sign in"}
              </button>
            </p>
          </div>
        </section>
      </section>
    </main>
  );
}

function InputField({
  label,
  type,
  placeholder,
  value,
  onChange,
  icon,
  autoComplete,
}: {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  icon: ReactNode;
  autoComplete?: string;
}) {
  const id = label
    .toLowerCase()
    .replaceAll(" ", "-");

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-[#31292c]"
      >
        {label}
      </label>

      <div className="group relative">
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8d8588] group-focus-within:text-[#8c1230]">
          {icon}
        </span>

        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
          placeholder={placeholder}
          required
          autoComplete={autoComplete}
          className="w-full rounded-xl border border-[#ded8da] bg-white py-4 pl-14 pr-5 text-base text-[#30282b] outline-none transition placeholder:text-[#a8a0a3] focus:border-[#941532] focus:ring-4 focus:ring-[#941532]/10"
        />
      </div>
    </div>
  );
}

function FeatureItem({
  icon,
  label,
}: {
  icon: ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c48e25]/70 bg-[#2a0a14] text-[#e6ad37]">
        {icon}
      </div>

      <p className="text-base text-[#f0e5e9]">
        {label}
      </p>
    </div>
  );
}

function SocialButton({
  name,
  symbol,
}: {
  name: string;
  symbol: string;
}) {
  function handleSocialLogin() {
    window.alert(
      `${name} login will be connected later.`
    );
  }

  return (
    <button
      type="button"
      onClick={handleSocialLogin}
      className="flex items-center justify-center gap-3 rounded-xl border border-[#d9d1d3] bg-white px-4 py-3.5 text-sm font-medium text-[#332a2d] transition hover:border-[#9b1937] hover:bg-[#fff7f8]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full text-base font-bold">
        {symbol}
      </span>

      {name}
    </button>
  );
}