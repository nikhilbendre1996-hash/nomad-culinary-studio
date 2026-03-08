"use client";

export default function MainNavbar() {
    return (
        <nav id="mainNavbar" className="fixed inset-x-0 top-0 z-40 pointer-events-none opacity-0 transform -translate-y-2 bg-white/95 backdrop-blur-sm">
            <div className="w-full px-6 md:px-10 py-4 md:py-6 flex items-center justify-between">
                <div className="flex gap-4 md:gap-8 text-sm md:text-base font-semibold text-black">
                    <a className="cursor-pointer hover:underline">Home</a>
                    <a className="cursor-pointer hover:underline">Showcase</a>
                </div>
                <div className="flex gap-4 md:gap-8 text-sm md:text-base font-semibold text-black">
                    <a className="cursor-pointer hover:underline">Contact</a>
                    <a className="cursor-pointer hover:underline">About</a>
                </div>
            </div>
        </nav>
    );
}

