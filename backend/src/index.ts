// src/index.ts - PEGA ESTE CÓDIGO COMPLETO
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Ruta de prueba SIMPLE
app.get('/', (req, res) => {
  res.json({ 
    message: '¡Backend funciona!',
    status: 'OK'
  });
});

// Ruta de convenios con datos FICTICIOS (sin base de datos por ahora)
app.get('/api/convenios', (req, res) => {
  const conveniosFicticios = [
    {
      id: 1,
      nombreEmpresa: "Google México",
      direccion: "Av. Revolución 1267, CDMX",
      sector: "Tecnología",
      tipoConvenio: "Prácticas profesionales",
      telefono: "55 1234 5678",
      email: "convenios@google.com"
    },
    {
      id: 2,
      nombreEmpresa: "Microsoft",
      direccion: "Paseo de la Reforma 222, CDMX",
      sector: "Tecnología",
      tipoConvenio: "Estadías",
      telefono: "55 9876 5432",
      email: "rh@microsoft.com"
    },
    {
      id: 3,
      nombreEmpresa: "Hospital Ángeles",
      direccion: "Campos Elíseos 476, Polanco",
      sector: "Salud",
      tipoConvenio: "Servicio social",
      telefono: "55 5555 5555",
      email: "convenios@hospitalangeles.com"
    }
  ];

  res.json({
    success: true,
    data: conveniosFicticios,
    total: conveniosFicticios.length
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`✅ Ruta de prueba: http://localhost:${PORT}/`);
  console.log(`✅ Convenios: http://localhost:${PORT}/api/convenios`);
});