"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2, Loader2, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    // Simulate API delay
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again later.");
    }
  };

  return (
    <section className="w-full py-12 sm:py-16 scroll-mt-16" id="newsletter">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12 shadow-md">
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-[80px]" />
        <div className="absolute -bottom-24 -left-24 -z-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-[80px]" />

        <div className="mx-auto max-w-2xl text-center space-y-6">
          {/* Header */}
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Stay in the Loop
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              Subscribe to our weekly newsletter to get the latest tech & design insights
              delivered straight to your inbox.
            </p>
          </div>

          {/* Form / Success States */}
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center justify-center p-4 bg-primary/5 border border-primary/25 rounded-2xl gap-3"
              >
                <CheckCircle2 className="h-10 w-10 text-primary animate-bounce" />
                <div>
                  <h4 className="font-semibold text-foreground">Subscribed Successfully!</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    Thank you for joining. Keep an eye out for our next dispatch.
                  </p>
                </div>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-xs font-bold text-primary hover:underline mt-1 cursor-pointer"
                >
                  Subscribe another email
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-3"
              >
                <div className="relative flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
                  <div className="relative flex-1">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/60">
                      <Mail className="h-5 w-5" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      placeholder="Enter your email address"
                      disabled={status === "loading"}
                      className="w-full h-12 pl-12 pr-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/95 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Subscribing...</span>
                      </>
                    ) : (
                      <>
                        <span>Subscribe</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Error message */}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-red-500 font-medium"
                  >
                    {errorMessage}
                  </motion.p>
                )}
              </motion.form>
            )}
          </AnimatePresence>

          <p className="text-[10px] text-muted-foreground">
            No spam. Unsubscribe at any time. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
}
