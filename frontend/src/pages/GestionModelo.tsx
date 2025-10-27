import React, { useRef, useState } from 'react';
import './GestionModelo.css';
import axios from './axiosConfig'; // ya configurado con el token

const GestionModelo: React.FC = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [mensaje, setMensaje] = useState('');
  const [ejecutando, setEjecutando] = useState(false);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const archivo = inputRef.current?.files?.[0];
    if (!archivo) {
      setMensaje('Por favor selecciona un archivo');
      return;
    }

    const formData = new FormData();
    formData.append('file', archivo);

    try {
      await axios.post('http://localhost:8081/api/dataset/subir', formData);
      setMensaje('✅ Archivo subido correctamente');
    } catch {
  setMensaje('❌ Error al subir el archivo');
}
  };

  const handleEjecutarModelo = async () => {
    try {
      setEjecutando(true);
      await axios.post('http://localhost:8081/api/dataset/ejecutar-modelo');
      setMensaje('✅ Modelo ejecutado correctamente');
    } catch {
  setMensaje('❌ Error al ejecutar el modelo');
} finally {
      setEjecutando(false);
    }
  };

  return (
    <div className="gestion-container">
      <h2 className="gestion-title">📤 Subir CSV & Ejecutar Modelo</h2>

      <form onSubmit={handleUpload} className="gestion-form">
        <input ref={inputRef} type="file" accept=".csv" className="input-file" />
        <button type="submit" className="btn btn-azul">
          Subir archivo
        </button>
      </form>

      <div className="ejecutar-container">
        <button
          onClick={handleEjecutarModelo}
          disabled={ejecutando}
          className="btn btn-verde"
        >
          {ejecutando ? 'Ejecutando modelo...' : 'Ejecutar Modelo'}
        </button>
      </div>

      {mensaje && <p className="mensaje">{mensaje}</p>}
    </div>
  );
};

export default GestionModelo;
