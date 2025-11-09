"use client";

import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

export default function PlayfulLocal() {
  return (
    <div className="bg-[#FFFEEB] text-[#1b1b1b] font-sans">
      {/* ✅ SEO Helmet */}
      <Helmet>
        <title>
          MakEnak - Masakan Rumahan Khas Lokal | Katering Murah & Lezat
        </title>
        <meta
          name="description"
          content="MakEnak menyajikan masakan rumahan khas Indonesia dengan rasa autentik dan harga bersahabat. Cocok untuk hajatan, acara RT/RW, hingga pesanan keluarga."
        />
        <meta
          name="keywords"
          content="katering lokal, masakan rumahan, nasi uduk depok, catering depok murah, katering acara kecil, snack box depok"
        />
        <meta name="author" content="MakEnak Katering" />
        <meta
          property="og:title"
          content="MakEnak - Masakan Rumahan Khas Lokal"
        />
        <meta
          property="og:description"
          content="MakEnak menghadirkan cita rasa lokal dan masakan rumahan dengan harga terjangkau. Dimasak dengan cinta oleh ibu-ibu lokal."
        />
        <meta
          property="og:image"
          content="https://images.unsplash.com/photo-1543332164-8f5bbf0b6e8a"
        />
        <meta property="og:url" content="https://makenak.id" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="MakEnak - Masakan Rumahan Khas Lokal"
        />
        <meta
          name="twitter:description"
          content="Katering lokal dengan cita rasa rumahan dan harga hemat. Cocok untuk hajatan kecil dan acara keluarga."
        />
        <meta
          name="twitter:image"
          content="https://images.unsplash.com/photo-1543332164-8f5bbf0b6e8a"
        />
        <link rel="canonical" href="https://makenak.id" />
        <html lang="id" />
      </Helmet>
      {/* Navbar */}
      <header className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-300 flex items-center justify-center font-bold">
              MK
            </div>
            <h1 className="font-bold">MakEnak</h1>
          </div>
          <nav>
            <ul className="flex gap-5 text-sm">
              <li>
                <a href="#home" className="hover:text-yellow-500">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-yellow-500">
                  About
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-yellow-500">
                  Menu
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-yellow-500">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center pt-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <h2 className="text-4xl font-extrabold mb-4">
              Masakan Rumahan dengan Sentuhan Lokal
            </h2>
            <p className="mb-6 text-lg">
              Menu rumahan, sambal pedas khas, dan paket hemat untuk kegiatan
              RT/RW atau hajatan kecil.
            </p>
            <div className="flex gap-3">
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05 }}
                className="bg-yellow-400 px-5 py-2 rounded-lg font-medium transition"
              >
                Lihat Menu
              </motion.a>
              <a
                href="#contact"
                className="px-4 py-2 border rounded-lg hover:bg-yellow-100 transition"
              >
                Konsultasi
              </a>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-3"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.1 },
              },
            }}
          >
            {[
              "https://media.istockphoto.com/id/2169507577/photo/nasi-campur-bali.webp?a=1&b=1&s=612x612&w=0&k=20&c=DcNMtTZQQbQ_0K1aNOzIGS9okWg1kODhySXm0gp_0Dc=",
              "https://media.istockphoto.com/id/2207767845/photo/gudeg-is-indonesian-traditional-food-from-yogyakarta-made-from-young-jackfruit-stewed-in.webp?a=1&b=1&s=612x612&w=0&k=20&c=wuR3KschDPg8KnIpzX0zd9vu-S38dDXLZirvKhtw1ic=",
              "https://media.istockphoto.com/id/2242417586/photo/traditional-indonesian-nasi-liwet-served-on-a-wooden-table.webp?a=1&b=1&s=612x612&w=0&k=20&c=2gaVtgYGtnPGQ25OKJ4DkTpgR-ZzuRyNhbc724DZ5yk=",
              "https://media.istockphoto.com/id/1157143639/photo/deep-fried-white-pomfret-dressing-spicy-sauce.webp?a=1&b=1&s=612x612&w=0&k=20&c=-ZIh7G1MpIb7idXG6_RXO-L7GCnvq5y4YXrMSL0FGR4=",
            ].map((src, i) => (
              <motion.img
                key={i}
                src={src}
                alt="Masakan MakEnak"
                className="w-full h-40 object-cover rounded-lg shadow"
                variants={{
                  hidden: { opacity: 0, scale: 0.98 },
                  visible: { opacity: 1, scale: 1 },
                }}
              />
            ))}
          </motion.div>
        </div>
      </section>
      {/* About */}{" "}
      <section id="about" className="py-16">
        {" "}
        <div className="max-w-4xl mx-auto px-6 text-center">
          {" "}
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl font-semibold mb-3"
          >
            {" "}
            Siapa Kami?{" "}
          </motion.h3>{" "}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-[#444]"
          >
            {" "}
            MakEnak hadir dari dapur ibu-ibu lokal yang ingin berbagi resep
            turun temurun. Kami fokus ke rasa dan kebersihan paket.{" "}
          </motion.p>{" "}
        </div>{" "}
      </section>{" "}
      {/* Products */}{" "}
      <section id="products" className="py-16 bg-white/60">
        {" "}
        <div className="max-w-6xl mx-auto px-6">
          {" "}
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl font-semibold text-center mb-8"
          >
            {" "}
            Pilihan Menu Hemat{" "}
          </motion.h3>{" "}
          <div className="grid md:grid-cols-3 gap-6">
            {" "}
            {[
              {
                name: "Nasi Uduk Paket A",
                desc: "Paket ekonomis untuk 30 pax",
                price: "Rp 780.000",
              },
              {
                name: "Paket Keluarga",
                desc: "Cocok buat acara keluarga kecil",
                price: "Rp 420.000",
              },
              {
                name: "Snack & Minuman",
                desc: "Box snack + es teh",
                price: "Rp 15.000/box",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#fff7d6] p-4 rounded-lg shadow-sm"
              >
                {" "}
                <h4 className="font-bold mb-2">{item.name}</h4>{" "}
                <p className="text-sm mb-3">{item.desc}</p>{" "}
                <div className="flex justify-between items-center">
                  {" "}
                  <span className="font-semibold">{item.price}</span>{" "}
                  <a href="#contact" className="text-yellow-600">
                    {" "}
                    Pesan{" "}
                  </a>{" "}
                </div>{" "}
              </motion.div>
            ))}{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      {/* Contact */}{" "}
      <section id="contact" className="py-16">
        {" "}
        <div className="max-w-4xl mx-auto px-6">
          {" "}
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl font-semibold text-center mb-6"
          >
            {" "}
            Pesan Sekarang{" "}
          </motion.h3>{" "}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-white rounded-lg p-6 shadow grid md:grid-cols-2 gap-6"
          >
            {" "}
            <div>
              {" "}
              <p className="mb-2">
                {" "}
                <strong>Lokasi:</strong> Depok, Jawa Barat{" "}
              </p>{" "}
              <p className="mb-2">
                {" "}
                <strong>WA:</strong> 0812-9999-8888{" "}
              </p>{" "}
              <p className="mb-2">
                {" "}
                <strong>Jam Operasional:</strong> 08.00 - 18.00{" "}
              </p>{" "}
            </div>{" "}
            <form className="space-y-3">
              {" "}
              <input
                className="w-full p-3 border rounded-md"
                placeholder="Nama"
              />{" "}
              <input
                className="w-full p-3 border rounded-md"
                placeholder="Telepon / WA"
              />{" "}
              <textarea
                className="w-full p-3 border rounded-md"
                rows={3}
                placeholder="Pesan (menu & tanggal)"
              ></textarea>{" "}
              <div className="flex justify-end">
                {" "}
                <button className="bg-yellow-400 px-4 py-2 rounded-md">
                  {" "}
                  Kirim Pesan{" "}
                </button>{" "}
              </div>{" "}
            </form>{" "}
          </motion.div>{" "}
        </div>{" "}
      </section>{" "}
      <footer className="py-6 text-center text-sm text-[#666]">
        {" "}
        © 2025 MakEnak Katering{" "}
      </footer>
    </div>
  );
}
