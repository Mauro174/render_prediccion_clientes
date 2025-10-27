package pe.edu.upc.captacion_clientes.dto;

public class PrediccionDTO {
    private Integer idLead;
    private Double probabilidad;
    private Boolean resultado;

    public PrediccionDTO(Integer idLead, Double probabilidad, Boolean resultado) {
        this.idLead = idLead;
        this.probabilidad = probabilidad;
        this.resultado = resultado;
    }

    public Integer getIdLead() {
        return idLead;
    }

    public Double getProbabilidad() {
        return probabilidad;
    }

    public Boolean getResultado() {
        return resultado;
    }

    public void setIdLead(Integer idLead) {
        this.idLead = idLead;
    }

    public void setProbabilidad(Double probabilidad) {
        this.probabilidad = probabilidad;
    }

    public void setResultado(Boolean resultado) {
        this.resultado = resultado;
    }
    public PrediccionDTO() {
    }

}


