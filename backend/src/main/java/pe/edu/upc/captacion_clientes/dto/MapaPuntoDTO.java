package pe.edu.upc.captacion_clientes.dto;

public class MapaPuntoDTO {
    private Double lat;
    private Double lng;
    private Integer peso;

    public MapaPuntoDTO() {}

    public MapaPuntoDTO(Double lat, Double lng, Integer peso) {
        this.lat = lat;
        this.lng = lng;
        this.peso = peso;
    }

    public Double getLat() {
        return lat;
    }

    public void setLat(Double lat) {
        this.lat = lat;
    }

    public Double getLng() {
        return lng;
    }

    public void setLng(Double lng) {
        this.lng = lng;
    }

    public Integer getPeso() {
        return peso;
    }

    public void setPeso(Integer peso) {
        this.peso = peso;
    }
}
