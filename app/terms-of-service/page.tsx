
export default function TermsOfService() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-gray-800 dark:text-gray-200">
            <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Terms of Service</h1>
            <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">Effective Date: 15th March 2026</p>

            <p className="mb-8 text-lg">
                Welcome to DashNova. These Terms of Service govern your use of our website, products, and services. By purchasing or using DashNova products, you agree to the following terms.
            </p>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">1. Company Information</h2>
                <p className="mb-2">DashNova is a brand that provides automobile care products including dashboard polishing solutions designed to improve vehicle interior appearance.</p>
                <p className="mb-2">For business inquiries:</p>
                <ul className="list-none mb-4 space-y-1">
                    <li><strong>Email:</strong> {process.env.NEXT_PUBLIC_SHOP_EMAIL_ID}</li>
                    <li><strong>Phone:</strong> {process.env.NEXT_PUBLIC_SHOP_WHATSAPP_NUMBER}</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">2. Product Use</h2>
                <p className="mb-2">DashNova products are intended only for vehicle interior surfaces, including dashboards and plastic trims.</p>
                <p className="mb-2">Users must follow proper usage instructions provided on the product packaging or website.</p>
                <p className="mb-2">DashNova is not responsible for damage caused by:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Improper application</li>
                    <li>Use on unintended surfaces</li>
                    <li>Mixing with other chemical products</li>
                    <li>Failure to test on a small area before full use</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">3. Safety Disclaimer</h2>
                <p className="mb-2">DashNova products contain chemical compounds designed for cleaning and polishing.</p>
                <p className="mb-2">Customers must:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Avoid contact with eyes</li>
                    <li>Keep away from children</li>
                    <li>Store in a cool and dry place</li>
                    <li>Use gloves if necessary</li>
                </ul>
                <p className="mb-4">DashNova is not liable for misuse or negligence by the user.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">4. Orders and Payments</h2>
                <p className="mb-2">When purchasing through our website or authorized sellers:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>All prices are listed in Indian Rupees (INR)</li>
                    <li>Orders are confirmed only after payment verification</li>
                    <li>DashNova reserves the right to cancel or refuse orders if fraud or pricing errors occur</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">5. Shipping Policy</h2>
                <p className="mb-2">Shipping times may vary depending on location and logistics partners.</p>
                <p className="mb-2">DashNova is not responsible for delays caused by:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Courier service issues</li>
                    <li>Weather conditions</li>
                    <li>Government restrictions</li>
                    <li>Incorrect shipping information provided by the customer</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">6. Returns and Refunds</h2>
                <p className="mb-2">Due to the nature of automobile care products, returns are accepted only if the product is damaged or defective upon delivery.</p>
                <p className="mb-2">Customers must report the issue within 48 hours of receiving the product.</p>
                <p className="mb-2">Proof such as photos or videos may be required.</p>
                <p className="mb-4">Refunds or replacements will be processed after verification.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">7. Intellectual Property</h2>
                <p className="mb-2">All content including:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>Brand name DashNova</li>
                    <li>Logos</li>
                    <li>Product images</li>
                    <li>Website design</li>
                    <li>Marketing materials</li>
                </ul>
                <p className="mb-4">are the intellectual property of DashNova and cannot be copied, reproduced, or used without permission.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">8. Limitation of Liability</h2>
                <p className="mb-2">DashNova shall not be liable for:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>indirect damages</li>
                    <li>incidental damages</li>
                    <li>vehicle damage caused by incorrect usage</li>
                    <li>loss resulting from misuse of the product</li>
                </ul>
                <p className="mb-4">Maximum liability is limited to the price of the product purchased.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">9. Third-Party Platforms</h2>
                <p className="mb-2">DashNova products may be sold through:</p>
                <ul className="list-disc pl-6 mb-4 space-y-1">
                    <li>distributors</li>
                    <li>e-commerce platforms</li>
                    <li>retailers</li>
                </ul>
                <p className="mb-4">DashNova is not responsible for policies or practices of third-party sellers.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">10. Changes to Terms</h2>
                <p className="mb-2">DashNova reserves the right to update or modify these Terms of Service at any time.</p>
                <p className="mb-4">Updated terms will be posted on our website.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">11. Governing Law</h2>
                <p className="mb-4">These Terms shall be governed by the laws of India. Any disputes will fall under the jurisdiction of the appropriate courts in India.</p>
            </section>

            <section className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">12. Contact Information</h2>
                <p className="mb-2">For any questions regarding these Terms:</p>
                <ul className="list-none mb-4 space-y-1">
                    <li><strong>Email:</strong> {process.env.NEXT_PUBLIC_SHOP_EMAIL_ID}</li>
                    <li><strong>Phone:</strong> {process.env.NEXT_PUBLIC_SHOP_WHATSAPP_NUMBER}</li>
                </ul>
            </section>
        </div>
    );
}
