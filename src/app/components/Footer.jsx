'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { FaFacebook, FaLinkedin } from 'react-icons/fa';
import { FaSquareTwitter } from 'react-icons/fa6';

const Footer = () => {

    const pathname=usePathname()
    if(pathname.includes('deshboard')){
        return null
    }
    return (
        <footer className="bg-[#081B29] text-gray-300">
            <div className="max-w-7xl mx-auto px-6 py-14">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Logo & About */}
                    <div>
                        <h2 className="text-3xl font-bold">
                            <span className="text-[#40E0D0]">Startup</span>
                            <span className="text-[#0A6FAF]">Forge</span>
                        </h2>

                        <p className="mt-4 text-gray-400 text-sm leading-6">
                            StartupForge is a platform where startup founders can publish startup ideas, build teams, and recruit collaborators.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/" className="hover:text-[#40E0D0] duration-300">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/jobs" className="hover:text-[#40E0D0] duration-300">
                                    Jobs
                                </Link>
                            </li>
                            <li>
                                <Link href="/companies" className="hover:text-[#40E0D0] duration-300">
                                    Companies
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-[#40E0D0] duration-300">
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-5">
                            Contact Info
                        </h3>

                        <div className="space-y-3 text-sm">
                            <p>📍 Dhaka, Bangladesh</p>
                            <p>📧 support@startupforge.com</p>
                            <p>📞 +880 1234-5678900</p>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-5">
                            Follow Us
                        </h3>

                        <div className="flex gap-4">
                            <Link
                                href="#"
                                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#40E0D0] hover:text-black flex items-center justify-center duration-300"
                            >
                                <FaFacebook />
                            </Link>

                            <Link
                                href="#"
                                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#40E0D0] hover:text-black flex items-center justify-center duration-300"
                            >
                                <FaSquareTwitter />
                            </Link>

                            <Link
                                href="#"
                                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#40E0D0] hover:text-black flex items-center justify-center duration-300"
                            >
                                <FaLinkedin />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
                    <p className="text-sm text-gray-400">
                        © 2026 StartupForge. All rights reserved.
                    </p>

                    <div className="flex gap-6 text-sm">
                        <a href="/privacy" className="hover:text-[#40E0D0]">
                            Privacy Policy
                        </a>
                        <a href="/terms" className="hover:text-[#40E0D0]">
                            Terms & Conditions
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;