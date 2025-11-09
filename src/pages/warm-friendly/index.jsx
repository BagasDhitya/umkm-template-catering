import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

export default function WarmFriendly() {
  return (
    <div className="bg-[#FFF9F2] text-[#2b2b2b] font-sans">
      <Helmet>
        <title>RumahRasa | Warm & Friendly Catering</title>
        <meta
          name="description"
          content="RumahRasa menyajikan katering rumahan yang hangat dan ramah untuk acara arisan, reuni, hingga kantor. Harga bersahabat dengan cita rasa istimewa."
        />
        <meta property="og:title" content="RumahRasa Catering" />
        <meta
          property="og:description"
          content="Masakan rumahan lezat, hangat, dan cocok untuk semua acara."
        />
        <meta
          property="og:image"
          content="https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642"
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Navbar */}
      <header className="fixed w-full z-40 bg-white/60 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-400 rounded-md flex items-center justify-center text-white font-bold">
              RR
            </div>
            <h1 className="font-semibold text-lg">RumahRasa</h1>
          </div>
          <nav>
            <ul className="flex gap-6 text-sm">
              <li>
                <a href="#home" className="hover:text-orange-500">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-orange-500">
                  About
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-orange-500">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-500">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center pt-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center px-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-extrabold leading-tight mb-4"
            >
              Masakan Rumahan untuk Setiap Acara
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg mb-6"
            >
              RumahRasa menyajikan katering dengan cita rasa rumahan, higienis,
              dan harga ramah kantong — cocok untuk arisan, reuni, dan acara
              kantor.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-4 items-center"
            >
              <a
                href="#products"
                className="bg-orange-500 text-white px-5 py-3 rounded-lg shadow hover:bg-orange-600 transition"
              >
                Lihat Menu
              </a>
              <a
                href="https://wa.me/6281234567890"
                className="text-sm underline"
              >
                Pesan via WhatsApp
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src="https://media.istockphoto.com/id/2212967913/photo/nasi-kuning-yellow-rice-is-a-typical-indonesian-food.webp?a=1&b=1&s=612x612&w=0&k=20&c=pyWoByjCEwXkFros-dQZkW4u1zFM0HhHW2qYO1gW8Yk="
              alt="katering"
              className="w-full h-80 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold mb-4"
          >
            Tentang RumahRasa
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-lg text-[#444] leading-relaxed"
          >
            Didirikan oleh tim yang cinta masakan rumahan. Kami gunakan bahan
            segar tiap hari dan paket disesuaikan kebutuhan — dari prasmanan
            kecil sampai catering besar.
          </motion.p>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 bg-white/60">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold text-center mb-10"
          >
            Menu Populer
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
                title: "Nasi Kotak Standard",
                desc: "Nasi putih + lauk 1 + sayur + sambal",
                price: "Rp 18.000",
                cta: "Pesan",
              },
              {
                img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
                title: "Snack Box",
                desc: "Cemilan manis & gurih, cocok untuk meeting",
                price: "Rp 12.000",
                cta: "Pesan",
              },
              {
                img: "https://images.unsplash.com/photo-1682139710760-6d7689af543b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnVmZmV0JTIwaW5kb25lc2lhfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900",
                title: "Buffet Paket Hemat",
                desc: "Pilihan lauk bervariasi untuk 50 pax+",
                price: "Mulai Rp 3.000.000",
                cta: "Konsultasi",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="bg-[#FFF7F2] p-4 rounded-xl shadow-sm hover:shadow-lg transition"
              >
                <img
                  src={item.img}
                  className="w-full h-44 object-cover rounded-lg mb-3"
                />
                <h4 className="font-semibold text-xl mb-1">{item.title}</h4>
                <p className="text-sm text-[#555] mb-3">{item.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold">{item.price}</span>
                  <a href="#contact" className="text-orange-500 font-medium">
                    {item.cta}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold text-center mb-6"
          >
            Hubungi Kami
          </motion.h3>
          <div className="bg-white rounded-xl p-6 shadow-md grid md:grid-cols-2 gap-6">
            <div>
              <p className="mb-3">
                <strong>Alamat:</strong> Jl. Selera No.5, Jakarta
              </p>
              <p className="mb-3">
                <strong>Telp/WA:</strong> 0812-3456-7890
              </p>
              <p className="mb-3">
                <strong>Email:</strong> info@rumahrasa.id
              </p>
              <a
                href="https://wa.me/6281234567890"
                className="inline-block mt-3 bg-orange-500 text-white px-4 py-2 rounded-md"
              >
                Chat WhatsApp
              </a>
            </div>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Nama"
                className="w-full p-3 border rounded-md"
                required
              />
              <input
                type="tel"
                placeholder="No. WhatsApp"
                className="w-full p-3 border rounded-md"
                required
              />
              <textarea
                placeholder="Pesan / Detail Order (tanggal, pax, menu)"
                className="w-full p-3 border rounded-md"
                rows={4}
              ></textarea>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-[#f97316] text-white px-5 py-2 rounded-md"
                >
                  Kirim
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-[#666]">
        © 2025 RumahRasa Catering — Semua hak cipta dilindungi
      </footer>
    </div>
  );
}
