import React, { useState, useEffect } from "react";
import {
  User,
  CreditCard,
  Save,
  CheckCircle2,
  XCircle,
  Shield,
  Landmark,
} from "lucide-react";
import { Button } from "../../components/common/Button";
import { Input } from "../../components/common/Input";
import { Card } from "../../components/common/Card";
import { getCurrentUser, updateProfile } from "../../services/authService";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../utils/cn";

export const Settings = () => {
  const [user, setUser] = useState(getCurrentUser());
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    paymentProvider: "Telebirr",
    paymentNumber: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        paymentProvider: user.paymentAccount?.provider || "Telebirr",
        paymentNumber: user.paymentAccount?.number || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const updatedUser = await updateProfile({
        name: formData.name,
        email: formData.email,
        paymentAccount: {
          provider: formData.paymentProvider,
          number: formData.paymentNumber,
        },
      });
      setUser(updatedUser);
      setMessage({ type: "success", text: "Profile updated successfully!" });
      setTimeout(() => setMessage(null), 5000);
    } catch (error) {
      setMessage({
        type: "error",
        text: error.response?.data?.message || "Failed to update profile",
      });
      setTimeout(() => setMessage(null), 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
          Account{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
            Settings
          </span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Manage your profile and payment preferences
        </p>
      </div>

      {/* Success/Error Message */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
              "flex items-center gap-3 px-6 py-4 rounded-xl border-2 shadow-lg",
              message.type === "success"
                ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300"
                : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300"
            )}
          >
            {message.type === "success" ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <XCircle className="w-6 h-6" />
            )}
            <span className="font-semibold">{message.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form Card */}
      <Card className="shadow-xl border-2 border-gray-100 dark:border-gray-800">
        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Profile Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b-2 border-gray-100 dark:border-gray-800">
              <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-brand-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Profile Information
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
              <Input
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                disabled
              />
            </div>
          </div>

          {/* Payment Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b-2 border-gray-100 dark:border-gray-800">
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Payment Method
              </h3>
            </div>

            {/* Payment Provider Selection */}
            <div className="space-y-4">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Select Payment Provider
              </label>

              <div className="grid md:grid-cols-2 gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    setFormData({ ...formData, paymentProvider: "Telebirr" })
                  }
                  className={cn(
                    "relative p-6 rounded-2xl border-2 transition-all flex items-center gap-4 overflow-hidden",
                    formData.paymentProvider === "Telebirr"
                      ? "border-brand-primary bg-brand-primary/5 shadow-lg shadow-brand-primary/20"
                      : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-brand-primary/50"
                  )}
                >
                  {formData.paymentProvider === "Telebirr" && (
                    <motion.div
                      layoutId="activePayment"
                      className="absolute inset-0 bg-brand-primary/5 z-0"
                    />
                  )}
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 relative z-10">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div className="text-left relative z-10">
                    <div className="font-bold text-gray-900 dark:text-white">
                      Telebirr
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Mobile money
                    </div>
                  </div>
                  {formData.paymentProvider === "Telebirr" && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      paymentProvider: "CBE",
                    })
                  }
                  className={cn(
                    "relative p-6 rounded-2xl border-2 transition-all flex items-center gap-4 overflow-hidden",
                    formData.paymentProvider !== "Telebirr"
                      ? "border-brand-primary bg-brand-primary/5 shadow-lg shadow-brand-primary/20"
                      : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-brand-primary/50"
                  )}
                >
                  {formData.paymentProvider !== "Telebirr" && (
                    <motion.div
                      layoutId="activePayment"
                      className="absolute inset-0 bg-brand-primary/5 z-0"
                    />
                  )}
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-600 relative z-10">
                    <Landmark className="w-6 h-6" />
                  </div>
                  <div className="text-left relative z-10">
                    <div className="font-bold text-gray-900 dark:text-white">
                      Bank Transfer
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Ethiopian banks
                    </div>
                  </div>
                  {formData.paymentProvider !== "Telebirr" && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  )}
                </motion.button>
              </div>
            </div>

            {/* Conditional Fields */}
            <AnimatePresence mode="wait">
              {formData.paymentProvider === "Telebirr" ? (
                <motion.div
                  key="telebirr"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  <Input
                    label="Telebirr Phone Number"
                    name="paymentNumber"
                    value={formData.paymentNumber}
                    onChange={handleChange}
                    placeholder="0912345678"
                    required
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="bank"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Select Bank
                    </label>
                    <div className="relative group">
                      <select
                        name="paymentProvider"
                        value={formData.paymentProvider}
                        onChange={handleChange}
                        className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary appearance-none transition-all cursor-pointer hover:border-brand-primary/50"
                      >
                        <option value="CBE">
                          🏦 Commercial Bank of Ethiopia (CBE)
                        </option>
                        <option value="BOA">🏛️ Bank of Abyssinia</option>
                        <option value="Dashen">💼 Dashen Bank</option>
                        <option value="Awash">🌟 Awash Bank</option>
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

                  <Input
                    label="Account Number"
                    name="paymentNumber"
                    value={formData.paymentNumber}
                    onChange={handleChange}
                    placeholder="1234567890"
                    required
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Security Notice */}
          <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800">
            <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-semibold">Your data is secure.</span> We use
              encryption to protect your payment information and never store
              sensitive data.
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-6 border-t-2 border-gray-100 dark:border-gray-800">
            <Button
              type="submit"
              isLoading={loading}
              className="px-8 h-14 text-lg font-bold shadow-xl shadow-brand-primary/30"
              size="lg"
            >
              <Save className="w-5 h-5 mr-2" />
              Save Changes
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
};
