import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageSquare,
  Sparkles,
  Send,
  Zap,
  Clock,
  Shield,
  TrendingUp,
  Heart,
  CheckCircle2,
  Wallet,
} from "lucide-react";
import { Button } from "../components/common/Button";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { getToken } from "../services/authService";

export const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const token = getToken();
    if (token) {
      // User is already logged in, redirect to dashboard
      navigate("/dashboard/create");
    } else {
      // User is not logged in, redirect to registration
      navigate("/login");
    }
  };

  const handlePricingClick = () => {
    const token = getToken();
    if (token) {
      // User is logged in, redirect to wallet
      navigate("/dashboard/wallet");
    } else {
      // User is not logged in, redirect to registration
      navigate("/register");
    }
  };

  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Messages",
      desc: "Advanced AI crafts personalized, culturally-appropriate messages in seconds.",
    },
    {
      icon: Heart,
      title: "Multiple Tones",
      desc: "Choose from respectful, funny, or emotional tones to match your situation.",
    },
    {
      icon: Zap,
      title: "Instant Sharing",
      desc: "Share your message link instantly via Telegram, SMS, or any messaging app.",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      desc: "Your data is encrypted and secure. We respect your privacy.",
    },
  ];

  const benefits = [
    "Save time and reduce awkwardness when asking for money",
    "Higher success rates with professionally-crafted messages",
    "Track all your requests in one convenient dashboard",
    "Transparent payment integration with Ethiopian banks",
  ];

  const howItWorks = [
    {
      icon: MessageSquare,
      title: "Fill in the Details",
      desc: "Enter the amount you need, choose your relative, select their bank, and explain why you need the money.",
      time: "30 seconds",
    },
    {
      icon: Sparkles,
      title: "AI Generates Your Message",
      desc: "Our AI analyzes your details and creates a personalized, respectful message that's more likely to get a positive response.",
      time: "5 seconds",
    },
    {
      icon: Send,
      title: "Share the Link",
      desc: "Send the unique link to your relative via Telegram, WhatsApp, or SMS. They see your message and can pay directly.",
      time: "10 seconds",
    },
  ];

  const token = getToken();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-brand-dark transition-colors">
      <Navbar />

      {/* Enhanced Hero Section */}
      <section
        className="pt-24 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative overflow-hidden rounded-3xl my-8"
        style={{
          backgroundImage: "url(/home-bg.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/85 to-white/80 dark:from-gray-900/90 dark:via-gray-900/85 dark:to-gray-900/80 rounded-3xl"></div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 bg-brand-primary/10 text-brand-primary rounded-full text-sm font-semibold">
              🇪🇹 Made for Ethiopian Students
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight"
          >
            Too Shy to Ask? <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary">
              Let AI Ask For You
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
          >
            yeChink uses AI to craft the perfect message when you need money
            from family. No awkwardness, no embarrassment—just respectful,
            effective communication.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              onClick={handleGetStarted}
              className="rounded-full px-10 text-lg h-16 shadow-2xl shadow-brand-primary/30 hover:shadow-brand-primary/50 transition-all"
            >
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            {!token && (
              <Link to="#how-it-works">
                <Button
                  variant="ghost"
                  size="lg"
                  className="rounded-full px-10 text-lg h-16 border-2 border-gray-300 dark:border-gray-600"
                >
                  See How It Works
                </Button>
              </Link>
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-sm text-gray-500 dark:text-gray-400"
          >
            ✨ Join 1,000+ students who've successfully requested over 100,000
            ETB
          </motion.p>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                We Know It's{" "}
                <span className="text-brand-primary">Hard to Ask</span>
              </h2>
              <div className="space-y-4 text-lg text-gray-600 dark:text-gray-300">
                <p>
                  As a student in Ethiopia, asking family for money can feel
                  uncomfortable. You worry about:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">❌</span>
                    <span>Sounding too demanding or ungrateful</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">❌</span>
                    <span>Not finding the right words</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 mt-1">❌</span>
                    <span>Feeling embarrassed or ashamed</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 p-8 rounded-3xl border border-brand-primary/20"
            >
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                yeChink Makes It <span className="text-green-600">Easy</span>
              </h3>
              <div className="space-y-4 text-lg text-gray-700 dark:text-gray-200">
                <p className="font-medium">
                  Our AI understands Ethiopian culture and crafts messages that:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Show proper respect and gratitude</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Explain your situation clearly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Get better responses from family</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works - Expanded */}
      {!token && (
        <section
          id="how-it-works"
          className="py-20 bg-gray-50 dark:bg-brand-dark"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                How yeChink Works
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Get your message ready in under a minute. It's that simple.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {howItWorks.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative"
                >
                  {/* Step Number */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-brand-primary text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                    {i + 1}
                  </div>

                  <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 h-full">
                    <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-primary">
                      <step.icon className="w-8 h-8" />
                    </div>

                    <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white text-center">
                      {step.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 text-center mb-4 leading-relaxed">
                      {step.desc}
                    </p>

                    <div className="flex items-center justify-center gap-2 text-sm text-brand-primary font-semibold">
                      <Clock className="w-4 h-4" />
                      <span>~{step.time}</span>
                    </div>
                  </div>

                  {/* Connector Arrow */}
                  {i < howItWorks.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8">
                      <ArrowRight className="w-8 h-8 text-brand-primary/30" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">
                ⏱️ Total time: Less than 1 minute from start to share
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Key Features */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Students Love yeChink
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Everything you need to request money respectfully and effectively
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-4 text-brand-primary">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                The yeChink Advantage
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                More than just message generation—we're your partner in
                financial communication.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm"
                >
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-200 font-medium">
                    {benefit}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Simple, Affordable Pricing
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Pay only for what you use. No subscriptions, no hidden fees.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Starter Pack
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Perfect for trying out
              </p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-extrabold text-gray-900 dark:text-white">
                  50
                </span>
                <span className="text-2xl font-bold text-gray-500">ETB</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                10 Credits • 10 Messages
              </p>
              <Button
                variant="secondary"
                className="w-full"
                onClick={handlePricingClick}
              >
                Get Started
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-brand-primary to-brand-accent p-8 rounded-2xl border-2 border-brand-primary shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 px-4 py-1 text-xs font-bold rounded-bl-xl">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Value Pack</h3>
              <p className="text-white/90 mb-6">Best value for students</p>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-extrabold text-white">100</span>
                <span className="text-2xl font-bold text-white/80">ETB</span>
              </div>
              <p className="text-white/70 text-sm mb-4">20% off</p>
              <p className="text-white/90 mb-6">25 Credits • 25 Messages</p>
              <Button
                variant="secondary"
                className="w-full bg-white text-brand-primary hover:bg-gray-100"
                onClick={handlePricingClick}
              >
                Get Started
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700"
            >
              <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-1 text-xs font-bold rounded-bl-xl">
                30% off
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Premium Pack
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                For power users
              </p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                  175
                </span>
                <span className="text-2xl font-bold text-gray-500">ETB</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                50 Credits • 50 Messages
              </p>
              <Button
                variant="primary"
                className="w-full"
                onClick={handlePricingClick}
              >
                Get Started
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Button
              variant="ghost"
              className="gap-2"
              onClick={handlePricingClick}
            >
              <Wallet className="w-4 h-4" />
              View All Pricing Options
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-primary to-brand-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
              Ready to Ask Without Embarrassment?
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-10 font-light">
              Join thousands of Ethiopian students who've made asking easier
            </p>
            <Button
              size="lg"
              onClick={handleGetStarted}
              className="bg-white text-brand-primary hover:bg-gray-100 rounded-full px-12 text-xl h-16 shadow-2xl"
            >
              Create Your First Message Free
              <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
            <p className="mt-6 text-white/80 text-sm">
              • Get 5 free credits on signup
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};
