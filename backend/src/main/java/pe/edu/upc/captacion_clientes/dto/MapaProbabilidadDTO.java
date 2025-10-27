package pe.edu.upc.captacion_clientes.dto;

public class MapaProbabilidadDTO {
    private Double lat;
    private Double lng;
    private Double probabilidad;

    public MapaProbabilidadDTO() {}

    public MapaProbabilidadDTO(Double lat, Double lng, Double probabilidad) {
        this.lat = lat;
        this.lng = lng;
        this.probabilidad = probabilidad;
    }

    public Double getLat() { return lat; }
    public void setLat(Double lat) { this.lat = lat; }

    public Double getLng() { return lng; }
    public void setLng(Double lng) { this.lng = lng; }

    public Double getProbabilidad() { return probabilidad; }
    public void setProbabilidad(Double probabilidad) { this.probabilidad = probabilidad; }
}
