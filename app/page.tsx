'use client';
import { useQuery } from '@tanstack/react-query';
import { getMarketData } from '../src/cryptoApi';
export default function Home() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['cryptoData'],
    queryFn: getMarketData,
  });

  if (isLoading) return <div>Cargando...</div>;
  if (error) return <div>Error al cargar datos.</div>;

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-8">Top 10 Criptomonedas</h1>
      <div className="grid gap-4">
        {/* Aquí agregamos 'any[]' para asegurar que TypeScript sepa que es una lista */}
        {(data as any[])?.map((coin: any) => (
          <div key={coin.id} className="p-4 bg-gray-800 rounded-lg flex justify-between">
            <span>{coin.name}</span>
            <span>${coin.current_price?.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </main>
  );
}