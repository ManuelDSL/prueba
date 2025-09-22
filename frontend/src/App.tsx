// src/App.tsx - PEGA TODO ESTE CÓDIGO
import { useState, useEffect } from 'react';
import axios from 'axios';

interface Convenio {
  id: number;
  nombreEmpresa: string;
  direccion: string;
  sector: string;
  tipoConvenio: string;
  telefono?: string;
  email?: string;
}

function App() {
  const [convenios, setConvenios] = useState<Convenio[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchConvenios = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/convenios');
      setConvenios(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error al obtener convenios:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConvenios();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl font-semibold">Cargando convenios...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-800 mb-2">
            Plataforma de Subvinculación
          </h1>
          <p className="text-gray-600">
            Convenios disponibles para estudiantes
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            {convenios.length} Convenios Disponibles
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {convenios.map((convenio) => (
            <div key={convenio.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">
                {convenio.nombreEmpresa}
              </h3>
              
              <div className="space-y-2">
                <p className="text-gray-600">
                  <span className="font-medium">Sector:</span> {convenio.sector}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Tipo:</span> {convenio.tipoConvenio}
                </p>
                <p className="text-gray-600 text-sm">
                  <span className="font-medium">Dirección:</span> {convenio.direccion}
                </p>
                
                {convenio.telefono && (
                  <p className="text-gray-600 text-sm">
                    <span className="font-medium">Teléfono:</span> {convenio.telefono}
                  </p>
                )}
                
                {convenio.email && (
                  <p className="text-gray-600 text-sm">
                    <span className="font-medium">Email:</span> {convenio.email}
                  </p>
                )}
              </div>

              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors w-full">
                Ver detalles
              </button>
            </div>
          ))}
        </div>

        {convenios.length === 0 && (
          <div className="text-center text-gray-500">
            No hay convenios disponibles en este momento.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;