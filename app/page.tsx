export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-gradient-to-b from-gray-950 to-gray-900">
        <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4">
          DongJin Studio
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold leading-tight tracking-tight text-white mb-6">
          We Build Digital Products
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mb-10">
          From concept to launch — we design and engineer high-quality web apps,
          mobile experiences, APIs, and AI-powered solutions for startups and
          enterprises.
        </p>
        <a
          href="#contact"
          className="inline-block px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full transition-colors"
        >
          Start a Project
        </a>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-4">
            What We Do
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-xl mx-auto">
            End-to-end product development across every layer of the stack.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🌐",
                title: "Web Development",
                desc: "Fast, accessible, and scalable web applications built with modern frameworks.",
              },
              {
                icon: "📱",
                title: "App Development",
                desc: "Native and cross-platform mobile apps for iOS and Android.",
              },
              {
                icon: "⚙️",
                title: "API Development",
                desc: "Robust REST and GraphQL APIs designed for reliability and developer experience.",
              },
              {
                icon: "🤖",
                title: "AI Development",
                desc: "Intelligent features and AI-powered products using the latest language models.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="bg-gray-800 rounded-2xl p-8 flex flex-col gap-4 hover:bg-gray-700 transition-colors"
              >
                <span className="text-4xl">{service.icon}</span>
                <h3 className="text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 bg-gray-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            About DongJin Studio
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            We are a boutique tech agency specializing in turning ambitious ideas
            into polished digital products. Our team of engineers and designers
            brings deep expertise across the full stack — from pixel-perfect UIs
            to resilient backend systems and cutting-edge AI integrations.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed">
            We work as a true partner: embedded in your process, committed to
            your goals, and obsessed with shipping quality software on time.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-gray-900">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Have a project in mind? We&apos;d love to hear about it.
          </p>
          <a
            href="mailto:hello@dongjinstudio.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full transition-colors text-lg"
          >
            ✉️ hello@dongjinstudio.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-gray-950 border-t border-gray-800 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} DongJin Studio. All rights reserved.
      </footer>
    </div>
  );
}
