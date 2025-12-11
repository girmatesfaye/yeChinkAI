import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Copy,
  Check,
  Heart,
  Sparkles,
  ArrowRight,
  CreditCard,
} from "lucide-react";
import { useParams, Link } from "react-router-dom";
import { getMessageBySlug } from "../../services/messageService";
import { Button } from "../../components/common/Button";
import { Card } from "../../components/common/Card";
import { cn } from "../../utils/cn";

export const ViewMessage = () => {
  const { id } = useParams(); // 'id' matches the route parameter :id from App.jsx which maps to /msg/:id.

  const [messageData, setMessageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        // If id is missing, don't fetch (or handle error)
        if (!id) return;

        const data = await getMessageBySlug(id);
        setMessageData(data);

        // Start typing effect after data is loaded
        let i = 0;
        const fullText = data.generatedText;
        // Faster typing speed (10ms) for smoother feel
        const interval = setInterval(() => {
          setText(fullText.slice(0, i));
          i++;
          if (i > fullText.length) clearInterval(interval);
        }, 10);

        // Cleanup function
        return () => clearInterval(interval);
      } catch (err) {
        console.error(err);
        setError("Message not found or expired.");
      } finally {
        setLoading(false);
      }
    };

    fetchMessage();
  }, [id]);

  const handleCopy = () => {
    if (messageData?.paymentInfo?.number) {
      navigator.clipboard.writeText(messageData.paymentInfo.number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-brand-primary/20 border-t-brand-primary"></div>
          <Sparkles className="w-6 h-6 text-brand-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <Card className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 inline-block">
          <div className="text-red-600 dark:text-red-400 font-semibold">
            {error}
          </div>
        </Card>
      </div>
    );
  }

  if (!messageData) return null;

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {/* Premium Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary via-brand-accent to-brand-primary p-1"
      >
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 md:p-10">
          <div className="text-center space-y-6">
            {/* Animated Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-block"
            >
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-brand-primary to-brand-accent rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-brand-primary/30">
                  <Heart className="w-10 h-10 text-white fill-current animate-pulse" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white dark:border-gray-900 animate-bounce"></div>
              </div>
            </motion.div>

            {/* Sender Info */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                A Special Message From
              </p>
              <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                {messageData.senderName}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">
                {messageData.theme}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Message Card with Glassmorphism */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="relative overflow-hidden border-2 border-gray-200 dark:border-gray-700 shadow-2xl">
          {/* Gradient Background Decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-accent/5 pointer-events-none"></div>

          <div className="relative p-8 md:p-10">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-brand-primary" />
              <span className="text-sm font-bold text-brand-primary uppercase tracking-wider">
                AI Generated Message
              </span>
            </div>

            {/* Message Text with Better Typography */}
            <div className="relative">
              <div className="absolute -left-4 top-0 text-6xl text-brand-primary/20 font-serif">
                "
              </div>
              <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 leading-relaxed font-light italic pl-8 pr-8 min-h-[120px]">
                {text}
              </p>
              <div className="absolute -right-4 bottom-0 text-6xl text-brand-primary/20 font-serif rotate-180">
                "
              </div>
            </div>

            {/* Typing Indicator */}
            {text.length < messageData.generatedText.length && (
              <div className="flex gap-1 mt-4 pl-8">
                <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-brand-primary rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-brand-primary rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Premium Payment Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="relative overflow-hidden border-2 border-gray-200 dark:border-gray-700 shadow-xl">
          {/* Gradient Top Border */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-primary to-brand-accent"></div>

          <div className="p-8 md:p-10">
            {/* Amount Display */}
            <div className="text-center mb-8">
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Requested Amount
              </p>
              <div className="inline-flex items-baseline gap-3 bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 px-8 py-4 rounded-2xl border-2 border-brand-primary/20">
                <span className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                  {messageData.amount}
                </span>
                <span className="text-2xl font-bold text-gray-500 dark:text-gray-400">
                  ETB
                </span>
              </div>
            </div>

            {/* Payment Info */}
            {messageData.paymentInfo?.number ? (
              <div className="space-y-4">
                {/* Provider Badge */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  <CreditCard className="w-5 h-5 text-brand-primary" />
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    {messageData.paymentInfo.provider || "Bank Account"}
                  </span>
                </div>

                {/* Account Number Display */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border-2 border-dashed border-gray-300 dark:border-gray-600">
                  <p className="text-center font-mono text-2xl font-bold text-gray-900 dark:text-white tracking-wider">
                    {messageData.paymentInfo.number}
                  </p>
                </div>

                {/* Copy Button */}
                <Button
                  className={cn(
                    "w-full py-6 text-lg font-bold shadow-2xl transition-all duration-300 group relative overflow-hidden",
                    copied
                      ? "bg-green-600 hover:bg-green-700 shadow-green-600/30"
                      : "bg-gradient-to-r from-brand-primary to-brand-accent hover:shadow-brand-primary/50"
                  )}
                  onClick={handleCopy}
                  size="lg"
                >
                  {/* Button Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                  <div className="relative flex items-center justify-center gap-3">
                    {copied ? (
                      <>
                        <Check className="w-6 h-6" />
                        <span>Copied Successfully!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-6 h-6" />
                        <span>Copy Account Number</span>
                      </>
                    )}
                  </div>
                </Button>

                <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-3">
                  Tap the button above to copy the account number to your
                  clipboard
                </p>
              </div>
            ) : (
              <div className="bg-amber-50 dark:bg-amber-900/20 border-2 border-amber-200 dark:border-amber-800 rounded-xl p-6 text-center">
                <p className="text-amber-700 dark:text-amber-400 font-semibold">
                  No payment account linked by sender
                </p>
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Premium CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-center py-8"
      >
        <Card className="inline-block bg-gradient-to-r from-brand-primary to-brand-accent p-1">
          <div className="bg-white dark:bg-gray-900 rounded-xl px-8 py-6">
            <p className="text-gray-600 dark:text-gray-300 mb-4 font-medium">
              Want to send your own message?
            </p>
            <Link to="/">
              <Button
                size="lg"
                className="bg-gradient-to-r from-brand-primary to-brand-accent text-white font-bold px-8 shadow-xl hover:shadow-2xl hover:scale-105 transition-all group"
              >
                <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Create with yeChink
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
