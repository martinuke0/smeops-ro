export default function Invoices() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Facturi</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Factură nouă
        </button>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Nr.</th>
              <th className="px-4 py-3 text-left">Client</th>
              <th className="px-4 py-3 text-left">Dată</th>
              <th className="px-4 py-3 text-left">Sumă</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="px-4 py-3">#1042</td>
              <td className="px-4 py-3">SC Exemplu SRL</td>
              <td className="px-4 py-3">28.12.2026</td>
              <td className="px-4 py-3">1.200 RON</td>
              <td className="px-4 py-3 text-green-600">Plătită</td>
            </tr>
            <tr className="border-t">
              <td className="px-4 py-3">#1041</td>
              <td className="px-4 py-3">PFA Popescu</td>
              <td className="px-4 py-3">15.12.2026</td>
              <td className="px-4 py-3">850 RON</td>
              <td className="px-4 py-3 text-yellow-600">În așteptare</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-gray-500">Implementare completă: Server Actions + Supabase table `invoices`.</p>
    </div>
  );
}
