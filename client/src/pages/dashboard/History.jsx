import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ExternalLink, Calendar, Inbox, TrendingUp, User } from "lucide-react";
import { Card } from "../../components/common/Card";
import { Button } from "../../components/common/Button";
import { getUserHistory } from "../../services/messageService";
import { cn } from "../../utils/cn";

export const History = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getUserHistory();
        setMessages(data);
      } catch (error) {
        console.error("Failed to fetch history", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-6xl mx-auto"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
            Message{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
              History
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            View all your generated messages
          </p>
        </div>

        {messages.length > 0 && (
          <div className="flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-brand-primary/10 to-brand-accent/10 rounded-full border border-brand-primary/20">
            <TrendingUp className="w-5 h-5 text-brand-primary" />
            <span className="font-bold text-gray-900 dark:text-white">
              {messages.length} {messages.length === 1 ? "Message" : "Messages"}
            </span>
          </div>
        )}
      </div>

      {/* Messages List */}
      {messages.length === 0 ? (
        // Empty State
        <Card className="py-20 border-2 border-dashed border-gray-300 dark:border-gray-700">
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <Inbox className="w-12 h-12 text-gray-400" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                No Messages Yet
              </h3>
              <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                You haven't created any messages yet. Start by creating your
                first AI-powered message!
              </p>
            </div>
            <Link to="/dashboard/create">
              <Button className="mt-4" size="lg">
                Create Your First Message
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        // Messages Grid
        <div className="space-y-4">
          {messages.map((item, index) => (
            <motion.div
              key={item._id || item.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="hover:shadow-xl transition-all border-2 border-gray-100 dark:border-gray-800 hover:border-brand-primary/30">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  {/* Left Section - Message Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center flex-shrink-0">
                          <User className="w-6 h-6 text-brand-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {item.recipientName}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {new Date(item.createdAt).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                }
                              )}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Tone Badge */}
                      <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-2 border-gray-200 dark:border-gray-700 capitalize whitespace-nowrap">
                        {item.tone === "respectful" && "🙏 "}
                        {item.tone === "funny" && "😂 "}
                        {item.tone === "sad" && "😭 "}
                        {item.tone}
                      </span>
                    </div>

                    {/* Amount */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                        {item.amount}
                      </span>
                      <span className="text-lg font-bold text-gray-500">
                        ETB
                      </span>
                    </div>
                  </div>

                  {/* Right Section - Action */}
                  <div className="flex md:flex-col gap-3">
                    <Link
                      to={`/msg/${item.slug}`}
                      className="flex-1 md:flex-initial"
                    >
                      <Button className="w-full md:w-auto gap-2 bg-gradient-to-r from-brand-primary to-brand-accent text-white border-0 hover:shadow-lg hover:shadow-brand-primary/30 hover:scale-105 transition-all duration-200">
                        View Message
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Footer Info */}
      {messages.length > 0 && (
        <div className="text-center text-sm text-gray-500 dark:text-gray-400 pt-8 border-t-2 border-gray-100 dark:border-gray-800">
          Showing {messages.length} of {messages.length} messages
        </div>
      )}
    </motion.div>
  );
};
