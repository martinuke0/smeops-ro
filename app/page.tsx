import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">SMEOps RO</h1>
          <nav className="space-x-4">
            <Link href="/dashboard" className="text-blue-600 hover:underline">Dashboard</Link>
            <Link href="/invoices" className="text-blue-600 hover:underline">Facturi</Link>
            <Link href="/clients" className="text-blue-600 hover:underline">Clienți</Link>
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold mb-4">Digitalizare simplă pentru IMM-urile din România</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Doar 44% dintre IMM-uri au nivel de bază de intensitate digitală (vs 71% media UE). 
          SMEOps te ajută să treci de la Excel și email la un sistem curat, fără complicații.
        </p>
        <div className="space-x-4">
          <Link href="/dashboard" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700">
            Începe gratuit
          </Link>
          <a href="#features" className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50">
            Vezi funcții
          </a>
        </div>
      </section>

      <section id="features" className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-2">Facturare</h3>
          <p>Emite facturi simple, conforme, cu export pentru e-Factura. Fără birocrație inutilă.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-2">Clienți & Contacte</h3>
          <p>Gestionează clienții într-un loc. Istoric interacțiuni, note, status plăți.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-2">Inventar de bază</h3>
          <p>Urmărește stocurile pentru produse simple. Alerte la nivel minim. Perfect pentru servicii și retail mic.</p>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>Construit practic pentru piața românească. Cerere mare, ofertă slabă pe digitalizare accesibilă.</p>
        </div>
      </footer>
    </main>
  );
}
