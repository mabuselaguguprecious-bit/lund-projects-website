import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#08111f] text-white">

      {/* ================= NAVBAR ================= */}

      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/25 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

          <h1 className="text-2xl font-bold tracking-widest">
            LUND PROJECTS
          </h1>

          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            <a href="#" className="hover:text-yellow-400 transition">
              Home
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              About
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              Projects
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              Services
            </a>

            <a href="#" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </div>

          <button className="hidden md:block bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold transition duration-300">
            Get Quote
          </button>

        </div>
      </nav>

      {/* ================= HERO ================= */}

      <section className="relative h-screen flex items-center">

        <Image
          src="/images/hero.jpg"
          alt="Construction"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-8">

          <p className="uppercase tracking-[8px] text-yellow-400 mb-6">
            Western Cape Construction Specialists
          </p>

          <h1 className="text-6xl md:text-8xl font-black leading-none">
            Building
            <br />
            Excellence.
          </h1>

          <p className="mt-8 max-w-xl text-lg text-gray-300 leading-8">
            Lund Projects delivers premium commercial, industrial,
            residential and turnkey construction solutions across
            the Western Cape with uncompromising quality.
          </p>

          <div className="flex gap-5 mt-10 flex-wrap">

            <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-full transition duration-300 hover:scale-105">
              View Projects
            </button>

            <button className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-full transition duration-300">
              Contact Us
            </button>

          </div>

        </div>

        {/* Scroll Indicator */}

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">

          <div className="w-7 h-12 rounded-full border-2 border-white flex justify-center">

            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>

          </div>

        </div>

      </section>

    </main>
  );
}