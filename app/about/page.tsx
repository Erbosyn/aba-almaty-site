"use client";

import React from "react";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[#fcfdfd]">
            <div className="container mx-auto px-6 pt-40 pb-24">
                <div className="max-w-4xl mx-auto">
                    <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-[#319795] uppercase bg-[#e6fffa] rounded-full animate-fade-in">
                        Біз туралы көбірек біліңіз
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black text-[#1a202c] mb-12 leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
                        Балаларға бақытты <span className="text-[#38b2ac]">болашақ</span> сыйлау - біздің миссиямыз
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 animate-fade-in" style={{ animationDelay: "0.2s" }}>
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl h-[500px]">
                            <img
                                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2040"
                                alt="Therapy Room"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex flex-col justify-center">
                            <h2 className="text-3xl font-bold mb-6 text-[#1a202c]">Кәсіби көзқарас</h2>
                            <p className="text-xl text-[#4a5568] leading-relaxed mb-6">
                                Біздің орталық Алматы қаласында аутизм және даму ерекшеліктері бар балаларға көмектесу мақсатында құрылған. Біз тек қана халықаралық стандарттарға сай келетін, ғылыми дәлелденген ABA (Applied Behavior Analysis) терапиясын қолданамыз.
                            </p>
                            <p className="text-xl text-[#4a5568] leading-relaxed">
                                Әрбір бала — қайталанбас тұлға. Сондықтан біз стандартты схемалар бойынша емес, баланың жеке мүмкіндіктері мен ата-ананың сұранысына қарай даму жоспарын құрамыз.
                            </p>
                        </div>
                    </div>

                    <div className="bg-[#f1f5f9] p-12 rounded-[4rem] mb-20">
                        <h2 className="text-4xl font-bold text-center mb-16">Біздің құндылықтарымыз</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { title: "Ашықтық", desc: "Ата-аналар терапия процесін кез келген уақытта бақылай алады.", icon: "💎" },
                                { title: "Нәтиже", desc: "Біз құрғақ уәде бермейміз, әрбір дағдының қалыптасуын цифрлармен өлшейміз.", icon: "📈" },
                                { title: "Мейірімділік", desc: "Біз үшін баланың эмоционалды жайлылығы бірінші орында.", icon: "❤️" }
                            ].map((item, i) => (
                                <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-[#e2e8f0]">
                                    <div className="text-4xl mb-6">{item.icon}</div>
                                    <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                                    <p className="text-[#718096] text-lg leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-center">
                        <h3 className="text-3xl font-bold mb-8">Балаңыздың дамуын кәсіби мамандарға сеніп тапсырыңыз</h3>
                        <Link
                            href="/#contact"
                            className="inline-block px-12 py-5 bg-[#38b2ac] text-white rounded-2xl font-bold text-xl hover:bg-[#319795] transition-all shadow-xl shadow-[#38b2ac]/20 hover:-translate-y-1"
                        >
                            Консультацияға жазылу
                        </Link>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
        </div>
    );
}
