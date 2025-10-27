// src/pages/SubirArchivo.tsx
import React, { useRef, useState } from 'react';
import api from '../pages/axiosConfig'; // ajusta el path
import './SubirArchivo.css';
import { AxiosError } from 'axios';


const SubirArchivo: React.FC = () => {
  const [mensaje, setMensaje] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const archivo = inputRef.current?.files?.[0];

    if (!archivo) return setMensaje('Por favor selecciona un archivo');
    if (archivo.size > 5 * 1024 * 1024) return setMensaje('Archivo demasiado grande.');

    const formData = new FormData();
    formData.append('file', archivo); // el nombre 'file' debe coincidir con tu @RequestParam

    try {
      setMensaje('Subiendo…');
      // Ruta relativa para que aplique baseURL/proxy e interceptores
      await api.post('/api/dataset/subir', formData);
      setMensaje('Archivo enviado exitosamente ✅');
    } catch (err) {
  const error = err as AxiosError;
  console.error(error);
  setMensaje(`Error al enviar el archivo ❌ ${error.response?.status ?? ''}`);
}
  };

  return (
    <div className="contenedor-subir">
      <h2 className="titulo-subir">Subir archivo CSV</h2>
      <form onSubmit={handleSubmit} className="formulario-subir">
        <input ref={inputRef} type="file" accept=".csv,text/csv" />
        <button type="submit">Enviar</button>
      </form>
      {mensaje && <p className="mensaje-subir">{mensaje}</p>}
    </div>
  );
};

export default SubirArchivo;
