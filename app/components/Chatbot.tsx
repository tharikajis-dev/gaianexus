"use client";

/**
 * "Ask Gaia" — floating website chatbot.
 *
 * Answers come from the local knowledge engine in chatbot-knowledge.ts
 * (derived from the site's own content; no API key, nothing typed here
 * is stored or transmitted). To upgrade to a real AI assistant later,
 * add a server-only route (e.g. app/api/chat/route.ts) that reads
 * OPENAI_API_KEY from the environment and grounds replies on the same
 * knowledge facts, then call it from send() below with answerQuestion()
 * kept as the fallback.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import {
  STARTER_CHIPS,
  answerQuestion,
  type ChatAction,
} from "./chatbot-knowledge";

type Locale = "en" | "ta" | "zh" | "ar";

interface Message {
  id: number;
  role: "bot" | "user";
  text: string;
  bullets?: string[];
  chips?: string[];
  actions?: ChatAction[];
}

const STRINGS: Record<
  Locale,
  {
    launcher: string;
    title: string;
    subtitle: string;
    greeting: string;
    placeholder: string;
    send: string;
    close: string;
    open: string;
    typing: string;
  }
> = {
  en: {
    launcher: "Ask Gaia",
    title: "Gaia Assistant",
    subtitle: "Answers from our website",
    greeting:
      "Hello! I'm Gaia, the GaiaNexus assistant. Ask me about systemic farming, the Aman products, partnerships or brochures — I answer from our website content.",
    placeholder: "Ask about products, farming…",
    send: "Send",
    close: "Close chat",
    open: "Open Gaia chat assistant",
    typing: "Gaia is typing",
  },
  ta: {
    launcher: "காயாவிடம் கேளுங்கள்",
    title: "காயா உதவியாளர்",
    subtitle: "எங்கள் இணையதளத்திலிருந்து பதில்கள்",
    greeting:
      "வணக்கம்! நான் காயா, GaiaNexus உதவியாளர். எங்கள் இணையதள உள்ளடக்கத்திலிருந்து பதிலளிக்கிறேன் (பதில்கள் தற்போது ஆங்கிலத்தில் உள்ளன).",
    placeholder: "தயாரிப்புகள், விவசாயம் பற்றி கேளுங்கள்…",
    send: "அனுப்பு",
    close: "அரட்டையை மூடு",
    open: "காயா அரட்டை உதவியாளரைத் திற",
    typing: "காயா தட்டச்சு செய்கிறது",
  },
  zh: {
    launcher: "问 Gaia",
    title: "Gaia 助手",
    subtitle: "根据我们的网站内容回答",
    greeting:
      "您好！我是 Gaia，GaiaNexus 助手。我根据网站内容回答关于系统农业、Aman 产品、合作与手册的问题（目前回答为英文）。",
    placeholder: "询问产品、种植…",
    send: "发送",
    close: "关闭聊天",
    open: "打开 Gaia 聊天助手",
    typing: "Gaia 正在输入",
  },
  ar: {
    launcher: "اسأل غايا",
    title: "مساعد غايا",
    subtitle: "إجابات من موقعنا",
    greeting:
      "مرحباً! أنا غايا، مساعد GaiaNexus. أجيب من محتوى موقعنا عن الزراعة النظامية ومنتجات أمان والشراكات (الإجابات حالياً بالإنجليزية).",
    placeholder: "اسأل عن المنتجات والزراعة…",
    send: "إرسال",
    close: "إغلاق المحادثة",
    open: "فتح مساعد غايا",
    typing: "غايا يكتب",
  },
};

function readLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem("gaia-locale");
  if (saved === "ta" || saved === "zh" || saved === "ar" || saved === "en") {
    return saved;
  }
  const lang = document.documentElement.lang;
  return lang === "ta" || lang === "zh" || lang === "ar" ? lang : "en";
}

let nextId = 1;

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [locale, setLocale] = useState<Locale>("en");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const s = STRINGS[locale];

  // The page owns locale state; mirror it from storage/document lang.
  useEffect(() => {
    setLocale(readLocale());
    const id = setInterval(() => setLocale(readLocale()), 1000);
    return () => clearInterval(id);
  }, []);

  const openChat = useCallback(() => {
    const loc = readLocale();
    setLocale(loc);
    setOpen(true);
    setMessages((prev) =>
      prev.length
        ? prev
        : [
            {
              id: nextId++,
              role: "bot",
              text: STRINGS[loc].greeting,
              chips: STARTER_CHIPS,
            },
          ],
    );
  }, []);

  const closeChat = useCallback(() => {
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeChat();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeChat]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      setInput("");
      setMessages((prev) => [
        ...prev.map((m) => ({ ...m, chips: undefined })),
        { id: nextId++, role: "user", text },
      ]);
      setTyping(true);
      const answer = answerQuestion(text);
      timerRef.current = setTimeout(() => {
        setTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            id: nextId++,
            role: "bot",
            text: answer.text,
            bullets: answer.bullets,
            chips: answer.chips,
            actions: answer.actions,
          },
        ]);
        inputRef.current?.focus();
      }, 650);
    },
    [typing],
  );

  const runAction = useCallback(
    (action: ChatAction) => {
      if (action.kind === "chip") {
        send(action.value);
        return;
      }
      if (action.kind === "scroll") {
        const el = document.getElementById(action.target);
        setOpen(false);
        if (el) {
          setTimeout(
            () => el.scrollIntoView({ behavior: "smooth", block: "start" }),
            60,
          );
        } else {
          window.location.href = `/#${action.target}`;
        }
      }
    },
    [send],
  );

  return (
    <div className="gaia-chat-root" dir={locale === "ar" ? "rtl" : "ltr"}>
      {open && (
        <section
          className="gaia-chat-panel"
          role="dialog"
          aria-label={s.title}
          aria-modal="false"
        >
          <header className="gaia-chat-header">
            <span className="gaia-chat-logo" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/gaia-nexus-logo.png" alt="" />
            </span>
            <span className="gaia-chat-heading">
              <strong>{s.title}</strong>
              <small>{s.subtitle}</small>
            </span>
            <button
              type="button"
              className="gaia-chat-close"
              onClick={closeChat}
              aria-label={s.close}
            >
              ×
            </button>
          </header>

          <div
            className="gaia-chat-messages"
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-label={s.title}
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`gaia-chat-msg gaia-chat-msg--${m.role}`}
              >
                <div className="gaia-chat-bubble">
                  <p>{m.text}</p>
                  {m.bullets && m.bullets.length > 0 && (
                    <ul>
                      {m.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {m.actions && m.actions.length > 0 && (
                    <div className="gaia-chat-actions">
                      {m.actions.map((a) =>
                        a.kind === "link" ? (
                          <a
                            key={a.label}
                            className="gaia-chat-action"
                            href={a.href}
                            {...(a.href.endsWith(".pdf")
                              ? { target: "_blank", rel: "noreferrer" }
                              : {})}
                          >
                            {a.label}
                          </a>
                        ) : (
                          <button
                            key={a.label}
                            type="button"
                            className="gaia-chat-action"
                            onClick={() => runAction(a)}
                          >
                            {a.label}
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </div>
                {m.chips && m.chips.length > 0 && (
                  <div className="gaia-chat-chips">
                    {m.chips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        className="gaia-chat-chip"
                        onClick={() => send(chip)}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="gaia-chat-msg gaia-chat-msg--bot">
                <div
                  className="gaia-chat-bubble gaia-chat-typing"
                  aria-label={s.typing}
                >
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <form
            className="gaia-chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <label className="gaia-chat-sr" htmlFor="gaia-chat-input">
              {s.placeholder}
            </label>
            <input
              id="gaia-chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={s.placeholder}
              autoComplete="off"
              maxLength={500}
            />
            <button
              type="submit"
              className="gaia-chat-send"
              disabled={!input.trim() || typing}
              aria-label={s.send}
            >
              {s.send}
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        ref={launcherRef}
        className="gaia-chat-launcher"
        onClick={() => (open ? closeChat() : openChat())}
        aria-label={open ? s.close : s.open}
        aria-expanded={open}
      >
        <span className="gaia-chat-launcher-logo" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/gaia-nexus-logo.png" alt="" />
        </span>
        <span className="gaia-chat-launcher-label">{s.launcher}</span>
      </button>
    </div>
  );
}
