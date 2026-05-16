"use client"
import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"

const translations = {
  ru: {
    title: "Ajdodlar",
    subtitle: "Говори с великими предками",
    button: "Начать путешествие",
    heroScroll: "Прокрутите вниз",
    charactersTitle: "Великие предки",
    howItWorksTitle: "Как это работает?",
    ctaText: "Начни своё путешествие в историю",
    steps: [
      {
        number: "01",
        title: "Выбери предка",
        description: "Выбери одного из 5 великих исторических личностей",
      },
      {
        number: "02",
        title: "Задай вопрос",
        description: "Спроси о жизни, открытиях или мудрости",
      },
      {
        number: "03",
        title: "Получи мудрость",
        description: "Получи ответ от первого лица, как будто предок жив",
      },
    ],
  },
  uz: {
    title: "Ajdodlar",
    subtitle: "Buyuk ajdodlar bilan suhbatlash",
    button: "Safarni boshlash",
    heroScroll: "Quyiga aylantiring",
    charactersTitle: "Buyuk ajdodlar",
    howItWorksTitle: "Qanday ishlaydi?",
    ctaText: "Tarixda o'z sayohatingizni boshlang",
    steps: [
      {
        number: "01",
        title: "Ajdodni tanlang",
        description: "5 ta buyuk tarixiy shaxsdan birini tanlang",
      },
      {
        number: "02",
        title: "Savol bering",
        description: "Hayot, kashfiyotlar yoki hikmat haqida so'rang",
      },
      {
        number: "03",
        title: "Hikmat oling",
        description: "Go'yo ajdod tirikdek, birinchi shaxsda javob oling",
      },
    ],
  },
}

// Character data (shared, language‑specific fields will be selected at render time)
const characters = [
  {
    slug: "ulugbek",
    nameRu: "Улугбек",
    nameUz: "Ulugbek",
    years: "1394–1449",
    descRu: "Великий астроном, построивший обсерваторию в Самарканде",
    descUz: "Samarqandda rasadxona qurgan buyuk astronom",
  },
  {
    slug: "al-beruni",
    nameRu: "Аль‑Беруни",
    nameUz: "Al-Beruniy",
    years: "973–1048",
    descRu: "Энциклопедист, вычисливший радиус Земли",
    descUz: "Yer radiusini hisoblagan ensiklopedist",
  },
  {
    slug: "amir-timur",
    nameRu: "Амир Тимур",
    nameUz: "Amir Temur",
    years: "1336–1405",
    descRu: "Основатель империи Тимуридов, сделавший Самарканд столицей мира",
    descUz: "Samarqandni dunyo poytaxtiga aylantirgan",
  },
  {
    slug: "babur",
    nameRu: "Бабур",
    nameUz: "Babur",
    years: "1483–1530",
    descRu: "Поэт и основатель империи Великих Моголов",
    descUz: "Shoir va Buyuk Mo'g'ullar imperiyasi asoschisi",
  },
  {
    slug: "al-khorezmi",
    nameRu: "Аль‑Хорезми",
    nameUz: "Al-Xorazmiy",
    years: "780–850",
    descRu: "Отец алгебры, давший миру слово «алгоритм»",
    descUz: "Algebraning otasi, «algoritm» so'zini dunyoga bergan",
  },
];

export default function Home() {
  const [stars, setStars] = useState([]);

  // generate stars once
  useEffect(() => {
    const starsArray = [];
    for (let i = 0; i < 150; i++) {
      const size = Math.random() * 2 + 1; // 1-3px
      const x = Math.random() * 2000 - 1000; // allow beyond viewport
      const y = Math.random() * 2000 - 1000;
      const duration = Math.random() * 3 + 2; // 2-5s
      const delay = Math.random() * 5; // 0-5s
      starsArray.push({ size, x, y, duration, delay, id: i });
    }
    setStars(starsArray);
  }, []);
  const [lang, setLang] = useState("ru");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem("lang");
    if (stored) setLang(stored);
  }, []);

  // close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggleLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem("lang", newLang);
    setDropdownOpen(false);
  };

  const t = translations[lang];

  return (
    <main className="relative min-h-screen bg-navy-900 text-gray-200 overflow-x-hidden">
      {/* Starfield container */}
      <div className="starfield-container" />
      {stars.map(star => (
        <div
          key={star.id}
          className="star"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}px`,
            top: `${star.y}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}


      {/* Language dropdown */}
      <div className="absolute top-4 right-4 z-20" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 px-3 py-2 min-w-[44px] bg-[#d4af37] text-gray-900 rounded"
        >
          {lang === "ru" ? "🇷🇺 Русский" : "🇺🇿 O'zbek"}
          <svg
            className={`w-3 h-3 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {dropdownOpen && (
          <div className="mt-1 bg-[#2c2c3a] rounded shadow-lg">
            <button
              onClick={() => toggleLang("ru")}
              className="block w-full text-left px-3 py-2 hover:bg-[#3a3a4f]"
            >
              🇷🇺 Русский
            </button>
            <button
              onClick={() => toggleLang("uz")}
              className="block w-full text-left px-3 py-2 hover:bg-[#3a3a4f]"
            >
              🇺🇿 O'zbek
            </button>
          </div>
        )}
      </div>

      {/* ==== Section 1 – Hero ==== */}
      <section id="hero" className="flex flex-col items-center justify-center min-h-screen relative py-20 px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#d4af37] mb-4 glowing-title animate-fade-in-title z-10">
          {t.title}
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 z-10 animate-fade-in-subtitle delay-3000">
          {t.subtitle}
        </p>
        <Link href="/characters">
          <button className="px-6 sm:px-10 py-3 sm:py-4 bg-[#d4af37] text-gray-900 font-semibold rounded-full hover:bg-[#c49c2f] transition-shadow shadow-lg hover:shadow-xl z-10 animate-pulse-glow mx-2">
            {t.button}
          </button>
        </Link>
        {/* scroll arrow */}
        <a href="#characters" className="mt-12 animate-bounce text-gray-400 z-10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </section>

      {/* ==== Section 2 – Characters ==== */}
      <section id="characters" className="py-16 bg-navy-900 relative z-10">
        <h2 className="text-4xl font-bold text-center text-[#d4af37] mb-12">
          {t.charactersTitle}
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {characters.map((c) => {
            const name = lang === "ru" ? c.nameRu : c.nameUz;
            const desc = lang === "ru" ? c.descRu : c.descUz;
            return (
              <Link key={c.slug} href={`/chat/${c.slug}`} className="block bg-[#1a1a2e] rounded-lg p-6 hover:border-2 hover:border-[#d4af37] transition-shadow shadow-lg hover:shadow-2xl h-full">
                  <h3 className="text-xl font-semibold text-[#d4af37] mb-2">
                    {name} <span className="text-gray-400 text-sm">{c.years}</span>
                  </h3>
                  <p className="text-gray-300 text-sm">{desc}</p>
                </Link>
            );
          })}
        </div>
      </section>

      {/* ==== Section 3 – How it works ==== */}
      <section id="how-it-works" className="py-20 bg-[#0a0a1a] relative z-10">
        <h2 className="text-4xl font-bold text-center text-[#d4af37] mb-12">
          {t.howItWorksTitle}
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.steps.map((s, i) => (
            <div key={i} className="bg-[#1a1a2e] rounded-lg p-8 text-center shadow-lg hover:shadow-2xl transition">
              <div className="text-5xl font-bold text-[#d4af37] mb-4">{s.number}</div>
              <h3 className="text-xl font-semibold text-gray-100 mb-2">{s.title}</h3>
              <p className="text-gray-300 text-sm">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ==== Section 4 – CTA ==== */}
      <section id="cta" className="py-24 bg-navy-900 text-center relative z-10">
        <h2 className="text-3xl font-bold text-[#d4af37] mb-6">{t.ctaText}</h2>
        <Link href="/characters">
          <button className="px-12 py-4 bg-[#d4af37] text-gray-900 font-semibold rounded-full hover:bg-[#c49c2f] transition-shadow shadow-lg hover:shadow-xl animate-pulse-glow">
            {t.button}
          </button>
        </Link>
      </section>

      {/* Global Styles */}
      <style jsx>{`
        .starfield-container { position: fixed; inset: 0; z-index: 0; }
        .star { position: absolute; background: #fff; border-radius: 50%; z-index: 0; opacity: 0.2; animation-name: twinkle; animation-iteration-count: infinite; animation-timing-function: ease-in-out; }
        @keyframes twinkle { 0%,100% { opacity: 0.2; } 50% { opacity: 1; } }
        .starfield {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: transparent;
          box-shadow:
            0 0 2px #fff,
            200px 100px 2px #fff,
            400px 300px 2px #fff,
            600px 200px 2px #fff,
            800px 400px 2px #fff,
            1000px 150px 2px #fff,
            1200px 350px 2px #fff;
          animation: twink 6s infinite ease-in-out;
        }
        @keyframes twink {
          0%,100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        .glowing-title { text-shadow: 0 0 10px #d4af37, 0 0 20px #d4af37, 0 0 30px #d4af37; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        .animate-fade-in-title { animation: fadeIn 1s ease-out forwards; }
        .animate-fade-in-subtitle { animation: fadeIn 1s ease-out forwards; }
        .delay-3000 { animation-delay: 0.5s; }
        @keyframes pulseGlow { 0%,100% { box-shadow:0 0 8px #d4af37,0 0 12px #d4af37; } 50% { box-shadow:0 0 16px #d4af37,0 0 24px #d4af37; } }
        .animate-pulse-glow { animation: pulseGlow 2s infinite; }
      `}</style>
    </main>
  );
}



