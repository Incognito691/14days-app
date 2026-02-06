"use client";

import React from "react"

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { BackgroundAnimation } from "@/components/animations/BackgroundAnimation";

export default function Page() {
  const [name, setName] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem("userName", name.trim());
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 dark:from-pink-950 dark:via-rose-950 dark:to-red-950">
      <BackgroundAnimation type="heart" />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          <Card className="p-8 bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm shadow-2xl">
            <div className="space-y-6 text-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 3,
                  ease: "easeInOut"
                }}
                className="text-7xl"
              >
                💕
              </motion.div>

              <div className="space-y-2">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  {"14 Days of Love"}
                </h1>
                <p className="text-muted-foreground">
                  {"A special journey just for you"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Input
                    type="text"
                    placeholder="Enter your name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="text-center text-lg h-12"
                    autoFocus
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={!name.trim()}
                  className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white shadow-lg text-lg h-12"
                >
                  {"Start the Journey 💖"}
                </Button>
              </form>

              <p className="text-xs text-muted-foreground">
                {"Made with love for someone special 💝"}
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
