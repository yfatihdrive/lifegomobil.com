import Link from "next/link";
import { ArrowRight, Compass, Home, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="lifego-navy-hero text-white py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#F7941D]">
          <Compass className="w-4 h-4" />
          404 • Rota Dışı Sayfa
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
          Aradığınız Sayfa <span className="lifego-gradient-text">Bulunamadı</span>
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Bağlantı taşınmış veya silinmiş olabilir. Aşağıdaki hızlı bağlantılardan araç takip
          çözümlerimize ve ürün kataloğumuza ulaşabilirsiniz.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link
            href="/"
            className="px-6 py-3.5 rounded-xl font-extrabold text-white lifego-gradient-bg shadow-lg hover:opacity-95 transition inline-flex items-center gap-2"
          >
            <Home className="w-4 h-4" />
            Ana Sayfa
          </Link>
          <Link
            href="/urunler"
            className="px-6 py-3.5 rounded-xl font-bold text-white bg-white/10 hover:bg-white/15 border border-white/20 transition inline-flex items-center gap-2"
          >
            Ürünler
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/bireysel-arac-takip"
            className="px-6 py-3.5 rounded-xl font-bold text-white bg-white/10 hover:bg-white/15 border border-white/20 transition"
          >
            Bireysel Araç Takip
          </Link>
          <Link
            href="/iletisim"
            className="px-6 py-3.5 rounded-xl font-bold text-[#00B4D8] bg-white/5 hover:bg-white/10 border border-[#00B4D8]/40 transition inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            {SITE_CONFIG.phoneDisplay}
          </Link>
        </div>
      </div>
    </section>
  );
}
