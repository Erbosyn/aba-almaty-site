"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const serviceData: Record<string, {
    title: string;
    subtitle: string;
    description: string;
    features: string[];
    image: string;
    price: string;
}> = {
    diagnosis: {
        title: "Бастапқы диагностика",
        subtitle: "Баланың даму деңгейін кәсіби бағалау",
        description: "Біз халықаралық деңгейде танылған VB-MAPP және ABLLS-R әдістемелерін қолдана отырып, баланың қазіргі дағдыларын жан-жақты тексереміз. Бұл терапияны дұрыс бағытта бастаудың ең маңызды қадамы.",
        features: [
            "Коммуникативті дағдыларды тексеру",
            "Әлеуметтік өзара әрекеттесуді бағалау",
            "Оқу дағдылары мен когнитивті деңгейі",
            "Ата-аналарға толық есеп беру"
        ],
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2040&auto=format&fit=crop",
        price: "Келісімді"
    },
    individual: {
        title: "Жеке ABA-сабақтары",
        subtitle: "Әр балаға арналған 1-де-1 форматындағы жұмыс",
        description: "Сабақтар баланың жеке даму бағдарламасына сәйкес өткізіледі. Біз жаңа дағдыларды (сөйлеу, өзіне-өзі қызмет көрсету, академиялық білім) қалыптастыруға және жағымсыз мінез-құлықты азайтуға көмектесеміз.",
        features: [
            "Сертификатталған ABA-терапевт",
            "Жеке оқыту кабинеті",
            "Марапаттау жүйесіне негізделген оқыту",
            "Күнделікті прогресс журналы"
        ],
        image: "https://images.unsplash.com/photo-1576091160611-259da2e39122?q=80&w=2070&auto=format&fit=crop",
        price: "Сағатына 5000₸-ден"
    },
    groups: {
        title: "Әлеуметтік топтар",
        subtitle: "Құрдастармен қарым-қатынас дағдыларын дамыту",
        description: "Шағын топтарда (3-5 бала) балалар өзара сөйлесуді, ойын ойнауды, кезектесуді және топтық ережелерді сақтауды үйренеді. Бұл балабақшаға немесе мектепке бейімделу үшін таптырмас көмек.",
        features: [
            "Коммуникативтік ойындар",
            "Эмоционалды интеллектті дамыту",
            "Бірлескен тапсырмаларды орындау",
            "Әлеуметтік ортаға бейімделу"
        ],
        image: "https://images.unsplash.com/photo-1502086223501-7ea24430548d?q=80&w=2070&auto=format&fit=crop",
        price: "Айына 35 000₸-ден"
    },
    parents: {
        title: "Ата-аналар үшін тренинг",
        subtitle: "Үйде қолдау көрсету шеберлігі",
        description: "Терапияның нәтижесі ата-ананың қатысуына тікелей байланысты. Біз сізге балаңызбен тиімді қарым-қатынас жасауды, оған жаңа дағдыларды үйретуді және қиын жағдайларды басқаруды үйретеміз.",
        features: [
            "Теориялық негіздер мен практика",
            "Үй тапсырмаларын талдау",
            "Тікелей кері байланыс",
            "Психологиялық қолдау"
        ],
        image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=2040&auto=format&fit=crop",
        price: "Тегін (алғашқы)"
    }
};

export default function ServiceDetailPage() {
    const { id } = useParams();
    const service = serviceData[id as string];

    if (!service) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Қызмет табылмады</h1>
                    <Link href="/" className="text-[#38b2ac] hover:underline">Басты бетке оралу</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fcfdfd]">
            <div className="container mx-auto px-6 pt-32 pb-24">
                <Link href="/#services" className="inline-flex items-center gap-2 text-[#718096] hover:text-[#38b2ac] transition-colors mb-12">
                    ← Барлық қызметтерге оралу
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div className="animate-fade-in">
                        <h1 className="text-5xl lg:text-6xl font-black text-[#1a202c] mb-6 leading-tight">
                            {service.title}
                        </h1>
                        <p className="text-2xl font-bold text-[#38b2ac] mb-8">
                            {service.subtitle}
                        </p>
                        <div className="prose prose-lg text-[#4a5568] max-w-none mb-12">
                            <p className="leading-relaxed text-xl">
                                {service.description}
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-[#e2e8f0] mb-12">
                            <h3 className="text-2xl font-bold mb-6 text-[#1a202c]">Бұл қызмет не береді?</h3>
                            <ul className="space-y-4">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-4">
                                        <div className="w-6 h-6 bg-[#e6fffa] rounded-full flex items-center justify-center text-[#38b2ac] mt-1 flex-shrink-0">
                                            ✓
                                        </div>
                                        <span className="text-lg text-[#4a5568]">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex items-center gap-8">
                            <div>
                                <p className="text-[#718096] text-sm uppercase font-bold tracking-widest mb-1">Бағасы</p>
                                <p className="text-3xl font-black text-[#1a202c]">{service.price}</p>
                            </div>
                            <Link
                                href="https://wa.me/77079481769?text=%D0%A1%D3%99%D0%BB%D0%B5%D0%BC%D0%B5%D1%82%D1%81%D1%96%D0%B7%20%D0%B1%D0%B5!%20ABA-%D1%82%D0%B5%D1%80%D0%B0%D0%BF%D0%B8%D1%8F%20%D0%B1%D0%BE%D0%B9%D1%8B%D0%BD%D1%88%D0%B0%20%D0%BA%D0%B5%D2%AD%D0%B5%D1%81%20%D0%B0%D0%BB%D2%B3%D1%8B%D0%BC%20%D0%BA%D0%B5%D0%BB%D0%B5%D0%B4%D1%96."
                                className="flex-1 bg-[#38b2ac] text-white text-center py-5 rounded-2xl font-bold text-xl hover:bg-[#319795] transition-all shadow-xl shadow-[#38b2ac]/20 hover:-translate-y-1"
                            >
                                Жазылу
                            </Link>
                        </div>
                    </div>

                    <div className="sticky top-32">
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl h-[400px] lg:h-[600px] group">
                            <img
                                src={service.image}
                                alt={service.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                            <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 text-white">
                                <p className="text-sm font-bold uppercase tracking-wider mb-2 opacity-80">Алматы, ABA Терапия</p>
                                <p className="text-2xl font-bold">Сапалы көмек, нақты нәтиже</p>
                            </div>
                        </div>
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
