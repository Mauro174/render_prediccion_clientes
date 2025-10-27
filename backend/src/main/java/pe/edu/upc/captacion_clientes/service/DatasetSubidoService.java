package pe.edu.upc.captacion_clientes.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import pe.edu.upc.captacion_clientes.dto.*;
import pe.edu.upc.captacion_clientes.entity.DatasetSubido;
import pe.edu.upc.captacion_clientes.repository.DatasetSubidoRepository;

import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DatasetSubidoService {

    private final DatasetSubidoRepository repository;

    public DatasetSubidoService(DatasetSubidoRepository repository) {
        this.repository = repository;
    }

    /**
     * Lee el CSV de forma segura.
     * - Detecta separador (',' o ';').
     * - Salta líneas vacías.
     * - Verifica longitud mínima (26 columnas, índices 0..25).
     * - Parsea con funciones seguras (sin lanzar excepción).
     */
    public void procesarArchivo(MultipartFile file) throws Exception {
        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8))) {

            String header = reader.readLine(); // puede ser nulo si el archivo está vacío
            if (header == null) {
                throw new IllegalArgumentException("El archivo está vacío.");
            }

            // Detecta separador simple: coma o punto y coma
            String sep = header.contains(";") && !header.contains(",") ? ";" : ",";
            System.out.println(">> CSV detectado con separador: '" + sep + "'");

            List<DatasetSubido> lista = new ArrayList<>();
            DateTimeFormatter df = DateTimeFormatter.ofPattern("yyyy-MM-dd");

            String linea;
            int fila = 1; // ya leímos encabezado
            while ((linea = reader.readLine()) != null) {
                fila++;

                if (linea.isBlank()) {
                    // línea vacía, la ignoramos
                    continue;
                }

                // Split simple (no CSV con comillas); suficiente para tu dataset
                String[] datos = linea.split(sep, -1); // -1 conserva vacíos

                // Validar longitud mínima (necesitamos índices 0..25 => 26 columnas)
                if (datos.length < 26) {
                    System.out.println("⚠️  Línea " + fila + " con columnas insuficientes: "
                            + datos.length + " < 26. Contenido: " + linea);
                    // La saltamos para no romper; si prefieres cortar, lanza excepción aquí.
                    continue;
                }

                // Trim a cada campo para evitar espacios alrededor
                for (int i = 0; i < datos.length; i++) {
                    datos[i] = datos[i] == null ? "" : datos[i].trim();
                }

                DatasetSubido ds = new DatasetSubido();
                ds.setPeriodo(safeInt(datos[0]));
                ds.setIdLead(safeInt(datos[1]));
                ds.setEdad(safeInt(datos[2]));
                ds.setGenero(datos[3]);
                ds.setNivelIngresos(datos[4]);
                ds.setTerritorio(datos[5]);
                ds.setDepartamento(datos[6]);
                ds.setProvincia(datos[7]);
                ds.setDistrito(datos[8]);
                ds.setLatitud(safeDouble(datos[9]));
                ds.setLongitud(safeDouble(datos[10]));
                ds.setCoAgencia(safeInt(datos[11]));
                ds.setNivelEducativo(datos[12]);
                ds.setSituacionLaboral(datos[13]);
                ds.setDeProfesion(datos[14]);
                ds.setCanalContacto(datos[15]);
                ds.setFeUltProducto(safeDate(datos[16], df));
                ds.setHistorialBancario(safeBool(datos[17]));
                ds.setRiesgo(datos[18]);
                ds.setSegmento(datos[19]);
                ds.setProducto(datos[20]);
                ds.setSow(safeDouble(datos[21]));
                ds.setEstadoCivil(datos[22]);
                ds.setFueCaptado(safeBool(datos[23]));
                ds.setFechaGestion(safeDate(datos[24], df));
                ds.setResultadoGestion(datos[25]);

                lista.add(ds);
            }

            if (lista.isEmpty()) {
                System.out.println("⚠️  No se encontraron filas válidas para guardar (todas fueron inválidas o el CSV solo tenía encabezado).");
            } else {
                repository.saveAll(lista);
                System.out.println("✅ Se guardaron " + lista.size() + " filas del CSV.");
            }
        }
    }

    // ========= Parsers seguros =========

    private Integer safeInt(String s) {
        try {
            if (s == null || s.isBlank()) return null;
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private Double safeDouble(String s) {
        try {
            if (s == null || s.isBlank()) return null;
            return Double.parseDouble(s.replace(",", ".")); // por si viene con coma decimal
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private Boolean safeBool(String s) {
        if (s == null) return null;
        String v = s.trim().toLowerCase();
        // Acepta "sí", "si", "true", "1"
        if (v.equals("sí") || v.equals("si") || v.equals("true") || v.equals("1")) return true;
        if (v.equals("no") || v.equals("false") || v.equals("0")) return false;
        return null; // desconocido
    }

    private LocalDate safeDate(String s, DateTimeFormatter df) {
        if (s == null || s.isBlank()) return null;
        try {
            return LocalDate.parse(s, df);
        } catch (DateTimeParseException e) {
            // intenta con otro formato común dd/MM/yyyy
            try {
                DateTimeFormatter alt = DateTimeFormatter.ofPattern("dd/MM/yyyy");
                return LocalDate.parse(s, alt);
            } catch (DateTimeParseException ex) {
                return null;
            }
        }
    }

    // ========= Resto de métodos: SIN CAMBIOS DE LÓGICA =========

    public String exportarDatasetParaModelo() throws Exception {
        List<DatasetSubido> datos = repository.findAll();

        String ruta = "dataset_para_modelo.csv";
        FileWriter writer = new FileWriter(ruta, StandardCharsets.UTF_8);
        writer.write("id_lead,riesgo,segmento,nivel_educativo,De_profesion,sow,historial_bancario,nivel_ingresos,edad,estado_civil,situacion_laboral,genero,territorio\n");

        for (DatasetSubido d : datos) {
            writer.write(String.format(
                    "%d,%s,%s,%s,%s,%.2f,%s,%s,%d,%s,%s,%s,%s\n",
                    nvl(d.getIdLead()),
                    nvl(d.getRiesgo()),
                    nvl(d.getSegmento()),
                    nvl(d.getNivelEducativo()),
                    nvl(d.getDeProfesion()),
                    nvlDouble(d.getSow()),
                    nvlBool(d.getHistorialBancario()),
                    nvl(d.getNivelIngresos()),
                    nvl(d.getEdad()),
                    nvl(d.getEstadoCivil()),
                    nvl(d.getSituacionLaboral()),
                    nvl(d.getGenero()),
                    nvl(d.getTerritorio())
            ));
        }

        writer.close();
        return ruta;
    }

    private String nvl(Object o) {
        return o == null ? "" : String.valueOf(o);
    }

    private String nvlDouble(Double d) {
        return d == null ? "" : String.format(java.util.Locale.US, "%.2f", d);
    }

    private String nvlBool(Boolean b) {
        if (b == null) return "";
        return b ? "true" : "false";
    }

    public void ejecutarModeloPython() throws Exception {
        ProcessBuilder pb = new ProcessBuilder("python", "aplicar_modelo.py");
        pb.redirectErrorStream(true);
        Process process = pb.start();
        process.waitFor();
    }

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public void guardarPrediccionesDesdeCSV() throws Exception {
        try (BufferedReader reader = new BufferedReader(new FileReader("predicciones_generadas.csv", StandardCharsets.UTF_8))) {
            reader.readLine(); // encabezado
            String linea;
            while ((linea = reader.readLine()) != null) {
                if (linea.isBlank()) continue;
                String[] datos = linea.split(",", -1);
                if (datos.length < 3) continue;

                Integer idLead = safeInt(datos[0]);
                Double probabilidad = safeDouble(datos[1]);
                Boolean resultado = "true".equalsIgnoreCase(datos[2]) || "1".equals(datos[2]);

                if (idLead == null || probabilidad == null) continue;

                jdbcTemplate.update(
                        "INSERT INTO predicciones (id_lead, probabilidad, resultado_modelo) VALUES (?, ?, ?)",
                        idLead, probabilidad, resultado
                );
            }
        }
    }

    public ResumenCaptacionDTO obtenerResumen() {
        long nuevos = repository.countByHistorialBancarioIsTrueAndFueCaptadoIsTrue();
        long bancarizados = repository.countByHistorialBancarioIsFalseAndFueCaptadoIsTrue();
        long ventaFria = repository.countByCanalContactoContainingIgnoreCase("fría");
        long porLead = repository.countByIdLeadIsNotNull();

        return new ResumenCaptacionDTO(nuevos, bancarizados, ventaFria, porLead);
    }

    public List<PrediccionDTO> listarPredicciones() {
        String sql = "SELECT id_lead, probabilidad, resultado_modelo FROM predicciones";
        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            PrediccionDTO dto = new PrediccionDTO();
            dto.setIdLead(rs.getInt("id_lead"));
            dto.setProbabilidad(rs.getDouble("probabilidad"));
            dto.setResultado(rs.getBoolean("resultado_modelo"));
            return dto;
        });
    }

    public List<MapaPuntoDTO> obtenerMapaReal() {
        return repository.findAll().stream()
                .map(ds -> new MapaPuntoDTO(ds.getLatitud(), ds.getLongitud(), 1))
                .collect(Collectors.toList());
    }

    public List<DatasetSubido> obtenerDatosRealesMasRecientes() {
        LocalDate fechaMasReciente = repository.findMaxFechaSubida();
        if (fechaMasReciente == null) {
            return new ArrayList<>();
        }
        return repository.findByFechaSubida(fechaMasReciente);
    }

    public List<MapaProbabilidadDTO> obtenerMapaProbabilidad() {
        String sql = "SELECT ds.latitud, ds.longitud, p.probabilidad " +
                "FROM predicciones p " +
                "JOIN dataset_subido ds ON p.id_lead = ds.id_lead";

        return jdbcTemplate.query(sql, (rs, rowNum) -> new MapaProbabilidadDTO(
                rs.getDouble("latitud"),
                rs.getDouble("longitud"),
                rs.getDouble("probabilidad")
        ));
    }

    public List<LeadDetalleDTO> obtenerVistaLeads() {
        String sql = """
        SELECT d.id_lead, d.territorio, d.departamento, d.periodo, d.co_agencia, d.producto,
               d.fue_captado, p.resultado_modelo
        FROM dataset_subido d
        LEFT JOIN predicciones p ON d.id_lead = p.id_lead
        WHERE d.fecha_subida = (SELECT MAX(fecha_subida) FROM dataset_subido)
        """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            LeadDetalleDTO dto = new LeadDetalleDTO();
            dto.setIdLead(rs.getInt("id_lead"));
            dto.setTerritorio(rs.getString("territorio"));
            dto.setDepartamento(rs.getString("departamento"));
            dto.setPeriodo(rs.getInt("periodo"));
            dto.setCoAgencia(rs.getInt("co_agencia"));
            dto.setProducto(rs.getString("producto"));
            dto.setFueCaptado(rs.getBoolean("fue_captado"));
            dto.setResultadoModelo(rs.getBoolean("resultado_modelo"));
            return dto;
        });
    }
}
