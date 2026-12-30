export default function Clients() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Clienți</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Client nou
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">SC Exemplu SRL</h3>
          <p className="text-sm text-gray-600">contact@exemplu.ro • 0721 000 000</p>
          <p className="text-sm mt-2">3 facturi • Total 4.500 RON</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">PFA Popescu Ion</h3>
          <p className="text-sm text-gray-600">popescu@email.com • 0730 111 222</p>
          <p className="text-sm mt-2">1 factură • Total 850 RON</p>
        </div>
      </div>
      <p className="mt-6 text-sm text-gray-500">Extinde cu CRUD real via Supabase.</p>
    </div>
  );
}
