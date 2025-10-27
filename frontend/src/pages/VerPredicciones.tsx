import React, { useEffect, useState } from 'react';

interface PrediccionDTO {
  idLead: number;
  probabilidad: number;
  resultadoModelo: boolean;
}

function VerPredicciones() {
  const [predicciones, setPredicciones] = useState<PrediccionDTO[]>([]);

  useEffect(() => {
    fetch('http://localhost:8081/api/dataset/predicciones')
      .then(res => res.json())
      .then(data => setPredicciones(data))
      .catch(err => console.error('❌ Error al obtener predicciones:', err));
  }, []);

  return (
    <div>
      <h2>Predicciones del Modelo</h2>
      <table border={1}>
        <thead>
          <tr>
            <th>ID Lead</th>
            <th>Probabilidad</th>
            <th>Captado</th>
          </tr>
        </thead>
        <tbody>
          {predicciones.map((p, index) => (
            <tr key={index}>
              <td>{p.idLead}</td>
              <td>{(p.probabilidad * 100).toFixed(2)}%</td>
              <td>{p.resultadoModelo ? 'Sí' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default VerPredicciones;
