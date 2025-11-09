import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

export default function ModernMinimalist() {
  return (
    <>
      {/* ✅ SEO Metadata */}
      <Helmet>
        <title>FreshCater | Katering Sehat dan Modern di Jakarta</title>
        <meta
          name="description"
          content="FreshCater menyediakan layanan katering sehat, lezat, dan higienis untuk acara perusahaan, pernikahan, dan harian Anda. Menu lengkap dengan bahan segar dan pelayanan profesional."
        />
        <meta
          name="keywords"
          content="katering sehat, katering jakarta, katering pernikahan, katering harian, catering sehat jakarta, freshcater"
        />
        <meta name="author" content="FreshCater Team" />

        {/* ✅ Open Graph (untuk Facebook, WhatsApp, LinkedIn) */}
        <meta
          property="og:title"
          content="FreshCater | Katering Sehat dan Modern di Jakarta"
        />
        <meta
          property="og:description"
          content="Nikmati pengalaman katering sehat, lezat, dan higienis dari FreshCater — solusi profesional untuk acara Anda."
        />
        <meta
          property="og:image"
          content="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        />
        <meta property="og:url" content="https://freshcater.id/" />
        <meta property="og:type" content="website" />

        {/* ✅ Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="FreshCater | Katering Sehat dan Modern"
        />
        <meta
          name="twitter:description"
          content="Layanan katering sehat, lezat, dan higienis untuk berbagai acara."
        />
        <meta
          name="twitter:image"
          content="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        />

        {/* ✅ Favicon & canonical URL */}
        <link rel="canonical" href="https://freshcater.id/modern-minimalist" />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Helmet>

      {/* ✅ Page Content */}
      <div className="font-sans bg-white text-gray-800">
        {/* Navbar */}
        <nav className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-md shadow-sm z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold text-green-600">FreshCater</h1>
            <ul className="flex gap-6">
              <li>
                <a href="#home" className="hover:text-green-600">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-green-600">
                  About
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-green-600">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-green-600">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </nav>

        {/* Hero */}
        <section
          id="home"
          className="min-h-screen flex flex-col justify-center items-center bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')] bg-cover bg-center text-white"
        >
          <div className="bg-black/50 p-10 rounded-xl text-center">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl font-bold mb-4"
            >
              Katering Sehat, Lezat, dan Higienis
            </motion.h2>
            <p className="text-lg mb-6">
              Pilihan makanan terbaik untuk acara dan harian Anda.
            </p>
            <a
              href="#products"
              className="bg-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Lihat Menu
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-10">Tentang Kami</h3>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.img
              src="https://images.unsplash.com/photo-1653233797467-1a528819fd4f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2070"
              alt="Tentang FreshCater"
              className="rounded-xl shadow-lg"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            />
            <motion.p
              className="text-lg"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              FreshCater berdiri sejak 2015 dengan misi menyediakan makanan
              sehat dan berkualitas untuk setiap acara Anda. Kami mengutamakan
              bahan segar, rasa autentik, dan pelayanan profesional.
            </motion.p>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="bg-gray-50 py-20 px-6">
          <h3 className="text-3xl font-bold text-center mb-10">
            Menu Unggulan
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Nasi Kotak Premium",
                img: "https://media.istockphoto.com/id/2170919727/photo/rice-box-or-nasi-box-with-ayam-rendang.webp?a=1&b=1&s=612x612&w=0&k=20&c=jGYMKNUetMc3kORXY3uAy_QRiyzzpKZ2VVH7aXB03Co=",
                desc: "Pilihan lauk lengkap dengan cita rasa nusantara.",
              },
              {
                title: "Snack Box",
                img: "https://media.istockphoto.com/id/1164380753/photo/healthy-lunch-or-snack-to-go.webp?a=1&b=1&s=612x612&w=0&k=20&c=IM_1syDW-Njkz8kxKinljlvF8M62YlAGSlTLQ26WOWQ=",
                desc: "Cemilan manis dan gurih untuk berbagai acara.",
              },
              {
                title: "Buffet Paket Lengkap",
                img: "https://media.istockphoto.com/id/1961564489/photo/various-snacks-including-fruit-chips-and-porridge-from-indonesia.webp?a=1&b=1&s=612x612&w=0&k=20&c=tcoaV0h_5NGWu1_ThJNRM2D9FjSC_OiUJAUcJGh363Q=",
                desc: "Paket prasmanan dengan berbagai pilihan menu.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-lg mb-3"
                />
                <h4 className="font-semibold text-xl mb-2">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="py-20 px-6 max-w-5xl mx-auto text-center"
        >
          <h3 className="text-3xl font-bold mb-10">Hubungi Kami</h3>
          <p className="mb-4">📍 Jl. Sehat No.10, Jakarta</p>
          <p className="mb-4">📞 0812-3456-7890</p>
          <p className="mb-4">📧 info@freshcater.com</p>
          <a
            href="https://wa.me/6281234567890"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Chat via WhatsApp
          </a>
        </section>
      </div>
    </>
  );
}
