"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function LockedState() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="max-w-md w-full p-8 text-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              repeat: Number.POSITIVE_INFINITY,
              duration: 2,
              ease: "easeInOut"
            }}
            className="text-6xl mb-4"
          >
            🔒
          </motion.div>
          
          <h2 className="text-2xl font-bold mb-2">{"Not today, my love 😌"}</h2>
          <p className="text-muted-foreground mb-6">
            {"Good things take time. Come back tomorrow 🌙"}
          </p>

          <Link href="/dashboard">
            <Button variant="outline" className="w-full bg-transparent">
              {"Back to Timeline"}
            </Button>
          </Link>
        </Card>
      </motion.div>
    </div>
  );
}
