package pe.edu.upc.captacion_clientes.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Base64;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173") // opcional, útil para el frontend
public class AuthController {

    @GetMapping("/validar")
    public ResponseEntity<?> validar(@RequestHeader(value = "Authorization", required = false) String auth) {
        try {
            if (auth == null || !auth.startsWith("Basic ")) {
                return ResponseEntity.status(401).build();
            }
            String base64 = auth.substring("Basic ".length());
            String credenciales = new String(Base64.getDecoder().decode(base64));
            String[] partes = credenciales.split(":", 2);
            String usuario = partes.length > 0 ? partes[0] : "";
            String contrasena = partes.length > 1 ? partes[1] : "";

            if ("admin".equals(usuario) && "123456".equals(contrasena)) {
                System.out.println(">> /api/auth/validar OK para usuario=" + usuario);
                return ResponseEntity.ok().build();
            }
            return ResponseEntity.status(401).build();
        } catch (Exception e) {
            return ResponseEntity.status(401).build();
        }
    }
}
