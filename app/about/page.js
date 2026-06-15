export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Us
          </h1>
          <p className="text-xl text-gray-600">
            Learn more about our company and mission
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-12">
          {/* Company Info */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Who We Are</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to our e-commerce platform! We are dedicated to providing
              high-quality products and exceptional customer service. Our mission
              is to make online shopping easy, affordable, and enjoyable for
              everyone.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With years of experience in the industry, we've built a trusted
              brand that customers love. We believe in transparency, quality, and
              putting our customers first.
            </p>
          </section>

          {/* Our Mission */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700">
                  Deliver premium quality products at competitive prices
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700">
                  Provide outstanding customer support and service
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700">
                  Build lasting relationships with our customers
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span className="text-gray-700">
                  Innovate and improve our services continuously
                </span>
              </li>
            </ul>
          </section>

          {/* Why Choose Us */}
          <section className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Us?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl text-blue-600 font-bold mb-2">🚚</div>
                <h3 className="font-bold text-gray-900 mb-2">Fast Shipping</h3>
                <p className="text-gray-600">Quick and reliable delivery to your doorstep</p>
              </div>
              <div className="text-center">
                <div className="text-4xl text-blue-600 font-bold mb-2">💯</div>
                <h3 className="font-bold text-gray-900 mb-2">Quality Assured</h3>
                <p className="text-gray-600">All products undergo strict quality checks</p>
              </div>
              <div className="text-center">
                <div className="text-4xl text-blue-600 font-bold mb-2">🛡️</div>
                <h3 className="font-bold text-gray-900 mb-2">Secure Payment</h3>
                <p className="text-gray-600">Your transactions are safe and protected</p>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="bg-blue-600 rounded-lg text-white p-8">
            <h2 className="text-2xl font-bold mb-4">Get In Touch</h2>
            <p className="mb-4">
              Have questions? We'd love to hear from you! Contact us at:
            </p>
            <ul className="space-y-2">
              <li>📧 Email: support@ecommerce.com</li>
              <li>📞 Phone: +1 (800) 123-4567</li>
              <li>📍 Address: 123 Main Street, City, State 12345</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
