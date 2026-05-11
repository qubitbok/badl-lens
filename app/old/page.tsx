import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <section className="max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300 mb-6">
          BadL Lens
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Meet Finis
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-10">
          Your financial visibility agent for trapped cash, payable pressure,
          idle capacity, and settlement opportunities.
        </p>

        <div className="flex gap-4 justify-center">
          <a
            href="#"
            className="rounded-full bg-white text-slate-950 px-6 py-3 font-semibold"
          >
            Start Secure Scan
          </a>

          <a
            href="#"
            className="rounded-full border border-white/20 px-6 py-3 font-semibold"
          >
            Learn More
          </a>
        </div>
      </section>
    </main>
  );
}