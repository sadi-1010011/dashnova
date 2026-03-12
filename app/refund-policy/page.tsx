export default function RefundPolicy() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-gray-800 dark:text-gray-200">
            <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Refund & Exchange Policy</h1>
            <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">Effective Date: 15th March 2026</p>

            <p className="mb-8 text-lg">
                At DashNova, we stand behind the quality of our automobile care products. This policy outlines the conditions under which refunds and exchanges are processed to ensure a fair experience for our customers.
            </p>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">1. Eligibility for Returns</h2>
                <p className="mb-2">Due to the nature of chemical-based automobile care products, we only accept returns if:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>The product was received in a damaged or leaked condition.</li>
                    <li>The product is defective or does not match the order description.</li>
                    <li>The wrong item was delivered to you.</li>
                </ul>
                <p className="mb-2 italic text-sm">Note: We cannot accept returns for products that have been used, opened, or if the safety seal is broken, unless the product is proven defective.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">2. Reporting an Issue</h2>
                <p className="mb-2">To be eligible for a refund or exchange, you must report the issue within <strong>48 hours</strong> of delivery.</p>
                <p className="mb-2">Please provide the following details to our support team:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Order ID and Date of Purchase.</li>
                    <li>Clear photos or a short video showing the damage or defect.</li>
                    <li>A description of the problem.</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">3. Exchange Process</h2>
                <p className="mb-2">If your request is approved for an exchange:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>We will arrange a reverse pickup (where available) or provide instructions for return shipping.</li>
                    <li>A replacement product will be dispatched within 2–3 business days of receiving and inspecting the original item.</li>
                    <li>No additional shipping charges will apply for exchanges involving damaged or incorrect items.</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">4. Refund Process</h2>
                <p className="mb-2">In cases where a replacement is not available or a refund is requested for a valid reason:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Refunds are processed back to the original payment method.</li>
                    <li>For Cash on Delivery (COD) orders, refunds will be issued via bank transfer or store credit.</li>
                    <li>The refund will typically reflect in your account within 5–7 business days after approval.</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">5. Cancellation Policy</h2>
                <p className="mb-2">Orders can only be cancelled before they are dispatched for shipping.</p>
                <p className="mb-2">Once an order is handed over to our courier partner, it cannot be cancelled. If you refuse delivery, shipping charges may be deducted from your refund.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">6. Non-Returnable Items</h2>
                <p className="mb-2">The following items are not eligible for return or exchange:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Items purchased during clearance or "Final Sale" events.</li>
                    <li>Items with minor packaging dents that do not affect product performance.</li>
                    <li>Damage caused by customer misuse or improper storage.</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">7. Contact for Support</h2>
                <p className="mb-2">To initiate a return or exchange, please contact us immediately at:</p>
                <ul className="list-none mb-4 space-y-1">
                    <li><strong>Email:</strong> {process.env.NEXT_PUBLIC_SHOP_EMAIL_ID}</li>
                    <li><strong>Phone:</strong> {process.env.NEXT_PUBLIC_SHOP_WHATSAPP_NUMBER}</li>
                </ul>
            </section>
        </div>
    );
}
