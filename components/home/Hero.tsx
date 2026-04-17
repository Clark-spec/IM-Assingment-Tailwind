import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-2 gap-10 items-center">
      
      {/* LEFT SIDE */}
      <div>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          Rebleza Computer <br />
          Parts & Accessories <br />
          Shop
        </h1>

        <p className="text-gray-300 mb-6 leading-relaxed">
          A local business in San Miguel, Cordova, Cebu. It sells computer parts,
          peripherals, and mobile accessories like keyboards, mice, monitors,
          chargers, and phone cases. The shop also offers basic help such as
          installation and simple troubleshooting.
        </p>

        <div className="flex gap-4">
          <button className="border border-white px-5 py-2 rounded-md hover:bg-white hover:text-black transition">
            Learn More
          </button>

          <button className="bg-blue-600 px-5 py-2 rounded-md shadow-lg hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex justify-center">
        <div className="bg-white p-3 rounded-2xl shadow-lg">
          <Image
            src="/shop.jpg"
            alt="Rebleza Shop"
            width={500}
            height={300}
            className="rounded-xl object-cover"
          />
        </div>
      </div>

    </section>
  );
}