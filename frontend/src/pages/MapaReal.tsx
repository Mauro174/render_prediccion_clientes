import React, { useEffect, useState, useMemo } from 'react';
import { GoogleMap, HeatmapLayerF, useJsApiLoader } from '@react-google-maps/api';
import axios from './axiosConfig'; // o '../pages/axiosConfig' según el nivel

const containerStyle = {
  width: '100%',
  height: '600px',
  marginTop: '1rem',
  borderRadius: '8px',
  border: '1px solid #ccc',
};

const center = { lat: -9.19, lng: -75.01 }; // Centro aproximado de Perú

function MapaReal() {
  const [puntos, setPuntos] = useState<{ lat: number; lng: number; peso: number }[]>([]);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyCmzOH8BPGgaVpgVW5yVWhq7tKlytsxBx0', // REEMPLAZA CON TU CLAVE
    libraries: ['visualization'],
  });

  useEffect(() => {
    axios
      .get('http://localhost:8081/api/dataset/mapa-real')
      .then((res) => setPuntos(res.data))
      .catch((err) => console.error(err));
  }, []);

  const data = useMemo(
    () =>
      puntos.map((p) => ({
        location: new window.google.maps.LatLng(p.lat, p.lng),
        weight: p.peso,
      })),
    [puntos]
  );

  if (!isLoaded) return <p>Cargando mapa...</p>;

  return (
    <div>
      <h2>🗺️ Mapa de Captación Real</h2>
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={5}>
        <HeatmapLayerF data={data} />
      </GoogleMap>
    </div>
  );
}

export default MapaReal;
