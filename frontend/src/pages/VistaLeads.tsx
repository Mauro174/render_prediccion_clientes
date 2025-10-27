import React, { useEffect, useState } from 'react';
import axios from './axiosConfig'; // o '../pages/axiosConfig' según el nivel

interface LeadDetalle {
  idLead: number;
  territorio: string;
  departamento: string;
  periodo: number;
  coAgencia: number;
    producto: string;

  fueCaptado: boolean;
  resultadoModelo: boolean;
  
}

function VistaLeads() {
  const [leads, setLeads] = useState<LeadDetalle[]>([]);
  const [filtros, setFiltros] = useState({
    periodo: '',
    territorio: '',
    departamento: '',
    coAgencia: ''
  });

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = () => {
    axios
      .get('http://localhost:8081/api/dataset/vista-leads') // tu nuevo endpoint
      .then(res => setLeads(res.data))
      .catch(err => console.error('Error al cargar leads:', err));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiltros({ ...filtros, [e.target.name]: e.target.value });
  };

  const leadsFiltrados = leads.filter(l =>
    (filtros.periodo === '' || l.periodo.toString().includes(filtros.periodo)) &&
    (filtros.territorio === '' || l.territorio.toLowerCase().includes(filtros.territorio.toLowerCase())) &&
    (filtros.departamento === '' || l.departamento.toLowerCase().includes(filtros.departamento.toLowerCase())) &&
    (filtros.coAgencia === '' || l.coAgencia.toString().includes(filtros.coAgencia))
  );

  return (
    <div>
      <h2>📋 Vista de Leads</h2>

      {/* Filtros */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <input name="periodo" placeholder="Periodo" value={filtros.periodo} onChange={handleChange} />
        <input name="territorio" placeholder="Territorio" value={filtros.territorio} onChange={handleChange} />
        <input name="departamento" placeholder="Departamento" value={filtros.departamento} onChange={handleChange} />
        <input name="coAgencia" placeholder="Agencia" value={filtros.coAgencia} onChange={handleChange} />
        <button onClick={fetchLeads}>🔄 Actualizar</button>
      </div>

      {/* Tabla */}
      <table border={1} cellPadding={6} style={{ width: '100%', fontSize: '14px' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Periodo</th>
            <th>Territorio</th>
            <th>Departamento</th>
            <th>Agencia</th>
            <th>Producto</th>
            <th>¿Fue Captado?</th>
            <th>Resultado del Modelo</th>
          </tr>
        </thead>
        <tbody>
          {leadsFiltrados.map(lead => (
            <tr key={lead.idLead}>
              <td>{lead.idLead}</td>
              <td>{lead.periodo}</td>
              <td>{lead.territorio}</td>
              <td>{lead.departamento}</td>
              <td>{lead.coAgencia}</td>
                      <td>{lead.producto || '—'}</td>

              <td>{lead.fueCaptado ? '✅ Sí' : '❌ No'}</td>
              <td>{lead.resultadoModelo ? '✅ Sí' : '❌ No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VistaLeads;
