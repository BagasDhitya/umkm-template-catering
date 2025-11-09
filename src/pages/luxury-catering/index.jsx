import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

export default function LuxuryCatering() {
  return (
    <>
      {/* ✅ SEO Metadata */}
      <Helmet>
        <title>
          ÉCLAT Catering | Luxury Event Catering & Fine Dining Service
        </title>
        <meta
          name="description"
          content="ÉCLAT Catering menghadirkan pengalaman kuliner eksklusif untuk pernikahan, gala, dan acara korporat. Menyajikan hidangan fine dining dengan bahan premium dan pelayanan profesional."
        />
        <meta
          name="keywords"
          content="catering mewah, wedding catering, luxury event jakarta, fine dining catering, éclat catering, event premium"
        />
        <meta name="author" content="ÉCLAT Catering Team" />

        {/* ✅ Open Graph */}
        <meta
          property="og:title"
          content="ÉCLAT Catering | Culinary Excellence for Your Moment"
        />
        <meta
          property="og:description"
          content="Layanan katering mewah dengan menu curated, plating artistik, dan tim profesional untuk acara berkelas Anda."
        />
        <meta
          property="og:image"
          content="https://images.unsplash.com/photo-1508057198894-247b23fe5ade"
        />
        <meta
          property="og:url"
          content="https://eclatcatering.co/luxury-catering"
        />
        <meta property="og:type" content="website" />

        {/* ✅ Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="ÉCLAT Catering | Luxury Fine Dining Service"
        />
        <meta
          name="twitter:description"
          content="Premium event catering with curated menus and fine service."
        />
        <meta
          name="twitter:image"
          content="https://images.unsplash.com/photo-1508057198894-247b23fe5ade"
        />

        <link rel="canonical" href="https://eclatcatering.co/luxury-catering" />
        <link rel="icon" href="/favicon.png" />
      </Helmet>

      {/* ✅ Page Content */}
      <div className="bg-[#0b0b0b] text-[#eae6df] font-serif">
        {/* Navbar */}
        <header className="fixed w-full z-40 bg-black/40">
          <div className="max-w-6xl mx-auto flex items-center justify-between p-5">
            <h1 className="font-bold tracking-wider text-xl text-[#c9a94d]">
              ÉCLAT
            </h1>
            <nav>
              <ul className="flex gap-8 text-sm">
                <li>
                  <a href="#home" className="hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-white">
                    Packages
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Hero */}
        <section
          id="home"
          className="min-h-screen flex items-center pt-20 relative overflow-hidden"
        >
          <div className="max-w-5xl mx-auto px-6 text-center z-10">
            <motion.h2
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="text-5xl font-extrabold mb-4"
            >
              Culinary Excellence for Your Moment
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-lg mb-8 text-[#cfc6b8]"
            >
              Private tasting, curated menus, and full-service event catering
              for weddings and corporate galas.
            </motion.p>

            <motion.a
              href="#contact"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-block px-8 py-3 border border-[#c9a94d] rounded-md font-medium hover:bg-[#c9a94d] hover:text-black transition"
            >
              Book a Tasting
            </motion.a>
          </div>

          <div className="absolute inset-0 z-10 opacity-30">
            <img
              src="https://plus.unsplash.com/premium_photo-1669687070821-328b9ef599f5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW5kb25lc2lhJTIwZm9vZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900"
              className="w-full h-full object-cover"
              alt="Luxury catering background"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60"></div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl font-semibold mb-4"
            >
              Tentang Éclat
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-[#cdc5b4]"
            >
              Éclat hadir untuk menghadirkan pengalaman kuliner berkelas dunia,
              dengan bahan premium, penyajian artistik, dan tim profesional yang
              siap memenuhi setiap detail acara Anda.
            </motion.p>
          </div>
        </section>

        {/* Packages */}
        <section
          id="products"
          className="py-20 bg-gradient-to-b from-transparent to-black/95"
        >
          <div className="max-w-6xl mx-auto px-6">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl font-semibold text-center mb-10"
            >
              Signature Packages
            </motion.h3>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Silver",
                  desc: "Untuk acara intimate, 50-80 tamu.",
                  price: "Rp 8.500.000",
                },
                {
                  name: "Gold",
                  desc: "Paket lengkap untuk wedding hingga 200 tamu.",
                  price: "Rp 25.000.000",
                },
                {
                  name: "Platinum",
                  desc: "Menu gourmet, open bar, dan service premium.",
                  price: "Custom",
                },
              ].map((pkg, i) => (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.7 }}
                  className="bg-[#0f0f0f] border border-[#2b2b2b] rounded-xl p-6 hover:scale-[1.02] transition"
                >
                  <h4 className="text-xl font-bold mb-2 text-[#c9a94d]">
                    {pkg.name}
                  </h4>
                  <p className="text-sm text-[#bfb7a6] mb-4">{pkg.desc}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">{pkg.price}</span>
                    <a href="#contact" className="underline text-sm">
                      {pkg.name === "Platinum" ? "Book Tasting" : "Konsultasi"}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20">
          <div className="max-w-3xl mx-auto px-6">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-2xl font-semibold text-center mb-6"
            >
              Get in Touch
            </motion.h3>
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="bg-[#0f0f0f] p-6 rounded-xl border border-[#232323] shadow-sm"
            >
              <p className="mb-4 text-[#cfc6b4]">
                Booking & enquiries:{" "}
                <strong className="text-[#c9a94d]">
                  events@eclatcatering.co
                </strong>
              </p>
              <form className="space-y-4">
                <input
                  className="w-full p-3 bg-transparent border border-[#2a2a2a] rounded-md"
                  placeholder="Nama"
                />
                <input
                  className="w-full p-3 bg-transparent border border-[#2a2a2a] rounded-md"
                  placeholder="Email"
                />
                <textarea
                  className="w-full p-3 bg-transparent border border-[#2a2a2a] rounded-md"
                  rows={4}
                  placeholder="Detail acara (tanggal, jumlah tamu)"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-md"
                    style={{ background: "#c9a94d", color: "#000" }}
                  >
                    Request Proposal
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </section>

        <footer className="py-8 text-center text-sm text-[#777]">
          © 2025 Éclat Catering — Curated culinary experiences
        </footer>
      </div>
    </>
  );
}
