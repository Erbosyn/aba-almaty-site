"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="py-16 bg-[#171923] text-[#718096] border-t border-[#2d3748]">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#38b2ac]/20 rounded-lg flex items-center justify-center text-[#38b2ac] font-bold text-sm">
                        A
                    </div>
                    <span className="text-white font-bold">ABA Almaty</span>
                </div>
                <p>© 2024 Барлық құқықтар қорғалған.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white transition-colors">Instagram</a>
                    <a href="#" className="hover:text-white transition-colors">Facebook</a>
                    <Link href="https://wa.me/77079481769?text=%D0%A1%D3%99%D0%BB%D0%B5%D0%BC%D0%B5%D1%82%D1%81%D1%96%D0%B7%20%D0%B1%D0%B5!%20ABA-%D1%82%D0%B5%D1%80%D0%B0%D0%BF%D0%B8%D1%8F%20%D0%B1%D0%BE%D0%B9%D1%8B%D0%BD%D1%88%D0%B0%20%D0%BA%D0%B5%D2%AD%D0%B5%D1%81%20%D0%B0%D0%BB%D2%AF%D1%8B%D0%BC%20%D0%BA%D0%B5%D0%BB%D0%B5%D0%B4%D1%96." className="hover:text-white transition-colors">WhatsApp</Link>
                </div>
            </div>
        </footer>
    );
}
