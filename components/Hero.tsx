import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src="/images/hero.jpg"
        alt="Lund Projects Construction"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#08111f]/90 via-[#08111f]/50 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl w-full px-8">

        <p className="uppercase tracking-[8px] text-yellow-400 font-medium mb-5">
          Western Cape Construction Specialists
        </p>

        <h1 className="text-6xl md:text-8xl font-black leading-none max-w-4xl">
          Building
          <br />
          Excellence.
        </h1>

        <p className="mt-8 max-w-xl text-lg text-gray-300 leading-8">
          Lund Projects delivers premium commercial,
          industrial and turnkey construction
          solutions throughout the Western Cape.
        </p>

        <div className="flex gap-5 mt-10 flex-wrap">

          <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-full transition duration-300 hover:scale-105">
            View Projects
          </button>

          <button className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-full transition duration-300">
            Request Quote
          </button>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">

        <div className="w-7 h-12 rounded-full border-2 border-white flex justify-center">

          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>

        </div>

      </div>
    </section>
  );
}