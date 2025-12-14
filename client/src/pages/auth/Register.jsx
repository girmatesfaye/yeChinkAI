import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus, ArrowRight } from "lucide-react";
import { register } from "../../services/authService";
import { Button } from "../../components/common/Button";
import { Input } from "../../components/common/Input";
import { Card } from "../../components/common/Card";

export const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await register({ name, email, password });
      localStorage.setItem("showWelcomeModal", "true");
      navigate("/dashboard/create");
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-brand-dark grid grid-cols-1 md:grid-cols-2">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center p-8 sm:p-12 lg:p-16 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md relative z-10 space-y-8"
        >
          <div className="text-center md:text-left">
            <Link
              to="/"
              className="inline-block text-4xl font-bold font-ethiopian text-brand-primary mb-2"
            >
              yeChink
            </Link>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-4">
              Create Account
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Start asking effectively today.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium border border-red-100">
                {error}
              </div>
            )}
            <div className="space-y-4">
              <Input
                label="Full Name"
                placeholder="e.g. Abebe Bikila"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Password"
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              size="lg"
              isLoading={loading}
            >
              Create Account <UserPlus className="w-4 h-4 ml-2" />
            </Button>

            <div className="text-center pt-2">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-brand-primary hover:text-brand-primary-hover transition-colors"
                >
                  Sign In <ArrowRight className="w-3 h-3 inline" />
                </Link>
              </p>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden md:block relative h-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <motion.img
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          src="/auth-banner.png"
          alt="Digital Finance Ethiopia"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent flex items-end p-16">
          <div className="text-white max-w-lg">
            <h3 className="text-4xl font-bold mb-4 font-ethiopian">
              Respectful &<br />
              Smart Requests.
            </h3>
            <p className="text-lg text-gray-200">
              Let AI find the perfect words while you focus on your studies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
