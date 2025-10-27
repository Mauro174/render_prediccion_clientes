import React from 'react';
import axios from 'axios';

interface Props {
  onModeloEjecutado: () => void;
}

const BotonEjecutarModelo: React.FC<Props> = ({ onModeloEjecutado }) => {
  const ejecutarModelo = () => {
    axios.post('http://localhost:8081/api/dataset/ejecutar-modelo')
      .then(() => {
        alert('✅ Modelo ejecutado correctamente');
        onModeloEjecutado(); // Llamar a la función del padre
      })
      .catch(() => {
        alert('❌ Error al ejecutar el modelo');
      });
  };

  return (
    <button onClick={ejecutarModelo}>
      Ejecutar Modelo
    </button>
  );
};

export default BotonEjecutarModelo;
