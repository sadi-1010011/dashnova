export default function Footer() {
    return (
        <footer className=" bg-white/90 dark:bg-black/90 border-t border-gray-200 dark:border-gray-800 pt-20 pb-8 px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest mb-6">
                        Shipping &amp; Returns
                    </h3>
                    <ul className="text-gray-500 text-sm space-y-3">
                        <li>
                            <a className="hover:opacity-80 transition-colors" href="/refund-policy">
                                Refund / Exchange Policy
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest mb-6">
                        Terms
                    </h3>
                    <ul className="text-gray-500 text-sm space-y-3">
                        <li>
                            <a className="hover:opacity-80 transition-colors" href="/terms-of-service">
                                Terms Of Service
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest mb-6">
                        Support
                    </h3>
                    <ul className="text-gray-500 text-sm space-y-3">
                        <li>
                            <a className="hover:opacity-80 transition-colors" href="/privacy-policy">
                                Privacy Policy
                            </a>
                        </li>
                        <li>
                            <a className="hover:opacity-80 transition-colors" href="/shipping-policy">
                                Shipping Policy
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest mb-6">
                        Contact
                    </h3>
                    <ul className="text-gray-500 text-sm space-y-3">
                        <li>{process.env.NEXT_PUBLIC_SHOP_EMAIL_ID}</li>
                        <li>{process.env.NEXT_PUBLIC_SHOP_WHATSAPP_NUMBER}</li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-[10px] text-gray-600">
                    © 2026, DashNova ·{' '}
                    <a href="/privacy-policy" className="hover:opacity-80 transition-colors">
                        Privacy policy
                    </a>{' '}
                    ·{' '}
                    <a href="/refund-policy" className="hover:opacity-80 transition-colors">
                        Refund policy
                    </a>{' '}
                    ·{' '}
                    <a href="/terms-of-service" className="hover:opacity-80 transition-colors">
                        Terms of service
                    </a>{' '}
                    ·{' '}
                    <a href="/shipping-policy" className="hover:opacity-80 transition-colors">
                        Shipping policy
                    </a>
                </p>
            </div>
        </footer>
    )
}