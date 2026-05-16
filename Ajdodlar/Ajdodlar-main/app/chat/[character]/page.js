"use client"
import { useState, useEffect, useRef } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"

const translations = {
  ru: {
    placeholder: "Введите сообщение…",
    send: "Отправить",
  },
  uz: {
    placeholder: "Xabar yozing",
    send: "Yuborish",
  },
}

// Mapping for header display (name, years, avatar)
const characterInfo = {
  ulugbek: {
    ru: "Улугбек",
    uz: "Ulugbek",
    years: "1394‑1449",
    avatar: "/ulugbek.png",
  },
  "al-beruni": {
    ru: "Аль‑Беруни",
    uz: "Al‑Beruniy",
    years: "973‑1048",
    avatar: "/al-beruni.png",
  },
  "amir-timur": {
    ru: "Амир Тимур",
    uz: "Amir Temur",
    years: "1336‑1405",
    avatar: "/amir-timur.png",
  },
  babur: {
    ru: "Бабур",
    uz: "Babur",
    years: "1483‑1530",
    avatar: "/babur.png",
  },
  "al-khorezmi": {
    ru: "Аль‑Хорезми",
    uz: "Al‑Xorazmiy",
    years: "c. 780‑850",
    avatar: "/al-khorezmi.png",
  },
}

// Simple welcome messages per character (Russian)
const welcomeMessages = {
  ulugbek: "Добрый день! Я — Улугбек, учёный астроном из Самарканда. Спрашивайте о звёздах, науке и истории.",
  "al-beruni": "Привет! Я — Аль‑Беруни, учёный‑энциклопедист, готов поделиться знаниями о географии и математике.",
  "amir-timur": "Салам! Я — Амир Тимур, стратег и правитель. Расскажу о завоеваниях и культуре эпохи.",
  babur: "Салам! Я — Бабур, поэт‑правитель. Приглашаю в мир истории, поэзии и мудрости.",
  "al-khorezmi": "Привет! Я — Аль‑Хорезми, математик и астроном. Готов обсудить алгоритмы и звёзды.",
}

export default function ChatPage() {
  const { character } = useParams()
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")
  const scrollRef = useRef(null)
  const [lang, setLang] = useState("ru")

  // Load language preference
  useEffect(() => {
    const stored = localStorage.getItem("lang")
    if (stored) setLang(stored)
  }, [])

  const toggleLang = () => {
    const newLang = lang === "ru" ? "uz" : "ru"
    setLang(newLang)
    localStorage.setItem("lang", newLang)
  }

  const info = characterInfo[character] || {}
  const displayName = info[lang] || character
  const years = info.years || ""
  const avatar = info.avatar || "/placeholder.png"

  // Insert a welcome message on first load
  useEffect(() => {
    if (character && welcomeMessages[character]) {
      setMessages([{ sender: "character", text: welcomeMessages[character] }])
    }
  }, [character])

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input.trim() };
    // Build history: all prior messages + the new user message
    const priorHistory = messages.map(m => ({ sender: m.sender, text: m.text }));
    const fullHistory = [...priorHistory, userMsg];
    // Add user message and a placeholder for assistant reply
    let assistantIdx = -1;
    setMessages(prev => {
      const withUser = [...prev, userMsg];
      assistantIdx = withUser.length;
      return [...withUser, { sender: "character", text: "" }];
    });
    setInput("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.text,
          character,
          language: lang,
          history: fullHistory,
        }),
      });
      if (!res.ok) throw new Error("API error");

      // If the server does not stream, fallback to JSON response
      if (!res.body) {
        const data = await res.json();
        setMessages(prev => {
          const copy = [...prev];
          copy[assistantIdx] = { sender: "character", text: data.reply };
          return copy;
        });
        return;
      }

      const decoder = new TextDecoder();
      const reader = res.body.getReader();
      let done = false;

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n");
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed) continue;
            if (trimmed === "data: [DONE]") {
              done = true;
              break;
            }
            if (trimmed.startsWith("data:")) {
              const jsonStr = trimmed.replace(/^data:\s*/, "");
              try {
                const dataObj = JSON.parse(jsonStr);
                const content = dataObj?.choices?.[0]?.delta?.content;
                if (content) {
                  setMessages(prev => {
                    const copy = [...prev];
                    const cur = copy[assistantIdx] || { sender: "character", text: "" };
                    copy[assistantIdx] = { ...cur, text: (cur.text || "") + content };
                    return copy;
                  });
                }
              } catch (e) {
                // ignore malformed JSON lines
              }
            }
          }
        }
      }
    } catch (e) {
      console.error(e);
      // Replace placeholder with an error message
      setMessages(prev => {
        const copy = [...prev];
        if (assistantIdx >= 0) copy[assistantIdx] = { sender: "character", text: "Error: failed to get response." };
        return copy;
      });
    }
  }

  // Auto‑scroll on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const t = translations[lang]

  return (
    <main className="flex flex-col h-screen bg-gray-900 bg-gradient-to-b from-gray-800 via-gray-900 to-black p-4 text-gray-200 relative">
      {/* Language Switcher */}
      <button onClick={toggleLang} className="absolute top-4 right-4 px-3 py-1 bg-[#d4af37] text-gray-900 rounded">
        {lang === "ru" ? "RU" : "UZ"}
      </button>

      {/* Header with avatar, name, years */}
      <div className="flex items-center gap-4 mb-4 p-3 sm:p-4 bg-gray-800 bg-opacity-80 rounded-xl ring-2 ring-[#d4af37] ring-opacity-50 transition-shadow hover:ring-4">
        <div className="relative w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
          <Image src={avatar} alt={displayName} fill className="rounded-full object-cover" priority />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[#d4af37]">{displayName}</h1>
          {years && <p className="text-sm text-gray-300">{years}</p>}
        </div>
      </div>

      {/* Chat messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 p-2 bg-gray-800 bg-opacity-50 rounded-lg mb-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-xs p-3 rounded-lg ${{
              user: "bg-[#d4af37] text-gray-900",
              character: "bg-gray-700 text-gray-200",
            }[msg.sender]} ${msg.sender === "character" && !msg.text ? "animate-pulse" : ""}`}>{msg.text || <span className="opacity-50">…</span>}</div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2 p-2 bg-gray-800 bg-opacity-90 sticky bottom-0 pb-[env(safe-area-inset-bottom)]" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder={t.placeholder}
          className="flex-1 px-4 py-3 bg-gray-800 text-gray-200 rounded min-w-[44px] min-h-[44px]"
        />
        <button onClick={handleSend} className="px-4 py-2 bg-[#d4af37] text-gray-900 font-semibold rounded hover:bg-[#c49c2f] min-w-[44px] min-h-[44px] focus-visible:outline">
          {t.send}
        </button>
      </div>
    </main>
  )
}
