package pe.edu.upc.captacion_clientes.entity;

import jakarta.persistence.*;


import java.time.LocalDate;

@Entity
@Table(name = "dataset_subido")
public class DatasetSubido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private Integer periodo;
    private Integer idLead;
    private Integer edad;
    private String genero;
    private String nivelIngresos;
    private String territorio;
    private String departamento;
    private String provincia;
    private String distrito;
    private Double latitud;
    private Double longitud;
    private Integer coAgencia;
    private String nivelEducativo;
    private String situacionLaboral;
    private String deProfesion;
    private String canalContacto;
    private LocalDate feUltProducto;
    private Boolean historialBancario;
    private String riesgo;
    private String segmento;
    private String producto;
    private Double sow;
    private String estadoCivil;
    private Boolean fueCaptado;
    private LocalDate fechaGestion;
    private String resultadoGestion;


    private LocalDate fechaSubida = LocalDate.now();

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getPeriodo() {
        return periodo;
    }

    public void setPeriodo(Integer periodo) {
        this.periodo = periodo;
    }

    public Integer getEdad() {
        return edad;
    }

    public void setEdad(Integer edad) {
        this.edad = edad;
    }

    public Integer getIdLead() {
        return idLead;
    }

    public void setIdLead(Integer idLead) {
        this.idLead = idLead;
    }

    public String getGenero() {
        return genero;
    }

    public void setGenero(String genero) {
        this.genero = genero;
    }

    public String getTerritorio() {
        return territorio;
    }

    public void setTerritorio(String territorio) {
        this.territorio = territorio;
    }

    public String getNivelIngresos() {
        return nivelIngresos;
    }

    public void setNivelIngresos(String nivelIngresos) {
        this.nivelIngresos = nivelIngresos;
    }

    public String getProvincia() {
        return provincia;
    }

    public void setProvincia(String provincia) {
        this.provincia = provincia;
    }

    public String getDepartamento() {
        return departamento;
    }

    public void setDepartamento(String departamento) {
        this.departamento = departamento;
    }

    public Double getLatitud() {
        return latitud;
    }

    public void setLatitud(Double latitud) {
        this.latitud = latitud;
    }

    public String getDistrito() {
        return distrito;
    }

    public void setDistrito(String distrito) {
        this.distrito = distrito;
    }

    public Double getLongitud() {
        return longitud;
    }

    public void setLongitud(Double longitud) {
        this.longitud = longitud;
    }

    public String getNivelEducativo() {
        return nivelEducativo;
    }

    public void setNivelEducativo(String nivelEducativo) {
        this.nivelEducativo = nivelEducativo;
    }

    public Integer getCoAgencia() {
        return coAgencia;
    }

    public void setCoAgencia(Integer coAgencia) {
        this.coAgencia = coAgencia;
    }

    public String getSituacionLaboral() {
        return situacionLaboral;
    }

    public void setSituacionLaboral(String situacionLaboral) {
        this.situacionLaboral = situacionLaboral;
    }

    public String getCanalContacto() {
        return canalContacto;
    }

    public void setCanalContacto(String canalContacto) {
        this.canalContacto = canalContacto;
    }

    public String getDeProfesion() {
        return deProfesion;
    }

    public void setDeProfesion(String deProfesion) {
        this.deProfesion = deProfesion;
    }

    public LocalDate getFeUltProducto() {
        return feUltProducto;
    }

    public void setFeUltProducto(LocalDate feUltProducto) {
        this.feUltProducto = feUltProducto;
    }

    public Boolean getHistorialBancario() {
        return historialBancario;
    }

    public void setHistorialBancario(Boolean historialBancario) {
        this.historialBancario = historialBancario;
    }

    public String getRiesgo() {
        return riesgo;
    }

    public void setRiesgo(String riesgo) {
        this.riesgo = riesgo;
    }

    public String getSegmento() {
        return segmento;
    }

    public void setSegmento(String segmento) {
        this.segmento = segmento;
    }

    public String getProducto() {
        return producto;
    }

    public void setProducto(String producto) {
        this.producto = producto;
    }

    public Double getSow() {
        return sow;
    }

    public void setSow(Double sow) {
        this.sow = sow;
    }

    public String getEstadoCivil() {
        return estadoCivil;
    }

    public void setEstadoCivil(String estadoCivil) {
        this.estadoCivil = estadoCivil;
    }

    public Boolean getFueCaptado() {
        return fueCaptado;
    }

    public void setFueCaptado(Boolean fueCaptado) {
        this.fueCaptado = fueCaptado;
    }

    public LocalDate getFechaGestion() {
        return fechaGestion;
    }

    public void setFechaGestion(LocalDate fechaGestion) {
        this.fechaGestion = fechaGestion;
    }

    public String getResultadoGestion() {
        return resultadoGestion;
    }

    public void setResultadoGestion(String resultadoGestion) {
        this.resultadoGestion = resultadoGestion;
    }

    public LocalDate getFechaSubida() {
        return fechaSubida;
    }

    public void setFechaSubida(LocalDate fechaSubida) {
        this.fechaSubida = fechaSubida;
    }
}


