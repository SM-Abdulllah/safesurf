import { useState } from "react";
import { Shield, AlertTriangle, X, Volume2, VolumeX, Flag } from "lucide-react";

export default function ThreatAlertModal({
  isOpen,
  onClose,
  threat = {
    type: "phishing",
    title: "Phishing Attempt Detected",
    description:
      "This site is flagged for phishing and may try to steal your personal information, passwords, or financial details.",
    url: "suspicious-bank-site.com",
    severity: "high",
  },
}) {
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  if (!isOpen) return null;

  const getThreatIcon = (type) => {
    switch (type) {
      case "phishing":
        return "🎣";
      case "malware":
        return "🦠";
      case "adult":
        return "🔞";
      case "scam":
        return "💸";
      case "suspicious":
        return "⚠️";
      default:
        return "🛡️";
    }
  };

  const getThreatColor = (severity) => {
    switch (severity) {
      case "high":
        return "text-[#FF4D4D] bg-[#FF4D4D]/10 border-[#FF4D4D]/20";
      case "medium":
        return "text-[#FFC107] bg-[#FFC107]/10 border-[#FFC107]/20";
      case "low":
        return "text-[#30C980] bg-[#30C980]/10 border-[#30C980]/20";
      default:
        return "text-[#FF4D4D] bg-[#FF4D4D]/10 border-[#FF4D4D]/20";
    }
  };

  const handleGoBack = () => {
    // In a real extension, this would navigate back or close the current tab
    console.log("Going back to safety");
    onClose();
  };

  const handleProceedAnyway = () => {
    // In a real extension, this would allow the user to proceed with a warning
    console.log("User chose to proceed anyway");
    onClose();
  };

  const handleReportIssue = () => {
    // In a real extension, this would open a report form
    console.log("Reporting false positive");
    onClose();
  };

  const toggleVoiceAlert = () => {
    setVoiceEnabled(!voiceEnabled);
    // In a real extension, this would control voice playback
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        {/* Modal */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9E9E9] dark:border-[#333333] shadow-2xl max-w-md w-full mx-4 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#E9E9E9] dark:border-[#333333]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#206EFF] rounded-lg flex items-center justify-center">
                <Shield size={20} className="text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#2B2B2B] dark:text-white font-sora">
                  SafeSurf AI
                </h2>
                <p className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  Threat Detected
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-[#7F7F7F] dark:text-[#AAAAAA] hover:text-[#2B2B2B] dark:hover:text-white hover:bg-[#F8F8F8] dark:hover:bg-[#262626] transition-all duration-200"
            >
              <X size={20} />
            </button>
          </div>

          {/* Threat Alert Content */}
          <div className="p-6">
            {/* Threat Icon and Severity */}
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{getThreatIcon(threat.type)}</div>
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${getThreatColor(threat.severity)} mb-4`}
              >
                <AlertTriangle size={16} />
                <span className="font-medium text-sm font-inter uppercase tracking-wide">
                  {threat.severity} Risk
                </span>
              </div>
            </div>

            {/* Threat Information */}
            <div className="space-y-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-[#2B2B2B] dark:text-white mb-2 font-sora text-center">
                  {threat.title}
                </h3>
                <p className="text-[#7F7F7F] dark:text-[#AAAAAA] text-center leading-relaxed font-inter">
                  {threat.description}
                </p>
              </div>

              {/* URL Display */}
              <div className="bg-[#F8F8F8] dark:bg-[#262626] rounded-lg p-3 border border-[#E9E9E9] dark:border-[#404040]">
                <div className="text-xs text-[#7F7F7F] dark:text-[#AAAAAA] mb-1 font-inter">
                  Blocked URL:
                </div>
                <div className="text-sm font-mono text-[#2B2B2B] dark:text-white break-all">
                  {threat.url}
                </div>
              </div>
            </div>

            {/* Voice Alert Control */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <button
                onClick={toggleVoiceAlert}
                className="flex items-center gap-2 px-3 py-2 text-sm text-[#7F7F7F] dark:text-[#AAAAAA] hover:text-[#2B2B2B] dark:hover:text-white transition-colors duration-200 font-inter"
              >
                {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                Voice Alert {voiceEnabled ? "On" : "Off"}
              </button>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {/* Primary Action - Go Back */}
              <button
                onClick={handleGoBack}
                className="w-full h-12 bg-[#206EFF] hover:bg-[#1E5BCC] active:bg-[#1A52B8] text-white font-semibold rounded-lg transition-all duration-200 active:scale-[0.99] font-inter"
              >
                🛡️ Go Back to Safety
              </button>

              {/* Secondary Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleProceedAnyway}
                  className="h-10 px-4 border border-[#FFC107] text-[#FFC107] hover:bg-[#FFC107]/10 rounded-lg font-medium transition-all duration-200 active:scale-[0.99] font-inter"
                >
                  Proceed Anyway
                </button>
                <button
                  onClick={handleReportIssue}
                  className="h-10 px-4 border border-[#D9D9D9] dark:border-[#404040] text-[#7F7F7F] dark:text-[#AAAAAA] hover:text-[#2B2B2B] dark:hover:text-white hover:border-[#C0C0C0] dark:hover:border-[#505050] rounded-lg font-medium transition-all duration-200 active:scale-[0.99] font-inter"
                >
                  <Flag size={16} className="inline mr-1" />
                  Report
                </button>
              </div>
            </div>

            {/* Learn More Link */}
            <div className="text-center mt-4">
              <button className="text-sm text-[#206EFF] hover:text-[#1E5BCC] font-medium transition-colors duration-200 font-inter">
                Learn more about this threat type
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
