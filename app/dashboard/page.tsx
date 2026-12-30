export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Facturi luna aceasta</p>
          <p className="text-3xl font-bold">12</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Clienți activi</p>
          <p className="text-3xl font-bold">47</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Venit estimat</p>
          <p className="text-3xl font-bold">24.500 RON</p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Activitate recentă</h2>
        <ul className="space-y-2">
          <li>Factură #1042 emisă — 1.200 RON</li>
          <li>Client nou: SC Exemplu SRL</li>
          <li>Stoc scăzut: Produs X (3 unități)</li>
        </ul>
      </div>
      <p className="mt-6 text-sm text-gray-500">Date demo. Conectează Supabase pentru persistență reală.</p>
    </div>
  );
}
