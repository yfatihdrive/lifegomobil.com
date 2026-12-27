"use client";

import { useState } from "react";
import Link from "next/link";
import { Bot, Send, X, MessageCircle, Loader2, Sparkles } from "lucide-react";
import { buildWhatsappUrl } from "@/lib/site";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  links?: { label: string; href: string }[];
}

const QUICK_PROMPTS = [
  "Kablolu mu kablosuz mu?",
  "Motosiklet takip fiyatı",
  "Tekne demir tarama alarmı",
  "OBD garantiyi bozar mı?",
];

function renderBoldText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={idx} className="font-extrabold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export default function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Merhaba! Ben **LifeGO mobil AI Asistanı**. Aracınıza en uygun 4G takip cihazını, 2026 fiyatlarını ve filo iskontolarını hemen söyleyebilirim.",
      links: [
        { label: "Online Mağaza", href: "/magaza" },
        { label: "Fiyat Hesaplayıcı", href: "/fiyat-hesapla" },
      ],
    },
  ]);

  const sendMessage = async (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        links?: { label: string; href: string }[];
      };
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            data.reply ||
            "Şu anda yanıt oluşturulamadı. Dilerseniz WhatsApp destek hattımızdan anında bilgi alabilirsiniz.",
          links: data.links,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Bağlantı sorunu oluştu. WhatsApp hattımız üzerinden uzman ekibimize ulaşabilirsiniz.",
          links: [{ label: "İletişim", href: "/iletisim" }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="LifeGO AI Asistanı Aç"
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0B2545] hover:bg-[#133B6B] text-white border border-[#00B4D8]/60 shadow-2xl transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#F7941D]" />
          <span className="text-xs font-extrabold hidden sm:inline">AI Cihaz Asistanı</span>
        </button>
      ) : (
        <div className="w-[calc(100vw-2.5rem)] max-w-sm rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
          {/* Header */}
          <div className="bg-[#0B2545] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl lifego-gradient-bg flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-extrabold leading-tight">LifeGO AI Asistanı</div>
                <div className="text-[11px] text-sky-300">Anlık cihaz &amp; fiyat önerisi</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Asistanı Kapat"
              className="p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-slate-50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0B2545] text-white"
                      : "bg-white border border-slate-200 text-slate-700"
                  }`}
                >
                  {renderBoldText(m.text)}
                </div>
                {m.links && m.links.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {m.links.map((lnk) => (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        onClick={() => setOpen(false)}
                        className="px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-[11px] font-bold text-[#0077B6] hover:bg-[#00B4D8] hover:text-white transition"
                      >
                        {lnk.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-2 text-xs text-slate-500 bg-white border border-slate-200 px-3 py-2 rounded-2xl">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#00B4D8]" />
                Yanıt hazırlanıyor...
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="px-3 pt-2 pb-1 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-semibold text-[#0B2545] transition cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="p-3 bg-white flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Sorunuzu yazın..."
              aria-label="AI asistana soru sor"
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#00B4D8]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Gönder"
              className="p-2.5 rounded-xl bg-[#0B2545] text-white hover:bg-[#00B4D8] disabled:opacity-50 transition cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          <a
            href={buildWhatsappUrl("Merhaba LifeGO mobil, AI asistandan ulaştım. Cihaz ve fiyat bilgisi alabilir miyim?")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Canlı Temsilciye Bağlan (WhatsApp)
          </a>
        </div>
      )}
    </div>
  );
}
