package pe.edu.upc.captacion_clientes.dto;

public class ResumenCaptacionDTO {
    private long nuevos;
    private long bancarizados;
    private long ventaFria;
    private long porLead;

    public ResumenCaptacionDTO(long nuevos, long bancarizados, long ventaFria, long porLead) {
        this.nuevos = nuevos;
        this.bancarizados = bancarizados;
        this.ventaFria = ventaFria;
        this.porLead = porLead;
    }

    public long getNuevos() {
        return nuevos;
    }

    public long getBancarizados() {
        return bancarizados;
    }

    public long getVentaFria() {
        return ventaFria;
    }

    public long getPorLead() {
        return porLead;
    }
}
