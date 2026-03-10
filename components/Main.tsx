"use client";

import { testimonials } from "@/data/testimonials";
import { useState, useEffect } from "react";

export default function Main() {
    const sliderImages = ["helmet.png", "shoes.png", "tyre.png", "seat.png"];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isFading, setIsFading] = useState(false);

    const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);
    const minSwipeDistance = 50;

    const onTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
        setTouchEnd(null);
        if ('targetTouches' in e) {
            setTouchStart(e.targetTouches[0].clientX);
        } else {
            setTouchStart((e as React.MouseEvent).clientX);
        }
    };

    const onTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
        if ('targetTouches' in e) {
            setTouchEnd(e.targetTouches[0].clientX);
        } else if (touchStart !== null) {
            setTouchEnd((e as React.MouseEvent).clientX);
        }
    };

    const onTouchEndHandler = () => {
        if (!touchStart || !touchEnd) {
            setTouchStart(null);
            setTouchEnd(null);
            return;
        }
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
        } else if (isRightSwipe) {
            setCurrentTestimonialIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
        }
        setTouchStart(null);
        setTouchEnd(null);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setIsFading(true);
            setTimeout(() => {
                setCurrentImageIndex((prev) => (prev + 1) % sliderImages.length);
                setIsFading(false);
            }, 400); // Give it 400ms to fade out
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleEnquiry = () => {
        const phoneNumber = process.env.NEXT_PUBLIC_SHOP_WHATSAPP_NUMBER;
        const message = "Hi I'm interested in buying DashNova"
        window.location.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    }

    return (
        <main>
            <section className="relative overflow-hidden pt-12 pb-20 px-4">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative" data-purpose="hero-image">
                        {/* Main Product Display */}
                        <div className="relative z-10 flex justify-center">
                            <img
                                alt="DashNova Product Bottle"
                                className="w-full max-w-lg object-contain rounded-xl"
                                src="black.png"
                            />
                        </div>
                    </div>

                    <div data-purpose="hero-text">
                        <p className="accent-orange font-semibold text-sm mb-2 tracking-wide">
                            Restore shine. Protect surfaces. Give your vehicle a brand-new look.
                        </p>
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                            Ultimate Dashboard & Surface Polish
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 max-w-lg">
                            DashNova is a powerful multi-purpose polish designed to restore shine and protect vehicle surfaces. It works perfectly on dashboards, fibre parts, tyres, painted surfaces, and even leather shoes
                        </p>
                        <button onClick={handleEnquiry} className="bg-accent-orange active:bg-orange-500! text-white dark:text-black font-bold px-10 py-4 rounded-sm uppercase tracking-wider hover:bg-orange-600! transition-all shadow-lg">
                            Shop Now
                        </button>
                    </div>
                </div>
            </section>
            {/* END: Hero Section */}
            {/* BEGIN: Trust Indicators */}
            <section className="border-y border-gray-200 dark:border-gray-800 py-12 bg-gray-50 dark:bg-black/50 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold">
                            Trusted by over 50,000+ Clients <br /> worldwide since 2000
                        </h2>
                    </div>
                    <div className="text-center">
                        <div className="text-5xl font-extrabold accent-orange mb-2">4.8</div>
                        <div className="flex justify-center gap-1 mb-1">
                            <span className="text-orange-400 text-sm">★★★★★</span>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">3,350 Rating</p>
                    </div>
                    <div className="text-center">
                        <div className="text-5xl font-extrabold accent-orange mb-2">50k +</div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Worldwide product sale per year</p>
                    </div>
                </div>
            </section>
            {/* END: Trust Indicators */}
            {/* BEGIN: Video Previews */}
            <section className="py-12 px-4 transition-colors duration-300">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Placeholder for Video Previews */}
                    {/* <div className="aspect-9/16 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden relative">
                        <img
                            alt="Result Video"
                            className="w-full h-full object-cover opacity-50"
                            src="steps.png"
                        />
                    </div> */}
                    <div className="aspect-auto bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden relative">
                        <img
                            alt="Result Video"
                            className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                            src="step1.png"
                        />
                    </div>
                    <div className="aspect-auto bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden relative">
                        <img
                            alt="Result Video"
                            className="w-full h-full object-cover hover:opacity-90"
                            src="step2.png"
                        />
                    </div>
                    <div className="aspect-auto bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden relative">
                        <img
                            alt="Result Video"
                            className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                            src="step3.png"
                        />
                    </div>
                    <div className="aspect-auto bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md overflow-hidden relative">
                        <img
                            alt="Result Video"
                            className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                            src="step4.png"
                        />
                    </div>
                </div>
            </section>
            {/* END: Video Previews */}
            {/* BEGIN: Features Section */}
            <section className="py-20 px-4 bg-topo relative transition-colors duration-300">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold mb-4">
                            Multi-Surface Polishing Power
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            DashNova is a versatile polish designed to restore shine on multiple surfaces. It works effectively on car dashboards, plastic trims, fibre parts, and tyres that become dull due to dust and regular use.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 items-center">
                        {/* Left Features */}
                        <div className="space-y-12">
                            <div className="border border-gray-200 dark:border-gray-800 p-6 rounded-sm bg-gray-50/80 dark:bg-black/40 backdrop-blur-sm transition-colors duration-300">
                                <h3 className="text-lg font-bold mb-3 uppercase">
                                    Restores Natural Shine
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    Over time, dust, sunlight, and daily usage make surfaces look dull and faded. DashNova helps bring back the original shine and smooth finish of dashboards, tyres, and plastic components.
                                </p>
                            </div>
                            <div className="border border-gray-200 dark:border-gray-800 p-6 rounded-sm bg-gray-50/80 dark:bg-black/40 backdrop-blur-sm transition-colors duration-300">
                                <h3 className="text-lg font-bold mb-3 uppercase">
                                    Easy & Quick Application
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    DashNova is designed for quick and effortless use. The formula spreads easily across surfaces, making the polishing process simple even for beginners.
                                </p>
                            </div>
                        </div>
                        {/* Center Image */}
                        <div className="flex justify-center relative items-center h-80">
                            {/* The Orange Circle Graphic */}
                            {/* <div className="absolute inset-0 flex items-center justify-center -z-10">
                                <div className="w-80 h-80 border-16 border-orange-500 rounded-full opacity-50 orange-circle-glow" />
                            </div> */}
                            <img
                                alt="Product Spotlight"
                                className={`w-full h-auto object-contain rounded-xl drop-shadow-2xl transition-all duration-400 ease-in-out ${isFading ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
                                src={sliderImages[currentImageIndex]}
                            />
                        </div>
                        {/* Right Features */}
                        <div className="space-y-12">
                            <div className="border border-gray-200 dark:border-gray-800 p-6 rounded-sm bg-gray-50/80 dark:bg-black/40 backdrop-blur-sm transition-colors duration-300">
                                <h3 className="text-lg font-bold mb-3 uppercase">
                                    Long-Lasting Surface Protection
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    DashNova not only improves the shine of surfaces but also helps protect them from dust and everyday wear. It creates a light protective layer that helps maintain the polished appearance.
                                </p>
                            </div>
                            <div className="border border-gray-200 dark:border-gray-800 p-6 rounded-sm bg-gray-50/80 dark:bg-black/40 backdrop-blur-sm transition-colors duration-300">
                                <h3 className="text-lg font-bold mb-3 uppercase">
                                    Multi-Surface Polishing Power
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    DashNova is a versatile polish designed to restore shine on multiple surfaces. It works effectively on car dashboards, plastic trims, fibre parts, and tyres that become dull due to dust and regular use.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* END: Features Section */}
            {/* BEGIN: Buy Section */}
            <section className="py-20 px-4 bg-gray-100 dark:bg-black/40 transition-colors duration-300">
                <div className="max-w-5xl mx-auto border border-gray-200 dark:border-gray-800 bg-white dark:bg-transparent p-8 md:p-12 rounded-lg relative overflow-hidden transition-colors duration-300">
                    <div className="absolute top-4 left-4 bg-orange-600 text-white dark:text-white text-[10px] font-bold px-3 py-1 uppercase rounded-full">
                        50% OFF
                    </div>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="flex justify-center">
                            <img
                                alt="DashNova Bundle"
                                className="w-64 object-contain"
                                src="black.png"
                            />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                {/* <span className="accent-orange">✦</span> */}
                                {/* <span className="text-sm font-bold tracking-widest uppercase">
                                    DashNova
                                </span> */}
                            </div>
                            <h2 className="text-4xl font-extrabold mb-4">
                                {/* DashNova –  */}
                                Premium Surface Polish
                            </h2>
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-4xl font-extrabold">₹299</span>
                                <span className="text-xl text-gray-500 line-through">₹599</span>
                            </div>
                            <p className="accent-orange font-bold text-sm mb-4">
                                India's #1 Solution.
                            </p>
                            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                                DashNova is a versatile polishing solution designed to restore shine and enhance the appearance of multiple surfaces. From vehicle dashboards and tyres to fibre parts and leather shoes, DashNova delivers a smooth, glossy finish while protecting surfaces from dust and dullness.
                            </p>
                            <div className="flex flex-wrap gap-4 text-[10px] font-bold mb-8">
                                <span className="flex items-center gap-1 uppercase">
                                    <span className="accent-orange">✔</span> Dashboards
                                </span>
                                <span className="flex items-center gap-1 uppercase">
                                    <span className="accent-orange">✔</span> Tyres
                                </span>
                                <span className="flex items-center gap-1 uppercase">
                                    <span className="accent-orange">✔</span> Fiber
                                </span>
                                <span className="flex items-center gap-1 uppercase">
                                    <span className="accent-orange">✔</span> Shoes
                                </span>
                                <span className="flex items-center gap-1 uppercase">
                                    <span className="accent-orange">✔</span> Painted Surfaces
                                </span>
                                <span className="flex items-center gap-1 uppercase">
                                    <span className="accent-orange">✔</span> Helmet
                                </span>
                                <span className="flex items-center gap-1 uppercase">
                                    <span className="accent-orange">✔</span> Leather Shoes
                                </span>
                            </div>
                            <button className="w-full bg-accent-orange text-black font-bold py-4 rounded-sm uppercase tracking-wider hover:bg-orange-600! transition-all">
                                Shop Now
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            {/* END: Buy Section */}
            {/* BEGIN: Trust Badges */}
            <section className="py-8 border-y border-gray-200 dark:border-gray-800 px-4 bg-gray-50 dark:bg-transparent transition-colors duration-300">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="flex items-center gap-3 justify-center border-r border-gray-200 dark:border-gray-800 last:border-0">
                        <div className="text-2xl">💰</div>
                        <div className="text-[10px] font-bold uppercase leading-tight">
                            Instant  <br /> Gloss Finish
                        </div>
                    </div>
                    <div className="flex items-center gap-3 justify-center border-r-0 md:border-r border-gray-200 dark:border-gray-800 last:border-0">
                        <div className="text-2xl">🚚</div>
                        <div className="text-[10px] font-bold uppercase leading-tight">
                            Fast &amp; Free
                            <br />
                            Shipping
                        </div>
                    </div>
                    <div className="flex items-center gap-3 justify-center border-r border-gray-200 dark:border-gray-800 last:border-0">
                        <div className="text-2xl">📦</div>
                        <div className="text-[10px] font-bold uppercase leading-tight">
                            Dust & UV <br /> Protection
                        </div>
                    </div>
                    <div className="flex items-center gap-3 justify-center">
                        <div className="text-2xl">🤝</div>
                        <div className="text-[10px] font-bold uppercase leading-tight">
                            24x7 Free
                            <br />
                            Support
                        </div>
                    </div>
                </div>
            </section>
            {/* END: Trust Badges */}
            {/* BEGIN: Testimonials */}
            <section className="py-24 px-4 relative transition-colors duration-300">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="relative flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900/40 p-12 rounded-2xl border border-gray-200 dark:border-gray-800 h-full min-h-[300px] transition-colors duration-300">
                            <h3
                                key={`rating-text-${currentTestimonialIndex}`}
                                className="text-6xl font-extrabold mb-6 accent-orange animate-in fade-in zoom-in duration-500"
                            >
                                {Number.isInteger(testimonials[currentTestimonialIndex].rating)
                                    ? `${testimonials[currentTestimonialIndex].rating}.0`
                                    : testimonials[currentTestimonialIndex].rating}
                            </h3>
                            <div
                                className="flex gap-2"
                            >
                                {[...Array(5)].map((_, i) => (
                                    <span
                                        key={`star-${currentTestimonialIndex}-${i}`}
                                        className={`text-4xl animate-in fade-in duration-500 delay-${i * 100} ${i < (testimonials[currentTestimonialIndex].rating ?? 5) ? "text-orange-400" : "text-gray-300 dark:text-gray-700"}`}
                                        style={{ animationDelay: `${i * 100}ms` }}
                                    >
                                        ★
                                    </span>
                                ))}
                            </div>
                            <p className="mt-6 text-gray-600 dark:text-gray-400 font-medium">Customer Rating</p>
                        </div>
                        <div className="max-w-[100vw]">
                            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
                                What Our <span className="accent-orange">Client Say's</span>
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mb-12">
                                DashNova is the ultimate solution to remove rust, borewell stains,
                                and hard water marks from tiles, sinks, and bathrooms.
                            </p>
                            <div
                                className="relative overflow-hidden cursor-grab active:cursor-grabbing w-full pb-4"
                                onTouchStart={onTouchStart}
                                onTouchMove={onTouchMove}
                                onTouchEnd={onTouchEndHandler}
                                onMouseDown={onTouchStart}
                                onMouseMove={onTouchMove}
                                onMouseUp={onTouchEndHandler}
                                onMouseLeave={() => {
                                    if (touchStart !== null) onTouchEndHandler();
                                }}
                            >
                                <div
                                    className="flex transition-transform duration-500 ease-in-out"
                                    style={{ transform: `translateX(-${currentTestimonialIndex * 100}%)` }}
                                >
                                    {testimonials.map((t, idx) => (
                                        <div key={idx} className="w-full shrink-0 px-2 box-border">
                                            <div className="bg-gray-50/80 dark:bg-gray-900/50 p-6 border border-gray-200 dark:border-gray-800 rounded-lg backdrop-blur-sm h-full flex flex-col justify-center transition-colors duration-300">
                                                <div className="flex items-center gap-4 mb-4">
                                                    <img
                                                        alt={t.name}
                                                        className="w-12 h-12 rounded-full border border-orange-500"
                                                        src={t.image}
                                                    />
                                                    <div>
                                                        <h4 className="font-bold text-gray-900 dark:text-white">{t.name}</h4>
                                                        <p className="text-xs text-orange-500 dark:text-orange-400">{t.handle}</p>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                                                    {t.text}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-4 flex gap-2 justify-start items-center px-2">
                                {testimonials.map((_, idx) => (
                                    <span
                                        key={idx}
                                        onClick={() => setCurrentTestimonialIndex(idx)}
                                        className={`h-1 rounded-sm cursor-pointer transition-all duration-300 ${currentTestimonialIndex === idx ? 'w-8 bg-accent-orange' : 'w-2 bg-gray-300 dark:bg-gray-700'
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* END: Testimonials */}
        </main>
    )
}