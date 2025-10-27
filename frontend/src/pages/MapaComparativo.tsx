import React, { useEffect, useState, useMemo, useRef } from 'react';
import { GoogleMap, HeatmapLayerF, useJsApiLoader } from '@react-google-maps/api';
import axios from './axiosConfig'; // o '../pages/axiosConfig' según el nivel

const containerStyle = {
  width: '100%',
  height: '600px',
  marginTop: '1rem',
  borderRadius: '8px',
  border: '1px solid #ccc',
};

const center = { lat: -9.19, lng: -75.01 }; // Centro aproximado del Perú
const LIBRARIES: ("visualization")[] = ['visualization'];

interface PuntoReal {
  lat: number;
  lng: number;
  peso: number;
}

interface PuntoProbabilidad {
  lat: number;
  lng: number;
  probabilidad: number;
}

function MapaComparativo() {
  const [reales, setReales] = useState<PuntoReal[]>([]);
  const [probabilidades, setProbabilidades] = useState<PuntoProbabilidad[]>([]);
  const [zoom, setZoom] = useState(6);
  const mapRef = useRef<google.maps.Map | null>(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyCmzOH8BPGgaVpgVW5yVWhq7tKlytsxBx0',
    libraries: LIBRARIES,
  });

  useEffect(() => {
    axios.get('http://localhost:8081/api/dataset/mapa-real')
      .then(res => {
        console.log("📍 Captaciones reales:", res.data);
        setReales(res.data);
      })
      .catch(err => console.error('❌ Error cargando captaciones reales:', err));

    axios.get('http://localhost:8081/api/dataset/mapa-probabilidad')
      .then(res => {
        console.log("📈 Predicciones de probabilidad:", res.data);
        setProbabilidades(res.data);
      })
      .catch(err => console.error('❌ Error cargando predicciones:', err));
  }, []);

  const datosReales = useMemo(() => {
    if (!window.google?.maps?.LatLng) return [];
    return reales.map(p => ({
      location: new window.google.maps.LatLng(p.lat, p.lng),
      weight: p.peso
    }));
  }, [reales]);

  const datosProbabilidad = useMemo(() => {
    if (!window.google?.maps?.LatLng) return [];
    return probabilidades
      .filter(p => p.probabilidad > 0)
      .map(p => ({
        location: new window.google.maps.LatLng(p.lat, p.lng),
        weight: p.probabilidad * 1.5
      }));
  }, [probabilidades]);

  if (!isLoaded) return <p>Cargando mapa...</p>;

  return (
    <div>
      <h2>🧭 Comparativo: Captación Real vs Probabilidad</h2>
      <p style={{ fontSize: '14px', marginBottom: '1rem' }}>
        A la izquierda se muestra la captación real 🔴 y a la derecha la predicción del modelo 🔵.
      </p>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {/* Mapa de Captación Real */}
        <div style={{ flex: 1, minWidth: '400px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '10px' }}>🟥 Captación Real</h3>
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={zoom}
            onLoad={(map) => {
  mapRef.current = map;
}}

            onZoomChanged={() => {
              const newZoom = mapRef.current?.getZoom();
              if (newZoom) setZoom(newZoom);
            }}
          >
            {datosReales.length > 0 && (
              <HeatmapLayerF
                data={datosReales}
                options={{
                  radius: zoom < 7 ? 15 : zoom < 10 ? 25 : 35,
                  opacity: 0.4,
                  gradient: [
                    'rgba(255, 0, 0, 0)',
                    'rgba(255, 0, 0, 0.3)',
                    'rgba(255, 0, 0, 0.6)',
                    'rgba(255, 0, 0, 1)'
                  ]
                }}
              />
            )}
          </GoogleMap>
        </div>

        {/* Mapa de Predicción del Modelo */}
        <div style={{ flex: 1, minWidth: '400px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '10px' }}>🟦 Predicción del Modelo</h3>
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={zoom}
            onLoad={(map) => {
  mapRef.current = map;
}}

            onZoomChanged={() => {
              const newZoom = mapRef.current?.getZoom();
              if (newZoom) setZoom(newZoom);
            }}
          >
            {datosProbabilidad.length > 0 && (
              <HeatmapLayerF
                data={datosProbabilidad}
                options={{
                  radius: zoom < 7 ? 15 : zoom < 10 ? 25 : 35,
                  opacity: 0.4,
                  gradient: [
                    'rgba(0, 0, 255, 0)',
                    'rgba(0, 0, 255, 0.3)',
                    'rgba(0, 0, 255, 0.6)',
                    'rgba(0, 0, 255, 1)'
                  ]
                }}
              />
            )}
          </GoogleMap>
        </div>
      </div>
    </div>
  );
}

export default MapaComparativo;
