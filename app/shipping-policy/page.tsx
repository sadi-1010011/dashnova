export default function ShippingPolicy() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-gray-800 dark:text-gray-200">
            <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Shipping Policy</h1>
            <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">Effective Date: 15th March 2026</p>

            <p className="mb-8 text-lg">
                Thank you for shopping with DashNova. This Shipping Policy explains how we process and deliver orders to ensure your automobile care products reach you safely and efficiently.
            </p>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">1. Order Processing</h2>
                <p className="mb-2">All orders are processed after successful payment confirmation.</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Orders are usually processed within 1–2 business days.</li>
                    <li>Orders placed on weekends or public holidays may be processed on the next working day.</li>
                    <li>Customers will receive an order confirmation message or email after the order is placed.</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">2. Shipping Time</h2>
                <p className="mb-2">Delivery time depends on the customer’s location and courier service availability. Estimated delivery times are as follows:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li><strong>Metro cities:</strong> 3–5 business days</li>
                    <li><strong>Other cities and towns:</strong> 4–7 business days</li>
                    <li><strong>Remote areas:</strong> 5–10 business days</li>
                </ul>
                <p className="mt-2 italic text-sm">Note: These are estimated times and may vary depending on courier logistics.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">3. Shipping Charges</h2>
                <p className="mb-2">Shipping charges (if applicable) will be clearly displayed during checkout before payment.</p>
                <p className="mb-2">DashNova may occasionally offer free shipping promotions on selected orders or during special campaigns.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">4. Order Tracking</h2>
                <p className="mb-2">Once the order is shipped, customers may receive a tracking number or a shipping confirmation message.</p>
                <p className="mb-2">This allows customers to track the delivery status of their order in real-time through our courier partner's portal.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">5. Delays</h2>
                <p className="mb-2">Delivery delays may occur due to factors outside of our control, including:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Weather conditions</li>
                    <li>Courier service issues</li>
                    <li>Incorrect address provided by the customer</li>
                    <li>Government regulations or restrictions</li>
                </ul>
                <p className="mt-4">DashNova is not responsible for delays caused by third-party courier services.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">6. Incorrect Address</h2>
                <p className="mb-2">Customers must provide accurate shipping information. If an incorrect address is provided:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Delivery may fail or be delayed</li>
                    <li>Additional shipping charges may apply for reshipment of the order</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">7. Damaged Packages</h2>
                <p className="mb-2">If the package appears damaged at the time of delivery, customers should:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Take photos of the package immediately</li>
                    <li>Contact DashNova customer support within 48 hours</li>
                </ul>
                <p className="mt-4 text-sm italic">This helps us process a replacement or refund according to our policy.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">8. Contact Information</h2>
                <p className="mb-2">For shipping-related questions or support, please reach out to us:</p>
                <ul className="list-none mb-4 space-y-1">
                    <li><strong>Email:</strong> {process.env.NEXT_PUBLIC_SHOP_EMAIL_ID}</li>
                    <li><strong>Phone:</strong> {process.env.NEXT_PUBLIC_SHOP_WHATSAPP_NUMBER}</li>
                </ul>
            </section>
        </div>
    );
}
