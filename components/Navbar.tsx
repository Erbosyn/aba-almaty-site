"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#4fd1c5] to-[#38b2ac] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                        A
                    </div>
                    <span className="text-xl font-bold tracking-tight text-[#1a202c]">ABA Almaty</span>
                </Link>
                <div className="hidden md:flex items-center gap-8 font-medium">
                    <Link href="/about" className="hover:text-[#38b2ac] transition-colors">Біз туралы</Link>
                    <Link href="/#services" className="hover:text-[#38b2ac] transition-colors">Қызметтер</Link>
                    <Link href="/#benefits" className="hover:text-[#38b2ac] transition-colors">Неге біз?</Link>
                    <Link href="/#contact" className="hover:text-[#38b2ac] transition-colors">Байланыс</Link>
                    <Link
                        href="https://wa.me/77079481769?text=%D0%A1%D3%99%D0%BB%D0%B5%D0%BC%D0%B5%D1%82%D1%81%D1%96%D0%B7%20%D0%B1%D0%B5!%20ABA-%D1%82%D0%B5%D1%80%D0%B0%D0%BF%D0%B8%D1%8F%20%D0%B1%D0%BE%D0%B9%D1%8B%D0%BD%D1%88%D0%B0%20%D0%BA%D0%B5%D2%AD%D0%B5%D1%81%20%D0%B0%D0%BB%D2%8B%D0%BC%20%D0%BA%D0%B5%D0%BB%D0%B5%D0%B4%D1%96."
                        className="bg-[#38b2ac] text-white px-6 py-2.5 rounded-full hover:bg-[#319795] transition-all hover:shadow-md active:scale-95"
                    >
                        Жазылу
                    </Link>
                </div>
                <div className="md:hidden text-2xl">☰</div>
            </div>
        </nav>
    );
}
