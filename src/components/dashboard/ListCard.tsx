"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface ListCardProps {
  title: string;
  items: string[];
  icon: LucideIcon;
  iconColor?: string;
  delay?: number;
}

export function ListCard({ title, items, icon: Icon, iconColor = "text-primary", delay = 0 }: ListCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.4, delay }}
      className="h-full"
    >
      <Card className="h-full bg-background/60 backdrop-blur-xl border-border/50 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-primary/30 cursor-default">
        <CardHeader className="flex flex-row items-center gap-2 pb-4">
          <div className={`rounded-md p-2 bg-muted/50 ${iconColor}`}>
            <Icon className="h-5 w-5" />
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${iconColor}`} />
                <span>{item}</span>
              </li>
            ))}
            {items.length === 0 && (
              <li className="text-sm text-muted-foreground italic">No data available.</li>
            )}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}
