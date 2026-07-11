"use client";

import React from "react";
import { X, AlertTriangle } from "lucide-react";
import { Button } from "./button";

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  isDestructive?: boolean;
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isDestructive = false,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/45 backdrop-blur-md" 
        onClick={onClose} 
      />
      
      {/* Dialog container */}
      <div className="relative w-full max-w-sm border border-border/80 bg-background/95 backdrop-blur-xl rounded-2xl shadow-2xl p-6 flex flex-col gap-4 animate-in zoom-in-95 duration-200 z-10">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 h-7 w-7 rounded-lg border border-border/40 hover:bg-muted/35 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>

        {/* Warning Icon & Heading */}
        <div className="flex gap-3 items-start mt-2">
          <div className={`p-2 rounded-xl flex-shrink-0 ${
            isDestructive 
              ? "bg-rose-500/10 text-rose-500 border border-rose-500/20" 
              : "bg-primary/10 text-primary border border-primary/20"
          }`}>
            <AlertTriangle className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-base text-foreground leading-tight">{title}</h3>
            <p className="text-xs text-muted-foreground mt-2.5 leading-relaxed">{description}</p>
          </div>
        </div>

        {/* Action Panel */}
        <div className="flex gap-2 justify-end mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={onClose}
            className="text-xs rounded-xl cursor-pointer border-border/50 bg-background hover:bg-muted/40 font-semibold"
          >
            {cancelText}
          </Button>
          <Button
            size="sm"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`text-xs rounded-xl cursor-pointer font-bold ${
              isDestructive 
                ? "bg-rose-600 hover:bg-rose-700 text-white hover:shadow-rose-600/20" 
                : "bg-primary hover:bg-primary/95 text-primary-foreground"
            }`}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}
