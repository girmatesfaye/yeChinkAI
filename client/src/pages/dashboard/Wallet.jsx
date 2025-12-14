import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Wallet as WalletIcon,
  TrendingUp,
  Sparkles,
  Check,
} from "lucide-react";
import { Button } from "../../components/common/Button";
import { Card } from "../../components/common/Card";
import { getCurrentUser, getToken } from "../../services/authService";
import { initializeTransaction } from "../../services/paymentService";
import axios from "axios";

export const Wallet = () => {
  const [user, setUser] = useState(getCurrentUser());
  const [loadingPackageId, setLoadingPackageId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = getToken();
        if (token) {
          const res = await axios.get("http://localhost:5000/api/v1/auth/me", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(res.data);
          localStorage.setItem("user", JSON.stringify(res.data));
        }
      } catch (err) {
        console.error("Failed to refresh user data", err);
      }
    };
    fetchUser();
  }, []);

  const handleBuy = async (packageId) => {
    console.log("handleBuy called for:", packageId);
    setLoadingPackageId(packageId);
    setError(null);
    try {
      console.log("Initializing transaction...");
      const data = await initializeTransaction(packageId);
      console.log("Transaction initialized:", data);

      if (data.checkout_url) {
        console.log("Redirecting to:", data.checkout_url);
        window.location.href = data.checkout_url;
      } else {
        console.error("No checkout_url in response", data);
        setError("Failed to get payment link. Please try again.");
      }
    } catch (err) {
      console.error("Buy error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoadingPackageId(null);
    }
  };

  if (!user) {
    return <div className="p-6">Please login to view your wallet.</div>;
  }

  const packages = [
    {
      id: "10_credits",
      name: "Starter Pack",
      credits: 10,
      price: 50,
      desc: "Perfect for trying out",
      popular: false,
    },
    {
      id: "25_credits",
      name: "Value Pack",
      credits: 25,
      price: 100,
      desc: "Best value for students",
      popular: true,
      savings: "20% off",
    },
    {
      id: "50_credits",
      name: "Premium Pack",
      credits: 50,
      price: 175,
      desc: "For power users",
      popular: false,
      savings: "30% off",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10 max-w-5xl mx-auto"
    >
      {/* Header */}
      <div className="space-y-3">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
          Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
            Wallet
          </span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Manage your credits and top up your balance
        </p>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-xl p-4 text-red-700 dark:text-red-300"
        >
          {error}
        </motion.div>
      )}

      {/* Current Balance - Premium Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="relative overflow-hidden border-2 border-brand-primary/20 shadow-2xl">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-brand-accent/5 to-transparent"></div>

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-gradient-to-br from-brand-primary to-brand-accent rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-brand-primary/30">
                <WalletIcon className="w-10 h-10" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                  Current Balance
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                    {user.credits}
                  </span>
                  <span className="text-2xl font-bold text-gray-500">
                    Credits
                  </span>
                </div>
              </div>
            </div>

            {user.credits < 5 && (
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-900/30 rounded-full border border-amber-300 dark:border-amber-700">
                <TrendingUp className="w-4 h-4 text-amber-600" />
                <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">
                  Running Low
                </span>
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Top Up Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Top Up Credits
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Choose a package that works for you
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="relative"
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-6 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    MOST POPULAR
                  </div>
                </div>
              )}

              <Card
                className={`relative overflow-hidden transition-all hover:shadow-2xl h-full ${
                  pkg.popular
                    ? "border-2 border-brand-primary shadow-xl shadow-brand-primary/20"
                    : "border-2 border-gray-200 dark:border-gray-700"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5"></div>
                )}

                <div className="relative z-10 space-y-6">
                  {/* Package Header */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {pkg.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {pkg.desc}
                    </p>
                  </div>

                  {/* Credits */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                      {pkg.credits} Credits
                    </span>
                    {pkg.savings && (
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-full">
                        {pkg.savings}
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-6">
                    <span
                      className={`text-5xl font-extrabold ${
                        pkg.popular
                          ? "text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent"
                          : "text-gray-900 dark:text-white"
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span className="text-2xl font-bold text-gray-500">
                      ETB
                    </span>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>Generate {pkg.credits} AI messages</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>Unlimited sharing</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Check className="w-5 h-5 text-green-600" />
                      <span>All tone options</span>
                    </div>
                  </div>

                  {/* Buy Button */}
                  <Button
                    onClick={() => handleBuy(pkg.id)}
                    isLoading={loadingPackageId === pkg.id}
                    className={`w-full h-14 text-lg font-bold shadow-xl ${
                      pkg.popular
                        ? "bg-gradient-to-r from-brand-primary to-brand-accent shadow-brand-primary/50"
                        : ""
                    }`}
                    variant={pkg.popular ? "primary" : "secondary"}
                  >
                    Buy {pkg.name}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Info Footer */}
      <Card className="bg-blue-50 dark:bg-blue-900/10 border-2 border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white flex-shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-gray-900 dark:text-white">
              Credits Never Expire
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              Your credits are yours to keep. Use them whenever you need to
              create messages. No time limits, no expiration dates.
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
