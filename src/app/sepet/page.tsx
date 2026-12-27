import type { Metadata } from "next";
import CartPageClient from "@/components/CartPageClient";

export const metadata: Metadata = {
  title: "Alışveriş Sepeti",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <>
      <section className="lifego-navy-hero text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#F7941D]">
            LifeGO mobil Online Mağaza
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Alışveriş Sepetim</h1>
        </div>
      </section>
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CartPageClient />
        </div>
      </section>
    </>
  );
}
