package pe.edu.upc.captacion_clientes.dto;

// DTO combinado
public class LeadDetalleDTO {
    private Integer idLead;
    private String territorio;
    private String departamento;
    private Integer periodo;
    private Integer coAgencia;
    private Boolean fueCaptado;
    private Boolean resultadoModelo;
    private String producto;

    // Getters y Setters


    public Integer getIdLead() {
        return idLead;
    }

    public void setIdLead(Integer idLead) {
        this.idLead = idLead;
    }

    public String getTerritorio() {
        return territorio;
    }

    public void setTerritorio(String territorio) {
        this.territorio = territorio;
    }

    public String getDepartamento() {
        return departamento;
    }

    public void setDepartamento(String departamento) {
        this.departamento = departamento;
    }

    public Integer getPeriodo() {
        return periodo;
    }

    public void setPeriodo(Integer periodo) {
        this.periodo = periodo;
    }

    public Integer getCoAgencia() {
        return coAgencia;
    }

    public void setCoAgencia(Integer coAgencia) {
        this.coAgencia = coAgencia;
    }

    public Boolean getFueCaptado() {
        return fueCaptado;
    }

    public void setFueCaptado(Boolean fueCaptado) {
        this.fueCaptado = fueCaptado;
    }

    public Boolean getResultadoModelo() {
        return resultadoModelo;
    }

    public void setResultadoModelo(Boolean resultadoModelo) {
        this.resultadoModelo = resultadoModelo;
    }

    public String getProducto() {
        return producto;
    }

    public void setProducto(String producto) {
        this.producto = producto;
    }
}
