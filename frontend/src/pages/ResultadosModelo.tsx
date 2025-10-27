import React, { useEffect, useState } from 'react';
import axios from 'axios';
import type { Props as XAxisProps } from 'recharts/types/cartesian/XAxis';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './ResultadosModelo.css';

interface Cliente {
  producto: string;
  canalContacto: string;
  idLead: number;
  fechaGestion: string;
  fueCaptado: boolean;
  historialBancario: boolean;
  territorio: string;
  departamento: string;
}

interface MesData {
  mes: string;
  nuevos: number;
  bancarizados: number;
}

interface ProductoPorMes {
  mes: string;
  [producto: string]: string | number;
}

const renderTick: XAxisProps['tick'] = ({ x, y, payload }) => {
  return (
    <text
      x={x}
      y={y}
      dy={16}
      textAnchor="end"
      transform={`rotate(-25, ${x}, ${y})`}
      fontSize={12}
    >
      {payload.value}
    </text>
  );
};

const colores = [
  '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
  '#9966FF', '#FF9F40', '#8BC34A', '#EC407A'
];

const ResultadosModelo = () => {
  const [data, setData] = useState<Cliente[]>([]);
  const [resumen, setResumen] = useState({ nuevos: 0, bancarizados: 0 });
  const [porMes, setPorMes] = useState<MesData[]>([]);
  const [porProductoMes, setPorProductoMes] = useState<ProductoPorMes[]>([]);
  const [filtroAnio, setFiltroAnio] = useState('');
  const [filtroTerritorio, setFiltroTerritorio] = useState('');
  const [filtroRegion, setFiltroRegion] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8081/api/dataset/datos-reales')
      .then(response => {
        const clientes: Cliente[] = response.data;
        setData(clientes);
        aplicarFiltros(clientes);
      })
      .catch(error => {
        console.error("Error al cargar los datos reales:", error);
      });
  }, []);

  useEffect(() => {
    aplicarFiltros(data);
  }, [filtroAnio, filtroTerritorio, filtroRegion, filtroTipo]);

  const aplicarFiltros = (clientes: Cliente[]) => {
    const filtrados = clientes.filter(d => {
      const cumpleAnio = !filtroAnio || new Date(d.fechaGestion).getFullYear().toString() === filtroAnio;
      const cumpleTerritorio = !filtroTerritorio || d.territorio === filtroTerritorio;
      const cumpleRegion = !filtroRegion || d.departamento === filtroRegion;
      const esNuevo = d.historialBancario && d.fueCaptado;
      const esBancarizado = !d.historialBancario && d.fueCaptado;
      const cumpleTipo =
        !filtroTipo ||
        (filtroTipo === 'nuevos' && esNuevo) ||
        (filtroTipo === 'bancarizados' && esBancarizado);
      return cumpleAnio && cumpleTerritorio && cumpleRegion && cumpleTipo;
    });

    calcularResumen(filtrados);
    agruparPorMes(filtrados);
    agruparPorProducto(filtrados);
  };

  const calcularResumen = (clientes: Cliente[]) => {
    const nuevos = clientes.filter(d => d.historialBancario && d.fueCaptado).length;
    const bancarizados = clientes.filter(d => !d.historialBancario && d.fueCaptado).length;
    setResumen({ nuevos, bancarizados });
  };

  const agruparPorMes = (clientes: Cliente[]) => {
    const meses: Record<string, MesData> = {};

    clientes.forEach(d => {
      const fecha = new Date(d.fechaGestion);
      const mes = fecha.toLocaleString('default', { month: 'long' });

      if (!meses[mes]) {
        meses[mes] = { mes, nuevos: 0, bancarizados: 0 };
      }

      if (d.fueCaptado) {
        if (!d.historialBancario) {
          meses[mes].bancarizados += 1;
        } else {
          meses[mes].nuevos += 1;
        }
      }
    });

    const ordenMeses = [
      "enero", "febrero", "marzo", "abril", "mayo",
      "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
    ];

    setPorMes(
      Object.values(meses).sort((a, b) => ordenMeses.indexOf(a.mes) - ordenMeses.indexOf(b.mes))
    );
  };

  const agruparPorProducto = (clientes: Cliente[]) => {
    const resultado: Record<string, Record<string, number>> = {};

    clientes.forEach(d => {
      if (d.fueCaptado) {
        const fecha = new Date(d.fechaGestion);
        const mes = fecha.toLocaleString('default', { month: 'long' });
        const producto = d.producto.trim();

        if (!producto) return;

        if (!resultado[mes]) {
          resultado[mes] = {};
        }

        if (!resultado[mes][producto]) {
          resultado[mes][producto] = 0;
        }

        resultado[mes][producto]++;
      }
    });

    const data = Object.entries(resultado).map(([mes, productos]) => ({
      mes,
      ...productos
    }));

    const ordenMeses = [
      "enero", "febrero", "marzo", "abril", "mayo",
      "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
    ];

    setPorProductoMes(data.sort((a, b) => ordenMeses.indexOf(a.mes) - ordenMeses.indexOf(b.mes)));
  };

  const productosUnicos = Array.from(new Set(
    data.map(d => d.producto.trim()).filter(p => p)
  ));

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">CAPTACIÓN DE CLIENTES</h1>

      {/* FILTROS */}
      <div className="filtros-container">
        <select onChange={(e) => setFiltroAnio(e.target.value)} value={filtroAnio}>
          <option value="">Todos los años</option>
          {[...new Set(data.map(d => new Date(d.fechaGestion).getFullYear()))].sort().map(anio => (
            <option key={anio} value={anio}>{anio}</option>
          ))}
        </select>

        <select onChange={(e) => setFiltroTerritorio(e.target.value)} value={filtroTerritorio}>
          <option value="">Todos los territorios</option>
          {[...new Set(data.map(d => d.territorio))].sort().map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select onChange={(e) => setFiltroRegion(e.target.value)} value={filtroRegion}>
          <option value="">Todas las regiones</option>
          {[...new Set(data.map(d => d.departamento))].sort().map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>

        <select onChange={(e) => setFiltroTipo(e.target.value)} value={filtroTipo}>
          <option value="">Todos</option>
          <option value="nuevos">Nuevos</option>
          <option value="bancarizados">Bancarizados</option>
        </select>
      </div>

      {/* RESUMEN */}
      <div className="resumen-container">
        <div className="resumen-card">
          <h2 className="resumen-value">{resumen.nuevos}</h2>
          <p className="resumen-label">Clientes Nuevos</p>
        </div>
        <div className="resumen-card">
          <h2 className="resumen-value">{resumen.bancarizados}</h2>
          <p className="resumen-label">Clientes Bancarizados</p>
        </div>
        <div className="resumen-card">
          <h2 className="resumen-value">{resumen.nuevos + resumen.bancarizados}</h2>
          <p className="resumen-label">Clientes Captados Totales</p>
        </div>
      </div>

      {/* GRÁFICO POR MES */}
      <h2 className="text-xl font-semibold mb-4">Tipo de cliente captado</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={porMes} margin={{ bottom: 40 }}>
<XAxis dataKey="mes" tick={renderTick} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="bancarizados" fill="#4285F4" name="Clientes Bancarizados" />
          <Bar dataKey="nuevos" fill="#EA4335" name="Clientes Nuevos" />
        </BarChart>
      </ResponsiveContainer>

      {/* GRÁFICO POR PRODUCTO Y MES */}
      <h2 className="text-xl font-semibold mb-4 mt-10">Clientes Captados por Producto y Mes</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={porProductoMes} margin={{ bottom: 70 }}>
<XAxis dataKey="mes" tick={renderTick} />
          <YAxis />
          <Tooltip />
          <Legend />
          {productosUnicos.map((producto, index) => (
            <Bar
              key={producto}
              dataKey={producto}
              fill={colores[index % colores.length]}
              name={producto}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ResultadosModelo;
