"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FaWhatsapp } from "react-icons/fa"

export default function Home() {

  const [scrolled, setScrolled] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)

    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])
useEffect(() => {
  setTimeout(() => {
    const elements = document.querySelectorAll(".reveal")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active")
          }
        })
      },
      { threshold: 0.15 }
    )

    elements.forEach((el) => observer.observe(el))
  }, 100)
}, [])
  return (
    <main className="text-white overflow-hidden bg-[#161616] page-fade">

      {/* HEADER */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/70 backdrop-blur border-b border-white/10"
            : "bg-black/40 backdrop-blur"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          <div>
            <h1 className="font-bold text-lg tracking-widest text-white">
              H&S
            </h1>
            <p className="text-xs text-white/70 tracking-[0.2em]">
              HAIR STUDIO
            </p>
          </div>

          <nav className="hidden md:flex gap-8 text-xs uppercase tracking-widest text-white/80">
            <a href="#hizmetler" className="hover:text-white">Hizmetler</a>
            <a href="#galeri" className="hover:text-white">Galeri</a>
            <a href="#yorumlar" className="hover:text-white">Yorumlar</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/905070159840"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-white hover:text-black transition"
            >
              <FaWhatsapp />
            </a>

            <a
              href="tel:905070159840"
              className="bg-white text-black px-5 py-2 text-xs rounded-full shadow-lg hover:scale-105 transition"
            >
              Randevu Al
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center px-6 will-change-transform">

        {/* BACKGROUND */}
       <div className="absolute inset-0 z-0">
  <img
    src="/salon1.jpg"
    className="w-full h-full object-cover opacity-70"
  />
  <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70" />
</div>

        {/* LIGHT */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-pink-400/20 blur-[140px] rounded-full" />
          <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-yellow-300/20 blur-[140px] rounded-full" />
        </div>

        {/* 🔥 FIXLENMİŞ HERO BLOĞU */}
       <div className="relative z-30 max-w-2xl hero-fade">
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_0_25px_rgba(255,215,0,0.4)]">
            H&S Hair Studio
          </h1>

          <p className="mt-6 text-white/90">
            İzmir Güzelbahçe’de profesyonel saç tasarımı. <br />
            Saçına sadece şekil değil, karakter veriyoruz.
          </p>

          <div className="mt-10 flex gap-4 justify-center">
            <a
              href="tel:905070159840"
              className="bg-white text-black px-8 py-4 rounded-lg shadow-lg hover:scale-105 transition"
            >
              Hemen Ara
            </a>

            <a
              href="https://wa.me/905070159840"
              target="_blank"
              className="border border-white px-8 py-4 rounded-lg hover:bg-white hover:text-black transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
{/* AŞAĞI OK */}
<div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
  <a href="#hizmetler" className="flex flex-col items-center text-white/70 hover:text-white transition">

    <span className="text-xs mb-2 tracking-widest">
      Aşağı Kaydır
    </span>

    <svg
      className="w-6 h-6 animate-bounce"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>

  </a>
</div>
      </section>

      {/* STATS */}
      <section className="py-20 px-6 reveal bg-gradient-to-b from-[#1e1e1e] to-[#2c2327]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["7000+", "Müşteri"],
            ["15+", "Yıl"],
            ["100%", "Memnuniyet"],
            ["20+", "Hizmet"],
          ].map((item, i) => (
            <div key={i} className="bg-white/10 p-6 rounded-xl border border-white/10 backdrop-blur">
              <h3 className="text-2xl font-bold text-pink-200">{item[0]}</h3>
              <p className="text-sm text-white/70">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
     <section id="hizmetler" className="py-24 px-6 reveal bg-gradient-to-b from-[#2c2327] to-[#1e1e1e]">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-bold text-center mb-12 text-pink-100">
            Hizmetlerimiz
          </h2>
<div className="grid md:grid-cols-3 gap-6">
  {[
    { 
      title: "Saç Kesimi", 
      desc: "Yüz tipinize ve tarzınıza özel, modern ve kolay şekil alan kesimler." 
    },
    { 
      title: "Boya & Ombre", 
      desc: "Saça zarar vermeden uygulanan, doğal geçişli ve kalıcı renk işlemleri." 
    },
    { 
      title: "Gelin Saçı", 
      desc: "Özel gününüzde tüm gün formunu koruyan, size özel tasarlanmış saç modelleri." 
    },
    { 
      title: "Keratin", 
      desc: "Yıpranmış saçları onaran, pürüzsüz ve parlak görünüm kazandıran bakım uygulaması." 
    },
    { 
      title: "Styling", 
      desc: "Günlük veya özel davetler için kalıcı ve dikkat çekici profesyonel şekillendirme." 
    },
    { 
      title: "Onarım", 
      desc: "Yoğun işlem görmüş saçlar için derinlemesine bakım ve güçlendirme çözümleri." 
    }
  ].map((item, i) => (
    <motion.div
      key={i}
      whileHover={{ scale: 1.05 }}
      className="bg-white/10 p-6 rounded-xl border border-white/10 hover:shadow-[0_0_30px_rgba(255,200,200,0.3)] transition"
    >
      <h3 className="font-semibold mb-2">{item.title}</h3>
      <p className="text-sm text-white/70">{item.desc}</p>
    </motion.div>
  ))}
</div>
        </div>
      </section>

      {/* İŞLETME SAHİBİ */}
      <section className="py-24 px-6 reveal bg-gradient-to-b from-[#1e1e1e] to-[#2c2327]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div className="relative">
            <img src="/person1.jpg" className="rounded-2xl shadow-xl object-cover w-full h-[450px]" />
            <div className="absolute -bottom-10 -left-10 w-[200px] h-[200px] bg-pink-400/20 blur-[100px] rounded-full" />
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4 text-pink-100">
              Sercan Kayacıklı
            </h2>

            <p className="text-white/75 leading-relaxed">
              İzmir Güzelbahçe’de hizmet veren H&S Hair Studio’nun kurucusu olan 
              Sercan Kayacıklı, modern saç tasarımını kişiye özel dokunuşlarla birleştirir.
              Her müşteri için özel stil oluşturur ve fark yaratır.
            </p>
          </div>

        </div>
      </section>
{/* HAKKIMIZDA / NEDEN BİZ */}
<section className="py-24 px-6 reveal bg-gradient-to-b from-[#2c2327] to-[#1e1e1e]">
  <div className="max-w-6xl mx-auto">

    {/* BAŞLIK */}
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold text-pink-100 mb-4">
        Neden H&S Hair Studio?
      </h2>
      <p className="text-white/70 max-w-xl mx-auto">
        Sadece saç kesimi değil, sana özel bir stil deneyimi sunuyoruz.
      </p>
    </div>

    {/* 3 KART */}
    <div className="grid md:grid-cols-3 gap-6">

      {/* 1 */}
      <div className="bg-white/10 p-6 rounded-xl border border-white/10 text-center hover:shadow-[0_0_30px_rgba(255,200,200,0.2)] transition">
        <h3 className="font-semibold mb-3 text-pink-200">
          Kişiye Özel Tasarım
        </h3>
        <p className="text-white/70 text-sm">
          Yüz hatlarına ve tarzına göre özel kesim ve tasarım uygulanır.
        </p>
      </div>

      {/* 2 */}
      <div className="bg-white/10 p-6 rounded-xl border border-white/10 text-center hover:shadow-[0_0_30px_rgba(255,200,200,0.2)] transition">
        <h3 className="font-semibold mb-3 text-pink-200">
          Profesyonel Deneyim
        </h3>
        <p className="text-white/70 text-sm">
          Yılların deneyimiyle modern teknikler bir araya gelir.
        </p>
      </div>

      {/* 3 */}
      <div className="bg-white/10 p-6 rounded-xl border border-white/10 text-center hover:shadow-[0_0_30px_rgba(255,200,200,0.2)] transition">
        <h3 className="font-semibold mb-3 text-pink-200">
          %100 Memnuniyet
        </h3>
        <p className="text-white/70 text-sm">
          Her müşterinin mutlu ayrılması bizim için en önemli kriterdir.
        </p>
      </div>

    </div>

  </div>
</section>
{/* GALERİ */}
<section id="galeri" className="py-24 px-6 reveal bg-gradient-to-b from-[#1e1e1e] to-[#121212]">
  <div className="max-w-6xl mx-auto">

    {/* BAŞLIK */}
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold text-pink-100 mb-4">
        Çalışmalarımız
      </h2>
      <p className="text-white/70">
        Gerçek müşterilerimizden örnek saç tasarımları
      </p>
    </div>

    {/* GRID */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

      {[1,2,3,4,5,6,7,8].map((i) => (
        <div key={i} className="relative overflow-hidden rounded-xl group">
          
          <img
            src={`/gorsel${i}.jpg`}
            className="w-full h-40 object-cover transition duration-500 group-hover:scale-110"
          />

          {/* overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition"></div>

        </div>
      ))}

    </div>

  </div>
</section>
      {/* YORUMLAR */}
     <section id="yorumlar" className="py-24 px-6 reveal bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Müşteri Yorumları
            </h2>

            <div className="flex justify-center items-center gap-2 text-yellow-400 text-lg">
              ★★★★★
              <span className="text-white text-sm ml-2">4.9 / 5 Google</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
             { 
  name: "Ayşe K.", 
  yorum: "Saç rengim tam istediğim gibi oldu. Önceden çok yıpranmıştı ama işlemden sonra daha sağlıklı duruyor, gerçekten içime sindi." 
},
{ 
  name: "Elif D.", 
  yorum: "Uzun zamandır böyle düzgün bir kesim yaptırmamıştım. Hem hızlıydı hem de tam tarif ettiğim gibi oldu." 
},
{ 
  name: "Zeynep T.", 
  yorum: "Düğünüm için saç ve makyaj yaptırdım, gün boyu hiç bozulmadı. Fotoğraflarda da çok güzel çıktı." 
},
{ 
  name: "Merve A.", 
  yorum: "İlk kez geldim ama çalışanlar çok ilgiliydi. Ne istediğimi anlayıp ona göre yönlendirdiler." 
},
{ 
  name: "Cansu Y.", 
  yorum: "Fiyat performans olarak bence gayet iyi. Hem kaliteli iş çıkıyor hem de gereksiz işlem önermiyorlar." 
},
{ 
  name: "Selin G.", 
  yorum: "Saçım ince telli olduğu için hep zorlanıyordum ama burada gerçekten güzel bir şekil verdiler." 
}
            ].map((item, i) => (
              <div key={i} className="bg-white/10 p-6 rounded-xl border border-white/10">
                <div className="flex justify-between mb-3">
                  <h4>{item.name}</h4>
                  <span className="text-yellow-400">★★★★★</span>
                </div>
                <p className="text-white/70 text-sm">{item.yorum}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center reveal bg-gradient-to-b from-[#1a1a1a] to-[#2a241a]">
        <h2 className="text-3xl font-bold mb-4 text-yellow-200">
          Yeni tarzına hazır mısın?
        </h2>

        <a href="tel:905070159840" className="bg-yellow-300 text-black px-10 py-4 rounded-lg hover:scale-105 transition">
          Randevu Al
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0a0a0a] border-t border-white/10 py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">

          <div>
            <h3 className="text-2xl font-bold mb-4">H&S</h3>
            <p className="text-white/60 text-sm">
              İzmir Güzelbahçe’de profesyonel saç tasarımı.
            </p>
          </div>

          <div>
            <h4 className="text-sm mb-4 text-white/50">Menü</h4>
            <div className="flex flex-col gap-2 text-white/70">
              <a href="#hizmetler">Hizmetler</a>
              <a href="#galeri">Galeri</a>
              <a href="#yorumlar">Yorumlar</a>
            </div>
          </div>

          <div>
            <h4 className="text-sm mb-4 text-white/50">İletişim</h4>
            <div className="flex flex-col gap-2 text-white/70">
              <a href="tel:905070159840">0507 015 98 40</a>
              <a href="https://wa.me/905070159840">WhatsApp</a>
              <a href="https://www.google.com/maps/place/Yal%C4%B1,+230.+Sk.+No:12,+35310+G%C3%BCzelbah%C3%A7e%2F%C4%B0zmir">
                Harita
              </a>
              <a href="https://www.instagram.com/hairstudiohs/">Instagram</a>
            </div>
          </div>

          <div>
            <h4 className="text-sm mb-4 text-white/50">Randevu</h4>
            <a href="tel:905070159840" className="bg-white text-black px-6 py-3 rounded-lg">
              Randevu Al
            </a>
          </div>

        </div>

        <div className="text-center text-white/40 mt-10 text-xs">
          © 2026 H&S Hair Studio
        </div>
      </footer>

    </main>
  )
}