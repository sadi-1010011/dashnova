import { useState } from "react";

export default function CartModal() {
    const [quantity, setQuantity] = useState(1);
    const unitPrice = 299;
    const decrementQuantity = () => {
        setQuantity(prev => Math.max(1, prev - 1));
    }

    const incrementQuantity = () => {
        setQuantity(prev => prev + 1);
    }
    return (
        <div
            className="hidden animate-in absolute z-10 w-full left-1/2 transform -translate-x-1/2  max-w-md bg-black border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            data-purpose="cart-container"
            id="cart-modal"
        >
            {/* BEGIN: Cart Header */}
            <header
                className="px-6 py-5 border-b border-white/10 flex justify-between items-center"
                data-purpose="cart-header"
            >
                <h2 className="text-xl font-semibold text-white tracking-tight">Your Cart</h2>
                <button
                    aria-label="Close Cart"
                    className="text-gray-400 hover:text-white transition-colors"
                    id="close-cart"
                    onClick={() => document.getElementById("cart-modal")?.classList.add("hidden")}
                >
                    <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M6 18L18 6M6 6l12 12"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                        />
                    </svg>
                </button>
            </header>
            {/* END: Cart Header */}
            {/* BEGIN: Cart Content */}
            <main className="p-6 overflow-y-auto" data-purpose="cart-items-list">
                {/* Product Item */}
                <div className="flex gap-4 items-start" data-purpose="cart-item">
                    {/* Product Image Thumbnail */}
                    <div className="w-24 h-24 bg-dark-gray rounded-lg overflow-hidden shrink-0 border border-white/5">
                        <img
                            alt="DashNova Dashboard & Surface Polish"
                            className="w-full h-full object-cover"
                            src="black.png"
                        />
                    </div>
                    {/* Product Details */}
                    <div className="grow">
                        <h3 className="font-bold text-lg leading-tight text-white mb-1">
                            DashNova Dashboard &amp; Surface Polish
                        </h3>
                        <p className="text-xs text-gray-400 mb-4 line-clamp-2">
                            Premium multi-purpose polish designed to restore shine and protect
                            surfaces.
                        </p>
                        <div className="flex items-center justify-between">
                            {/* Quantity Selector */}
                            <div
                                className="flex items-center border border-white/20 rounded-md text-white bg-black"
                                data-purpose="quantity-selector"
                            >
                                <button
                                    aria-label="Decrease quantity"
                                    className="px-3 py-1 hover:bg-white/5 transition-colors"
                                    onClick={() => decrementQuantity()}
                                >
                                    -
                                </button>
                                <span
                                    className="px-3 py-1 text-sm font-medium w-10 text-center border-x border-white/10"
                                    id="quantity-display"
                                >
                                    {quantity}
                                </span>
                                <button
                                    aria-label="Increase quantity"
                                    className="px-3 py-1 hover:bg-white/5 transition-colors"
                                    onClick={() => incrementQuantity()}
                                >
                                    +
                                </button>
                            </div>
                            {/* Price */}
                            <div className="text-right">
                                <span className="hidden" id="unit-price">
                                    {unitPrice}
                                </span>
                                <span className="text-lg font-bold tracking-tight text-white">
                                    ₹<span id="total-item-price">{quantity * unitPrice}</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            {/* END: Cart Content */}
            {/* BEGIN: Cart Footer */}
            <footer
                className="p-6 bg-dark-gray border-t border-white/10 space-y-4"
                data-purpose="cart-footer"
            >
                {/* Pricing Summary */}
                <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-400">
                        <span>Subtotal</span>
                        <span className="text-white">
                            ₹<span id="subtotal-amount">{quantity * unitPrice}</span>
                        </span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-400">
                        <span>Shipping</span>
                        <span className="text-white italic">Calculated at checkout</span>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex justify-between items-end">
                        <span className="text-base text-white font-medium">Estimated Total</span>
                        <span className="text-2xl font-bold text-white tracking-tighter leading-none">
                            ₹<span id="grand-total">{quantity * unitPrice}</span>
                        </span>
                    </div>
                </div>
                {/* Action Buttons */}
                <div className="pt-2 space-y-3">
                    <button
                        className="w-full py-4 bg-brand-orange hover:bg-orange-600 bg-[#e07b42] text-black font-bold rounded-lg uppercase tracking-widest transition-all transform active:scale-[0.98]"
                        data-purpose="checkout-button"
                        onClick={() => {
                            const message = `I want to checkout ${quantity} item(s) for total ₹${quantity * unitPrice}`;
                            const url = `https://wa.me/${process.env.NEXT_PUBLIC_SHOP_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
                            window.open(url, "_blank");
                        }}
                    >
                        Checkout Now
                    </button>
                    <button
                        className="w-full py-2 text-sm text-gray-400 hover:text-white transition-colors underline underline-offset-4"
                        data-purpose="continue-shopping"
                        onClick={() => document.getElementById("cart-modal")?.classList.add("hidden")}
                    >
                        Continue Shopping
                    </button>
                </div>
                {/* Trust Indicators */}
                {/* <div className="flex justify-center gap-4 pt-2 opacity-50 grayscale hover:grayscale-0 transition-all">
                    <div className="h-4 w-auto">
                        <img
                            alt="Visa"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvVEa41FS0nz2x0Z1APonuyuV1ZoMi38l1aPSE0AoRXWhtEOiyAZC9NvCo5HTCiOuqV_lvW6Qou8b9sKJpDrk49axHsljTGOucExjJ57T4mv9jGrxqGFl8iT68qJiDfT1CTCepSBdFts8GLFwuGFUE8PMPCguxVJDUsYkbT3mKcSUHcvCIbK0xVgtJQir9ob2n0j3j0ZwFsBit41Z6jn-TkAvGz4lxufvDiAvNZ9Am3gNFgUZKQO3iQHib8PIu0Hp5UjPa8SD7chRi"
                        />
                    </div>
                    <div className="h-4 w-auto">
                        <img
                            alt="Mastercard"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9okhJpIfASHq2CJySEcw9ZTm6AnD-p9nHpLaMjhISk7SuLE3eeh8Ly-8jl2jt3BhQJhirLJaHoEM9hd3DKeWE8aNVwzPgez3puweXkatLfVbVpeVmeRUUuemY049Yfg2cZ4i2-zjcabSsMnGkido_U2zFT5zMWF0R8NhPg8_TAVWM8Ts4I6Mn24HYDMCL49QxSr3OXVZAjhsO1EISPaX0pwj30onazjd2Xj2-7WtjlQ2-Fj5yzfVqm58Rk-hrLv3dvXzVBPj79Txh"
                        />
                    </div>
                    <div className="h-4 w-auto">
                        <img
                            alt="PayPal"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYXI49a29KrmMOfEFVvlbacSYDC_y0zKyfPC93_K3F3TSljZlNqdXGSH_fQbMuY_hWKLEwwMRj9tRzygCoI9BCDvnYhgseHb10kf_sbDgdBDQ_bzAFZTDnQGtemBUjdDyjchHE7XJ2hBW51MYLanaecfv1U1pWZT4jO7OgT3LOxeQLPCXKFKLNO3Xa6qXgDrguHBhEUN85LPeulTpB-XvzHW8IzIDwpEUK9ltrXcj68r91Vgbvz5HQcwotlawXlgPhnr8u9FhKc3o4"
                        />
                    </div>
                </div> */}
            </footer>
            {/* END: Cart Footer */}
        </div>
    );
}