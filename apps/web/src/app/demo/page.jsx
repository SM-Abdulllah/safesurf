import { useState } from "react";
import { Shield, AlertTriangle, Play } from "lucide-react";
import ThreatAlertModal from "@/components/ThreatAlertModal";

export default function DemoPage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedThreat, setSelectedThreat] = useState(null);

  const threatExamples = [
    {
      type: "phishing",
      title: "Phishing Attempt Detected",
      description:
        "This site is flagged for phishing and may try to steal your personal information, passwords, or financial details.",
      url: "fake-bank-login.suspicious-site.com",
      severity: "high",
    },
    {
      type: "malware",
      title: "Malicious Software Detected",
      description:
        "This download contains malware that could harm your computer or steal your data.",
      url: "malicious-download.bad-site.org/virus.exe",
      severity: "critical",
    },
    {
      type: "adult",
      title: "Adult Content Blocked",
      description:
        "This site contains adult content and has been blocked by your parental controls.",
      url: "adult-content-site.com",
      severity: "medium",
    },
    {
      type: "scam",
      title: "Online Scam Detected",
      description:
        "This site appears to be a scam attempting to trick users into providing money or personal information.",
      url: "fake-lottery-winner.scam-site.net",
      severity: "high",
    },
  ];

  const handleDemoClick = (threat) => {
    setSelectedThreat(threat);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-[#F3F3F3] dark:bg-[#0A0A0A]">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E1E1E] border-b border-[#E4E4E4] dark:border-[#333333] p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#206EFF] rounded-xl flex items-center justify-center">
                <Shield size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#2B2B2B] dark:text-white font-sora">
                  SafeSurf AI Demo
                </h1>
                <p className="text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                  See how our AI protection works in real-time
                </p>
              </div>
            </div>
            <a
              href="/"
              className="px-4 py-2 border border-[#D9D9D9] dark:border-[#404040] text-[#2B2B2B] dark:text-white rounded-lg font-medium hover:border-[#206EFF]/50 transition-colors font-inter"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Introduction */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E4E4E4] dark:border-[#333333] p-8 mb-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-[#206EFF]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Play size={32} className="text-[#206EFF]" />
            </div>
            <h2 className="text-2xl font-bold text-[#2B2B2B] dark:text-white mb-4 font-sora">
              Interactive Threat Detection Demo
            </h2>
            <p className="text-[#7F7F7F] dark:text-[#AAAAAA] max-w-2xl mx-auto font-inter">
              Click on any threat scenario below to see how SafeSurf AI would
              protect you with clear explanations and smart recommendations.
            </p>
          </div>
        </div>

        {/* Threat Scenarios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {threatExamples.map((threat, index) => {
            const getSeverityColor = (severity) => {
              switch (severity) {
                case "critical":
                  return "border-[#FF4D4D]/20 bg-[#FF4D4D]/5 hover:bg-[#FF4D4D]/10";
                case "high":
                  return "border-[#FF4D4D]/20 bg-[#FF4D4D]/5 hover:bg-[#FF4D4D]/10";
                case "medium":
                  return "border-[#FFC107]/20 bg-[#FFC107]/5 hover:bg-[#FFC107]/10";
                case "low":
                  return "border-[#30C980]/20 bg-[#30C980]/5 hover:bg-[#30C980]/10";
                default:
                  return "border-[#E4E4E4] bg-white hover:bg-[#F8F8F8]";
              }
            };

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
                default:
                  return "⚠️";
              }
            };

            return (
              <button
                key={index}
                onClick={() => handleDemoClick(threat)}
                className={`text-left p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer active:scale-[0.99] ${getSeverityColor(threat.severity)} dark:bg-[#1E1E1E] dark:border-[#333333] dark:hover:bg-[#262626]`}
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{getThreatIcon(threat.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-[#2B2B2B] dark:text-white font-sora">
                        {threat.title}
                      </h3>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          threat.severity === "critical"
                            ? "bg-[#FF4D4D]/20 text-[#FF4D4D]"
                            : threat.severity === "high"
                              ? "bg-[#FF4D4D]/20 text-[#FF4D4D]"
                              : threat.severity === "medium"
                                ? "bg-[#FFC107]/20 text-[#FFC107]"
                                : "bg-[#30C980]/20 text-[#30C980]"
                        } font-inter uppercase`}
                      >
                        {threat.severity}
                      </span>
                    </div>
                    <p className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] mb-3 font-inter">
                      {threat.description}
                    </p>
                    <div className="bg-[#F8F8F8] dark:bg-[#262626] rounded-lg p-2 mb-3">
                      <div className="text-xs text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                        Blocked URL:
                      </div>
                      <div className="text-sm font-mono text-[#2B2B2B] dark:text-white break-all">
                        {threat.url}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Play size={14} className="text-[#206EFF]" />
                      <span className="text-sm font-medium text-[#206EFF] font-inter">
                        Click to see protection in action
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Features Highlight */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E4E4E4] dark:border-[#333333] p-8">
          <h3 className="text-xl font-bold text-[#2B2B2B] dark:text-white mb-6 font-sora text-center">
            What Makes SafeSurf AI Different
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#206EFF]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <AlertTriangle size={24} className="text-[#206EFF]" />
              </div>
              <h4 className="font-semibold text-[#2B2B2B] dark:text-white mb-2 font-inter">
                Clear Explanations
              </h4>
              <p className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                AI explains threats in simple terms, helping you understand why
                something is dangerous
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#30C980]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Shield size={24} className="text-[#30C980]" />
              </div>
              <h4 className="font-semibold text-[#2B2B2B] dark:text-white mb-2 font-inter">
                Real-time Protection
              </h4>
              <p className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                Blocks threats instantly as you browse, before they can cause
                harm
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#FFC107]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Play size={24} className="text-[#FFC107]" />
              </div>
              <h4 className="font-semibold text-[#2B2B2B] dark:text-white mb-2 font-inter">
                User Choice
              </h4>
              <p className="text-sm text-[#7F7F7F] dark:text-[#AAAAAA] font-inter">
                Always gives you options - go back to safety, proceed with
                caution, or report issues
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Threat Alert Modal */}
      <ThreatAlertModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        threat={selectedThreat}
      />
    </div>
  );
}
