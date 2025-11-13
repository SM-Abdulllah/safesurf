import { useState } from "react";
import { Shield, Eye, EyeOff } from "lucide-react";
import useAuth from "@/utils/useAuth";

export default function SignUpPage() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { signUpWithCredentials, signInWithGoogle } = useAuth();

  const handleCredentialsSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }

    try {
      await signUpWithCredentials({
        name,
        email,
        password,
        callbackUrl: "/dashboard",
        redirect: true,
      });
    } catch (err) {
      const errorMessages = {
        OAuthSignin:
          "Couldn't start sign-up. Please try again or use a different method.",
        OAuthCallback: "Sign-up failed after redirecting. Please try again.",
        OAuthCreateAccount:
          "Couldn't create an account with this sign-up option. Try another one.",
        EmailCreateAccount:
          "This email can't be used. It may already be registered.",
        Callback: "Something went wrong during sign-up. Please try again.",
        OAuthAccountNotLinked:
          "This account is linked to a different sign-up method. Try another one.",
        CredentialsSignin:
          "Invalid email or password. If you already have an account, try signing in instead.",
        AccessDenied: "You don't have permission to sign up.",
        Configuration:
          "Sign-up isn't working right now. Please try again later.",
        Verification: "Your sign-up link has expired. Request a new one.",
      };

      setError(
        errorMessages[err.message] || "Something went wrong. Please try again.",
      );
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setGoogleLoading(true);
    setError(null);

    try {
      await signInWithGoogle({
        callbackUrl: "/dashboard",
        redirect: true,
      });
    } catch (err) {
      setError("Failed to sign up with Google. Please try again.");
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F3F3F3] to-[#E8E8E8] dark:from-[#0A0A0A] dark:to-[#1A1A1A] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#206EFF] rounded-2xl mb-4">
            <Shield size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#2B2B2B] dark:text-white font-sora">
            SafeSurf AI
          </h1>
          <p className="text-[#7F7F7F] dark:text-[#AAAAAA] mt-2 font-inter">
            Secure browsing powered by AI
          </p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9E9E9] dark:border-[#333333] p-6 md:p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-[#2B2B2B] dark:text-white mb-6 text-center font-sora">
            Create Your Account
          </h2>

          {/* Google Sign Up Button */}
          <button
            onClick={handleGoogleSignUp}
            disabled={googleLoading || loading}
            className="w-full flex items-center justify-center gap-3 h-12 px-4 border border-[#D9D9D9] dark:border-[#404040] rounded-lg bg-white dark:bg-[#262626] text-[#4D4D4D] dark:text-[#B0B0B0] font-medium transition-all duration-200 hover:bg-[#F8F8F8] dark:hover:bg-[#2A2A2A] hover:border-[#C0C0C0] dark:hover:border-[#505050] active:bg-[#F0F0F0] dark:active:bg-[#333333] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed mb-6 font-inter"
          >
            {googleLoading ? (
              <div className="w-5 h-5 border-2 border-[#D9D9D9] border-t-[#4D4D4D] rounded-full animate-spin"></div>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            )}
            Sign up with Google
          </button>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E9E9E9] dark:border-[#333333]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white dark:bg-[#1E1E1E] text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                or sign up with email
              </span>
            </div>
          </div>

          <form onSubmit={handleCredentialsSignUp} className="space-y-5">
            {/* Name Field */}
            <div>
              <label className="block text-sm font-medium text-[#4D4D4D] dark:text-[#B0B0B0] mb-2 font-inter">
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full h-12 px-4 border border-[#D9D9D9] dark:border-[#404040] rounded-lg bg-white dark:bg-[#262626] text-[#2B2B2B] dark:text-white placeholder-[#7F7F7F] dark:placeholder-[#777777] font-inter transition-all duration-200 focus:border-[#206EFF] dark:focus:border-[#206EFF] focus:ring-2 focus:ring-[#206EFF]/20 focus:outline-none"
                required
              />
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-[#4D4D4D] dark:text-[#B0B0B0] mb-2 font-inter">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full h-12 px-4 border border-[#D9D9D9] dark:border-[#404040] rounded-lg bg-white dark:bg-[#262626] text-[#2B2B2B] dark:text-white placeholder-[#7F7F7F] dark:placeholder-[#777777] font-inter transition-all duration-200 focus:border-[#206EFF] dark:focus:border-[#206EFF] focus:ring-2 focus:ring-[#206EFF]/20 focus:outline-none"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-[#4D4D4D] dark:text-[#B0B0B0] mb-2 font-inter">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full h-12 px-4 pr-12 border border-[#D9D9D9] dark:border-[#404040] rounded-lg bg-white dark:bg-[#262626] text-[#2B2B2B] dark:text-white placeholder-[#7F7F7F] dark:placeholder-[#777777] font-inter transition-all duration-200 focus:border-[#206EFF] dark:focus:border-[#206EFF] focus:ring-2 focus:ring-[#206EFF]/20 focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#7F7F7F] dark:text-[#777777] hover:text-[#4D4D4D] dark:hover:text-[#B0B0B0] transition-colors duration-200"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm font-medium text-[#4D4D4D] dark:text-[#B0B0B0] mb-2 font-inter">
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full h-12 px-4 pr-12 border border-[#D9D9D9] dark:border-[#404040] rounded-lg bg-white dark:bg-[#262626] text-[#2B2B2B] dark:text-white placeholder-[#7F7F7F] dark:placeholder-[#777777] font-inter transition-all duration-200 focus:border-[#206EFF] dark:focus:border-[#206EFF] focus:ring-2 focus:ring-[#206EFF]/20 focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#7F7F7F] dark:text-[#777777] hover:text-[#4D4D4D] dark:hover:text-[#B0B0B0] transition-colors duration-200"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-[#FF4D4D]/10 border border-[#FF4D4D]/20 rounded-lg">
                <p className="text-sm text-[#FF4D4D] font-inter">{error}</p>
              </div>
            )}

            {/* Terms Agreement */}
            <div className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
              By creating an account, you agree to our{" "}
              <a
                href="/terms"
                className="text-[#206EFF] hover:text-[#1E5BCC] font-medium"
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="/privacy"
                className="text-[#206EFF] hover:text-[#1E5BCC] font-medium"
              >
                Privacy Policy
              </a>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={loading || googleLoading}
              className="w-full h-12 bg-[#206EFF] hover:bg-[#1E5BCC] active:bg-[#1A52B8] text-white font-semibold rounded-lg transition-all duration-200 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed font-inter"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Creating account...
                </div>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Sign In Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
              Already have an account?{" "}
              <a
                href={`/account/signin${typeof window !== "undefined" ? window.location.search : ""}`}
                className="text-[#206EFF] hover:text-[#1E5BCC] font-medium transition-colors duration-200"
              >
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
