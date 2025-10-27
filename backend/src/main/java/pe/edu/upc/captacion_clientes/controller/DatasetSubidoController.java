package pe.edu.upc.captacion_clientes.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import pe.edu.upc.captacion_clientes.dto.*;
import pe.edu.upc.captacion_clientes.entity.DatasetSubido;
import pe.edu.upc.captacion_clientes.service.DatasetSubidoService;

import java.io.BufferedReader;
import java.io.File;
import java.io.InputStreamReader;
import java.util.List;

@RestController
@RequestMapping("/api/dataset")
@CrossOrigin(origins = "http://localhost:5173")

public class DatasetSubidoController {

    private final DatasetSubidoService service;

    public DatasetSubidoController(DatasetSubidoService service) {
        this.service = service;
    }



    @PostMapping("/subir")
    public ResponseEntity<String> subirDataset(@RequestParam("file") MultipartFile file) {
        try {
            service.procesarArchivo(file);
            return ResponseEntity.ok("✅ Dataset cargado exitosamente");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("❌ Error: " + e.getMessage());
        }
    }

    @PostMapping("/predecir")
    public ResponseEntity<String> predecir() {
        try {
            service.exportarDatasetParaModelo();
            service.ejecutarModeloPython();
            service.guardarPrediccionesDesdeCSV();
            return ResponseEntity.ok("✅ Predicciones generadas exitosamente");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("❌ Error al generar predicciones: " + e.getMessage());
        }
    }
    @GetMapping("/resumen")
    public ResponseEntity<ResumenCaptacionDTO> obtenerResumen() {
        return ResponseEntity.ok(service.obtenerResumen());
    }

    @GetMapping("/predicciones")
    public ResponseEntity<List<PrediccionDTO>> obtenerPredicciones() {
        return ResponseEntity.ok(service.listarPredicciones());
    }

    @PostMapping("/ejecutar-modelo")
    public ResponseEntity<String> ejecutarModelo() {
        try {
            ProcessBuilder pb = new ProcessBuilder("python", "aplicar_modelo.py");
            pb.directory(new File("C:/Users/Mauricio/Desktop/captacion_clientes_repo/backend")); // ruta exacta
            pb.redirectErrorStream(true);
            Process process = pb.start();

            BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
            StringBuilder output = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                output.append(line).append("\n");
            }

            int exitCode = process.waitFor();
            if (exitCode == 0) {
                return ResponseEntity.ok("Modelo ejecutado correctamente.\n" + output);
            } else {
                return ResponseEntity.status(500).body("Error al ejecutar el modelo.\n" + output);
            }
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Excepción: " + e.getMessage());
        }
    }

    @GetMapping("/mapa-real")
    public ResponseEntity<List<MapaPuntoDTO>> mapaReal() {
        return ResponseEntity.ok(service.obtenerMapaReal());
    }

    @GetMapping("/datos-reales")
    public List<DatasetSubido> listarDatosReales() {
        return service.obtenerDatosRealesMasRecientes();
    }

    @GetMapping("/mapa-probabilidad")
    public ResponseEntity<List<MapaProbabilidadDTO>> mapaProbabilidad() {
        return ResponseEntity.ok(service.obtenerMapaProbabilidad());
    }
    @GetMapping("/vista-leads")
    public ResponseEntity<List<LeadDetalleDTO>> vistaLeads() {
        return ResponseEntity.ok(service.obtenerVistaLeads());
    }


}
