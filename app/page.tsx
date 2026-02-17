"use client";

import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fcfdfd] text-[#2d3748] font-sans selection:bg-[#4fd1c5] selection:text-white">
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-[#e6fffa] to-transparent opacity-50" />
          <div className="absolute -top-24 -left-24 -z-10 w-96 h-96 bg-[#4fd1c5]/10 rounded-full blur-3xl" />

          <div className="container mx-auto px-6">
            <div className="flex flex-wrap items-center">
              <div className="w-full lg:w-1/2 mb-12 lg:mb-0">
                <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-[#319795] uppercase bg-[#e6fffa] rounded-full">
                  Алматыдағы ABA Терапиясы
                </div>
                <h1 className="text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6 text-[#1a202c]">
                  Балаңыздың <span className="text-[#38b2ac]">ертеңіне</span> бүгін инвестиция жасаңыз
                </h1>
                <p className="text-xl text-[#4a5568] mb-10 leading-relaxed max-w-xl">
                  Аутизм және даму ерекшеліктері бар балаларға арналған ғылыми дәлелденген ABA-терапиясы. Әр балаға жеке көзқарас және нәтижеге бағытталған жұмыс.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="#contact" className="px-8 py-4 bg-[#38b2ac] text-white rounded-2xl font-bold text-lg hover:bg-[#319795] transition-all shadow-lg shadow-[#38b2ac]/20 hover:-translate-y-1">
                    Кеңес алу
                  </a>
                  <a href="#services" className="px-8 py-4 bg-white text-[#1a202c] border-2 border-[#e2e8f0] rounded-2xl font-bold text-lg hover:bg-[#f7fafc] transition-all">
                    Қызметтерді көру
                  </a>
                </div>
                <div className="mt-12 flex items-center gap-6">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-gray-200">
                        <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex text-[#ecc94b]">
                      {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                    </div>
                    <p className="text-sm font-medium text-[#718096]">100+ риза ата-аналар</p>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 relative px-4">
                <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1576091160550-217359f4ecf8?q=80&w=2070&auto=format&fit=crop"
                    alt="ABA Therapy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                <div className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-3xl shadow-xl hidden lg:block animate-bounce-slow">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#4fd1c5] rounded-full flex items-center justify-center text-white">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1a202c]">Сертификатталған мамандар</p>
                      <p className="text-xs text-[#718096]">Халықаралық стандарт</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-24 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-16 text-[#1a202c]">Неліктен бізді таңдайды?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  title: "Ғылыми негізделген",
                  desc: "Біз тек дәлелденген және тиімді ABA (Applied Behavior Analysis) әдістемелерін қолданамыз.",
                  icon: "📊"
                },
                {
                  title: "Жеке бағдарлама",
                  desc: "Әр баланың қажеттілігіне қарай арнайы оқыту жоспары жасалады.",
                  icon: "🎯"
                },
                {
                  title: "Ата-аналармен жұмыс",
                  desc: "Біз ата-аналарды үй жағдайында баланы қолдауға және үйретуге баулимыз.",
                  icon: "🤝"
                }
              ].map((item, i) => (
                <div key={i} className="group p-8 rounded-3xl bg-[#f7fafc] hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-[#e6fffa]">
                  <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform">{item.icon}</div>
                  <h3 className="text-2xl font-bold mb-4 text-[#2d3748]">{item.title}</h3>
                  <p className="text-[#718096] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-[#f1f5f9]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-extrabold mb-6 text-[#1a202c]">Біздің қызметтеріміз</h2>
                <p className="text-lg text-[#4a5568]">Баланың әлеуметтік, коммуникативтік және когнитивтік дағдыларын дамытуға арналған кешенді тәсіл.</p>
              </div>
              <a href="#contact" className="text-[#38b2ac] font-bold flex items-center gap-2 hover:underline">
                Толық прайс-лист <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Бастапқы диагностика", price: "Келісімді", color: "bg-blue-500", slug: "diagnosis" },
                { name: "Жеке ABA-сабақтары", price: "Сағатына 5000₸-ден", color: "bg-[#38b2ac]", slug: "individual" },
                { name: "Әлеуметтік топтар", price: "Айына 35 000₸-ден", color: "bg-purple-500", slug: "groups" },
                { name: "Ата-аналар үшін тренинг", price: "Тегін (алғашқы)", color: "bg-orange-400", slug: "parents" }
              ].map((service, i) => (
                <Link key={i} href={`/services/${service.slug}`} className="bg-white p-8 rounded-3xl shadow-sm border border-[#e2e8f0] hover:shadow-xl transition-all hover:-translate-y-2 group">
                  <div className={`w-12 h-1.5 rounded-full ${service.color} mb-6 group-hover:w-full transition-all duration-500`} />
                  <h4 className="text-xl font-bold mb-4">{service.name}</h4>
                  <p className="text-[#718096] mb-6">Баланың мүмкіндіктерін бағалау және даму бағытын анықтау.</p>
                  <div className="flex justify-between items-center mt-auto">
                    <div className="font-bold text-[#1a202c]">{service.price}</div>
                    <div className="w-8 h-8 rounded-full bg-[#f1f5f9] flex items-center justify-center text-[#38b2ac] group-hover:bg-[#38b2ac] group-hover:text-white transition-colors">
                      →
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-extrabold text-center mb-16">Ата-аналардың шынайы пікірлері</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "Айгерім S.", text: "ABA-терапияға келгелі балам сөйлей бастады. Мамандар өте білікті және мейірімді.", role: "Анасы" },
                { name: "Мұрат K.", text: "Бұл орталықта біз өзімізді үйдегідей сезінеміз. Нәтижелер бір айдан кейін байқалды.", role: "Әкесі" },
                { name: "Динара А.", text: "Баламның мінез-құлқы жақсарып, өздігінен киінуді үйренді. Рахмет сіздерге!", role: "Анасы" }
              ].map((testi, i) => (
                <div key={i} className="bg-[#f8fafc] p-10 rounded-[2.5rem] relative hover:shadow-lg transition-all border border-transparent hover:border-[#38b2ac]/20">
                  <div className="text-[#38b2ac] text-4xl mb-6">"</div>
                  <p className="text-lg text-[#4a5568] mb-8 font-medium leading-relaxed italic">{testi.text}</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4fd1c5] to-[#38b2ac]" />
                    <div>
                      <div className="font-bold text-[#1a202c]">{testi.name}</div>
                      <div className="text-sm text-[#718096]">{testi.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 bg-[#f1f5f9]">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl font-extrabold mb-6">Жұмыс процесі қалай жүреді?</h2>
              <p className="text-lg text-[#4a5568]">Біз бақытты болашаққа апаратын әрбір қадамды мұқият жоспарлаймыз.</p>
            </div>
            <div className="relative">
              {/* Connector Line */}
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-[#38b2ac]/20 -translate-y-1/2 z-0" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                {[
                  { step: "01", title: "Консультация", desc: "Алғашқы кездесу және ата-анамен сұхбат", icon: "💬" },
                  { step: "02", title: "Диагностика", desc: "Баланың деңгейін кәсіби бағалау (VB-MAPP, ABLLS-R)", icon: "📋" },
                  { step: "03", title: "Бағдарлама", desc: "Жеке даму жоспарын құру", icon: "⚙️" },
                  { step: "04", title: "Сабақтар", desc: "Тұрақты терапия және нәтижені бақылау", icon: "🚀" }
                ].map((item, i) => (
                  <div key={i} className="bg-white p-8 rounded-[3rem] shadow-sm hover:shadow-xl transition-all border border-[#e2e8f0]">
                    <div className="w-16 h-16 bg-[#e6fffa] rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-inner">
                      {item.icon}
                    </div>
                    <div className="text-[#38b2ac] font-black text-sm mb-2">ҚАДАМ {item.step}</div>
                    <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                    <p className="text-[#718096] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-4xl font-extrabold text-center mb-16">Жиі қойылатын сұрақтар</h2>
            <div className="space-y-4">
              {[
                { q: "ABA-терапия деген не?", a: "ABA (Applied Behavior Analysis) — мінез-құлықты қолданбалы талдау. Бұл баланың әлеуметтік маңызды мінез-құлқын жақсартуға бағытталған, ғылыми дәлелденген оқыту әдістемесі." },
                { q: "Сабақтар қанша уақытқа созылады?", a: "Әр баланың қажеттілігіне қарай сабақтар 1 сағаттан 4 сағатқа дейін созылуы мүмкін. Орташа есеппен аптасына 10-15 сағат ұсынылады." },
                { q: "Нәтиже қашан болады?", a: "Алғашқы кішігірім оң өзгерістер 2-4 аптадан кейін байқала бастайды. Тұрақты нәтиже үшін жүйелі жұмыс маңызды." },
                { q: "Ата-аналар сабаққа қатыса ала ма?", a: "Иә, біз ата-аналардың қатысуын және дағдыларды үй жағдайында қолдануын қолдаймыз. Арнайы ата-аналарға арналған оқыту курстарымыз бар." }
              ].map((faq, i) => (
                <details key={i} className="group border border-[#e2e8f0] rounded-3xl overflow-hidden hover:border-[#38b2ac]/50 transition-colors">
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none font-bold text-lg text-[#1a202c]">
                    {faq.q}
                    <span className="text-[#38b2ac] transition-transform group-open:rotate-180">↓</span>
                  </summary>
                  <div className="p-6 pt-0 text-[#4a5568] leading-relaxed border-t border-[#f1f5f9]">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact form (updated with Map) */}
        <section id="contact" className="py-24 bg-[#1a202c] text-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap -mx-6">
              <div className="w-full lg:w-1/2 px-6 mb-16 lg:mb-0">
                <h2 className="text-4xl font-extrabold mb-8">Бізбен хабарласыңыз</h2>
                <p className="text-xl text-[#a0aec0] mb-12">Сұрақтарыңыз болса немесе бірінші сабаққа жазылғыңыз келсе, форманы толтырыңыз немесе тікелей хабарласыңыз.</p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-[#38b2ac] group-hover:bg-[#38b2ac] group-hover:text-white transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div>
                      <p className="text-[#718096] text-sm">Телефон</p>
                      <p className="text-xl font-bold">+7 (707) 948-17-69</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-[#38b2ac] group-hover:bg-[#38b2ac] group-hover:text-white transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <p className="text-[#718096] text-sm">Мекен-жайы</p>
                      <p className="text-xl font-bold">Алматы қ., Абай даңғылы, 150</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-[#38b2ac] group-hover:bg-[#38b2ac] group-hover:text-white transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                      <p className="text-[#718096] text-sm">Жұмыс уақыты</p>
                      <p className="text-xl font-bold">Дс-Жм: 09:00 - 19:00</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 px-6">
                <div className="bg-white rounded-[3rem] p-8 md:p-12 text-[#1a202c] shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#e6fffa] rounded-full -mr-16 -mt-16 -z-0" />
                  <form className="relative z-10 space-y-6">
                    <div>
                      <label className="block text-sm font-bold mb-2 text-[#4a5568]">Атыңыз</label>
                      <input type="text" className="w-full px-6 py-4 rounded-2xl bg-[#f7fafc] border-2 border-[#e2e8f0] focus:border-[#38b2ac] outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2 text-[#4a5568]">Телефон нөмірі</label>
                      <input type="tel" className="w-full px-6 py-4 rounded-2xl bg-[#f7fafc] border-2 border-[#e2e8f0] focus:border-[#38b2ac] outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2 text-[#4a5568]">Хабарлама (міндетті емес)</label>
                      <textarea className="w-full px-6 py-4 rounded-2xl bg-[#f7fafc] border-2 border-[#e2e8f0] focus:border-[#38b2ac] outline-none transition-all h-32 resize-none"></textarea>
                    </div>
                    <button className="w-full bg-[#38b2ac] text-white font-bold py-5 rounded-2xl hover:bg-[#319795] transition-all text-lg shadow-xl shadow-[#38b2ac]/30 hover:-translate-y-1">
                      Хабарлама жіберу
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
