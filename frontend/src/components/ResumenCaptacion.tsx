import { useEffect, useState } from "react";

type Resumen = {
    totalClientes: number;
    clientesBancarizados: number;
    clientesVentaFria: number;
    clientesPorLead: number;
};

export default function ResumenCaptacion() {
    const [data, setData] = useState<Resumen | null>(null);

    useEffect(() => {
        fetch("http://localhost:8081/api/dataset/resumen")
            .then((res) => res.json())
            .then((resumen) => setData(resumen))
            .catch(() => console.error("Error cargando el resumen"));
    }, []);

    return (
        <div>
            <h2>Clientes Bancarizados / Clientes Nuevos</h2>
            {data ? (
                <div style={{ display: 'flex', gap: '30px', margin: '20px 0' }}>
                    <div>📊 Clientes nuevos: {data.totalClientes}</div>
                    <div>🏦 Bancarizados: {data.clientesBancarizados}</div>
                    <div>📞 Captados por lead: {data.clientesPorLead}</div>
                    <div>🧊 Venta fría: {data.clientesVentaFria}</div>
                </div>
            ) : (
                <p>Cargando datos...</p>
            )}
        </div>
    );
}
