"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Check, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface AddToCartButtonProps {
  slug: string;
  label?: string;
  redirectToCheckout?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function AddToCartButton({
  slug,
  label,
  redirectToCheckout = false,
  className,
  size = "md",
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    if (redirectToCheckout) {
      addItem(slug, 1, false);
      router.push("/siparis-tamamla");
      return;
    }
    addItem(slug, 1, true);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const sizeClass =
    size === "sm"
      ? "px-3.5 py-2 text-xs rounded-xl"
      : size === "lg"
        ? "px-6 py-3.5 text-sm rounded-xl"
        : "px-4 py-2.5 text-xs sm:text-sm rounded-xl";

  const defaultStyle = redirectToCheckout
    ? "lifego-gradient-bg text-white hover:opacity-95 shadow-md"
    : added
      ? "bg-emerald-600 text-white"
      : "bg-[#0B2545] hover:bg-[#00B4D8] text-white";

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`font-extrabold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${sizeClass} ${
        className || defaultStyle
      }`}
    >
      {redirectToCheckout ? (
        <>
          <Zap className="w-4 h-4" />
          <span>{label || "Hemen Al"}</span>
        </>
      ) : added ? (
        <>
          <Check className="w-4 h-4" />
          <span>Sepete Eklendi</span>
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4" />
          <span>{label || "Sepete Ekle"}</span>
        </>
      )}
    </button>
  );
}
