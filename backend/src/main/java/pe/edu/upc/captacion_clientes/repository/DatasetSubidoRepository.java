package pe.edu.upc.captacion_clientes.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import pe.edu.upc.captacion_clientes.entity.DatasetSubido;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface DatasetSubidoRepository extends JpaRepository<DatasetSubido, Integer> {
    long countByProductoContainingIgnoreCase(String producto);
    long countByCanalContactoContainingIgnoreCase(String canal);
    long countByIdLeadIsNotNull();
    @Query("SELECT MAX(d.fechaSubida) FROM DatasetSubido d")
    LocalDate findMaxFechaSubida();

    List<DatasetSubido> findByFechaSubida(LocalDate fechaSubida);
    long countByHistorialBancarioIsTrueAndFueCaptadoIsTrue();
    long countByHistorialBancarioIsFalseAndFueCaptadoIsTrue();



}
