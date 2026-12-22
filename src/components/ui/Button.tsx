"use client";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

// Hum yahan define kar rahe hain ki button mein 'variant' aur 'size' naam ke props ho sakte hain
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg" | "xl";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const base = "inline-flex items-center justify-center font-semibold rounded-[2px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      primary: "bg-flipkart-blue text-white hover:bg-flipkart-blue-hover focus:ring-flipkart-blue shadow-flipkart",
      secondary: "bg-flipkart-yellow text-flipkart-dark hover:bg-flipkart-yellow-hover focus:ring-flipkart-yellow shadow-flipkart",
      outline: "border border-flipkart-blue text-flipkart-blue hover:bg-flipkart-blue-light focus:ring-flipkart-blue",
      ghost: "text-flipkart-dark hover:bg-flipkart-gray focus:ring-flipkart-gray",
      danger: "bg-flipkart-error text-white hover:bg-red-700 focus:ring-flipkart-error",
    };
    
    const sizes = {
      sm: "px-3 py-1.5 text-xs gap-1",
      md: "px-4 py-2 text-sm gap-1.5",
      lg: "px-6 py-3 text-base gap-2",
      xl: "px-8 py-4 text-lg gap-2",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";