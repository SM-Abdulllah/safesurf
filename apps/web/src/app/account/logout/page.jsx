import { Shield } from "lucide-react";
import useAuth from "@/utils/useAuth";

export default function LogoutPage() {
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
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

        {/* Sign Out Form */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9E9E9] dark:border-[#333333] p-6 md:p-8 shadow-xl text-center">
          <h2 className="text-2xl font-bold text-[#2B2B2B] dark:text-white mb-4 font-sora">
            Sign Out
          </h2>

          <p className="text-[#7F7F7F] dark:text-[#AAAAAA] mb-8 font-inter">
            Are you sure you want to sign out of your SafeSurf AI account?
          </p>

          <button
            onClick={handleSignOut}
            className="w-full h-12 bg-[#206EFF] hover:bg-[#1E5BCC] active:bg-[#1A52B8] text-white font-semibold rounded-lg transition-all duration-200 active:scale-[0.99] font-inter"
          >
            Sign Out
          </button>

          <div className="mt-4">
            <a
              href="/dashboard"
              className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] hover:text-[#206EFF] dark:hover:text-[#206EFF] font-inter transition-colors duration-200"
            >
              Cancel and go back to dashboard
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
