"use client"
import React, { useState, useEffect } from "react"
import Image from "next/image"

const imageMap = {
  "ulugbek": "/ulugbek.png",
  "al-beruni": "/al-beruni.png",
  "amir-timur": "/amir-timur.png",
  "babur": "/babur.png",
  "al-khorezmi": "/al-khorezmi.png",
}

const characters = [
  {
    nameRu: "Улугбек",
    nameUz: "Ulugbek",
    years: "1394‑1449",
    descriptionRu: "Узбекский астроном и ученый",
    descriptionUz: "O'zbek astronomi va olimi",
    locked: false,
    slug: "ulugbek",
  },
  {
    nameRu: "Аль‑Беруни",
    nameUz: "Al-Beruniy",
    years: "973‑1048",
    descriptionRu: "Персидский ученый, географ и историк",
    descriptionUz: "Fors olimi, geograf va tarixchi",
    locked: false,
    slug: "al-beruni",
  },
  {
    nameRu: "Амир Тимур",
    nameUz: "Amir Temur",
    years: "1336‑1405",
    descriptionRu: "Завоеватель и полководец",
    descriptionUz: "Bosqinchi va qo'mondon",
    locked: false,
    slug: "amir-timur",
  },
  {
    nameRu: "Бабур",
    nameUz: "Babur",
    years: "1483‑1530",
    descriptionRu: "Основатель империи Моголов",
    descriptionUz: "Mog'ul imperiyasining asoschisi",
    locked: true,
    slug: "babur",
  },
  {
    nameRu: "Аль‑Хорезми",
    nameUz: "Al-Xorazmiy",
    years: "c. 780‑850",
    descriptionRu: "Математик, астроном и географ",
    descriptionUz: "Matematik, astronom va geograf",
    locked: true,
    slug: "al-khorezmi",
  },
]

const translations = {
  ru: {
    heading: "Выберите персонажа",
    start: "Начать разговор",
  },
  uz: {
    heading: "Qahramonni tanlang",
    start: "Suhbatni boshlash",
  },
}

export default function Characters() {
  const [lang, setLang] = useState("ru")
  useEffect(() => {
    const stored = localStorage.getItem("lang")
    if (stored) setLang(stored)
  }, [])
  const toggleLang = () => {
    const newLang = lang === "ru" ? "uz" : "ru"
    setLang(newLang)
    localStorage.setItem("lang", newLang)
  }
  const t = translations[lang]

  return (
    <main className="min-h-screen bg-gray-900 bg-gradient-to-b from-gray-800 via-gray-900 to-black p-4 sm:p-6 flex flex-col items-center relative text-gray-200">
      <button onClick={toggleLang} className="absolute top-4 right-4 px-3 py-2 min-w-[44px] min-h-[44px] bg-[#d4af37] text-gray-900 rounded">
        {lang === "ru" ? "RU" : "UZ"}
      </button>
      <h1 className="text-4xl font-bold text-[#d4af37] mb-8">{t.heading}</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full max-w-5xl">
        {characters.map((c) => (
          <div
            key={c.slug}
            className={`bg-gray-800 bg-opacity-80 rounded-xl overflow-hidden transition-all duration-300 transform ${c.locked ? "blur-sm opacity-70" : "hover:scale-105 hover:ring-4 hover:ring-[#d4af37]"}`}
          >
            <div className="relative w-full h-40 sm:h-48">
              <Image
                src={imageMap[c.slug] ?? "/placeholder.png"}
                alt={`Portrait of ${lang === "ru" ? c.nameRu : c.nameUz}`}
                fill
                className="object-cover rounded-t-xl"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60 rounded-t-xl"></div>
            </div>
            <div className="p-4 sm:p-6 flex flex-col items-center text-center flex-grow">
              <h2 className="text-2xl font-semibold text-[#d4af37]">
                {lang === "ru" ? c.nameRu : c.nameUz}
              </h2>
              <p className="text-sm text-gray-300">{c.years}</p>
              <p className="my-4 text-gray-200">
                {lang === "ru" ? c.descriptionRu : c.descriptionUz}
              </p>
              {c.locked ? (
                <span className="text-2xl">🔒</span>
              ) : (
                <a href={`/chat/${c.slug}`} className="mt-auto px-5 py-3 bg-[#d4af37] text-gray-900 rounded-full font-medium hover:bg-[#c49c2f] transition">
                  {t.start}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
