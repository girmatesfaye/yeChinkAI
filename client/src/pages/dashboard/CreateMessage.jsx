import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RefreshCw,
  Copy,
  Check,
  AlertCircle,
  Sparkles,
  Coins,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/common/Button";
import { Input } from "../../components/common/Input";
import { Card } from "../../components/common/Card";
import { cn } from "../../utils/cn";
import { createMessage } from "../../services/messageService";
import { getCurrentUser } from "../../services/authService";

const Tones = [
  {
    id: "respectful",
    label: "Respectful",
    emoji: "🙏",
    desc: "Polite & formal",
  },
  { id: "funny", label: "Funny", emoji: "😂", desc: "Light & humorous" },
  { id: "sad", label: "Emotional", emoji: "😭", desc: "Heartfelt & sincere" },
];

export const CreateMessage = () => {
  const [loading, setLoading] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState(null);
  const [tone, setTone] = useState("respectful");
  const [copied, setCopied] = useState(false);
  const [credits, setCredits] = useState(0);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showOutOfCreditsModal, setShowOutOfCreditsModal] = useState(false);

  const [formData, setFormData] = useState({
    recipientName: "",
    relationship: "Uncle",
    reason: "",
    amount: "",
  });

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setCredits(user.credits);
    }

    // Check for welcome modal logic
    const showWelcome = localStorage.getItem("showWelcomeModal");
    if (showWelcome === "true") {
      setShowWelcomeModal(true);
      localStorage.removeItem("showWelcomeModal");
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setGeneratedMessage(null);

    try {
      const result = await createMessage({
        recipientName: formData.recipientName,
        relationship: formData.relationship,
        reason: formData.reason,
        tone: tone,
        amount: formData.amount || 500,
        theme: "Money Request",
      });

      setGeneratedMessage(result);
      setCredits((prev) => Math.max(0, prev - 1));
    } catch (error) {
      if (credits <= 0) {
        setShowOutOfCreditsModal(true);
      } else {
        console.error("Failed to generate message", error);
        alert(error.response?.data?.message || "Failed to generate message");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedMessage?.slug) {
      const link = `${window.location.origin}/msg/${generatedMessage.slug}`;
      navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-3xl mx-auto space-y-8"
    >
      {/* Header */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col md:flex-row md:items-start justify-between gap-6"
      >
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
            Create{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
              AI Message
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Let AI craft the perfect message for your money request
          </p>
        </div>

        {/* Credit Display */}
        <div className="flex flex-col items-start md:items-end gap-2">
          <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 rounded-full border border-brand-primary/20">
            <Coins className="w-5 h-5 text-brand-primary" />
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              {credits}
            </span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              credits
            </span>
          </div>
          {credits < 5 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-3 py-1.5 rounded-lg text-sm font-medium border border-amber-200 dark:border-amber-800"
            >
              <AlertCircle className="w-4 h-4" />
              <span>Low balance</span>
            </motion.div>
          )}
          {credits === 0 && (
            <Link to="/dashboard/wallet">
              <Button size="sm" className="text-sm">
                Buy Credits
              </Button>
            </Link>
          )}
        </div>
      </motion.div>

      {/* Form Card */}
      <motion.div variants={itemVariants}>
        <Card className="shadow-xl border-2 border-gray-100 dark:border-gray-800">
          <form onSubmit={handleGenerate} className="space-y-8">
            {/* Basic Info */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-sm">
                  1
                </span>
                Message Details
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Recipient Name"
                  name="recipientName"
                  value={formData.recipientName}
                  onChange={handleChange}
                  placeholder="e.g. Uncle Abebe"
                  required
                />
                <Input
                  label="Amount (ETB)"
                  name="amount"
                  type="number"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Relationship
                </label>
                <div className="relative group">
                  <select
                    name="relationship"
                    value={formData.relationship}
                    onChange={handleChange}
                    className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary appearance-none transition-all cursor-pointer hover:border-brand-primary/50"
                  >
                    <option value="Uncle">Uncle 👨‍🦱</option>
                    <option value="Aunt">Aunt 👩</option>
                    <option value="Brother">Brother 👦</option>
                    <option value="Sister">Sister 👧</option>
                    <option value="Friend">Friend 🤝</option>
                    <option value="Father">Father 👨</option>
                    <option value="Mother">Mother 👩‍🦰</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-brand-primary transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 9l4-4 4 4m0 6l-4 4-4-4"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Reason for Request
                </label>
                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all min-h-[120px] resize-none"
                  placeholder="e.g. I need money for handouts, transport, and cafeteria..."
                  required
                />
              </div>
            </div>

            {/* Tone Selection */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold text-sm">
                  2
                </span>
                Choose Tone
              </h3>

              <div className="grid grid-cols-3 gap-4">
                {Tones.map((t) => (
                  <motion.button
                    key={t.id}
                    type="button"
                    whileHover={{ scale: 1.03, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setTone(t.id)}
                    className={cn(
                      "relative p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 overflow-hidden shadow-sm",
                      tone === t.id
                        ? "border-brand-primary bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary shadow-lg shadow-brand-primary/20"
                        : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:border-brand-primary/50 hover:shadow-md"
                    )}
                  >
                    {tone === t.id && (
                      <motion.div
                        layoutId="activeTone"
                        className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5 z-0"
                      />
                    )}
                    <span className="text-4xl relative z-10">{t.emoji}</span>
                    <div className="relative z-10 text-center">
                      <div className="text-sm font-bold">{t.label}</div>
                      <div className="text-xs opacity-70">{t.desc}</div>
                    </div>
                    {tone === t.id && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-brand-primary flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <Button
              type="submit"
              className="w-full py-5 text-lg font-bold shadow-2xl shadow-brand-primary/30 rounded-xl"
              size="lg"
              isLoading={loading}
              disabled={credits <= 0}
            >
              <Sparkles className="w-5 h-5 mr-2" />
              {generatedMessage ? "Regenerate Message" : "Generate AI Message"}
            </Button>

            {credits <= 0 && (
              <p className="text-center text-sm text-red-600 dark:text-red-400">
                You need credits to generate messages.{" "}
                <Link
                  to="/dashboard/wallet"
                  className="underline font-semibold hover:text-red-700"
                >
                  Buy credits now
                </Link>
              </p>
            )}
          </form>
        </Card>
      </motion.div>

      {/* Generated Message Result */}
      <AnimatePresence>
        {generatedMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
          >
            <div className="relative">
              {/* Glowing effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-accent via-brand-primary to-brand-accent opacity-40 blur-2xl rounded-3xl animate-pulse"></div>

              <Card className="relative border-2 border-brand-primary/30 bg-white dark:bg-gray-900 shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-6 border-b-2 border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        age is Ready!
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Crafted by AI for {formData.recipientName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <div className="text-2xl font-bold text-brand-primary">
                      {formData.amount} ETB
                    </div>
                    <div className="text-xs text-gray-500 font-mono">
                      ID: {generatedMessage.slug?.slice(0, 8)}
                    </div>
                  </div>
                </div>

                {/* Message Content */}
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl mb-6 border-2 border-gray-200 dark:border-gray-700">
                  <div className="text-gray-800 dark:text-gray-200 leading-relaxed text-lg font-medium">
                    "{generatedMessage.generatedText}"
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    variant="ghost"
                    className="flex-1 border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 h-14"
                    onClick={handleGenerate}
                  >
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Regenerate
                  </Button>
                  <Button
                    className={cn(
                      "flex-[2] h-14 text-lg font-bold transition-all shadow-xl",
                      copied
                        ? "bg-green-600 hover:bg-green-700 shadow-green-500/50"
                        : "bg-gradient-to-r from-brand-primary to-brand-accent shadow-brand-primary/50"
                    )}
                    onClick={handleCopy}
                  >
                    {copied ? (
                      <>
                        <Check className="w-5 h-5 mr-2" />
                        Copied to Clipboard!
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5 mr-2" />
                        Copy Shareable Link
                      </>
                    )}
                  </Button>
                </div>

                {/* Info Footer */}
                <div className="mt-6 pt-6 border-t-2 border-gray-100 dark:border-gray-800">
                  <p className="text-sm text-center text-gray-600 dark:text-gray-400">
                    Share this link with your{" "}
                    {formData.relationship.toLowerCase()} via Telegram,
                    WhatsApp, or SMS
                  </p>
                </div>
              </Card>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome Modal */}
      {showWelcomeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center relative shadow-2xl border-2 border-brand-primary/20"
          >
            <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-brand-primary" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Welcome to yeChink!
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              We're glad you're here. To get you started, we've added{" "}
              <strong className="text-brand-primary">5 FREE credits</strong> to
              your account!
            </p>
            <Button
              size="lg"
              className="w-full rounded-xl"
              onClick={() => setShowWelcomeModal(false)}
            >
              Start Creating Messages
            </Button>
          </motion.div>
        </div>
      )}

      {/* Out of Credits Modal */}
      {showOutOfCreditsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center relative shadow-2xl border-2 border-red-100 dark:border-red-900/30"
          >
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Coins className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Out of Credits
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              You've used all your free credits. Top up your wallet to continue
              generating amazing AI messages!
            </p>
            <div className="flex gap-3">
              <Button
                variant="ghost"
                className="flex-1"
                onClick={() => setShowOutOfCreditsModal(false)}
              >
                Cancel
              </Button>
              <Link to="/dashboard/wallet" className="flex-1">
                <Button
                  size="lg"
                  className="w-full rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent"
                >
                  Top Up Wallet
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};
