import { useEffect, useState } from 'react';
import { EventosService, ParticipantesService, InscripcionesService } from '../services/api';

export default function InscritosPage() {
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [filtroEvento, setFiltroEvento] = useState('Todos');

  const cargar = async () => {
    const [ev, part, ins] = await Promise.all([
      EventosService.listar(),
      ParticipantesService.listar(),
      InscripcionesService.listar()
    ]);
    setEventos(ev);
    setParticipantes(part);
    setInscripciones(ins);
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleAnular = async (id) => {
    await InscripcionesService.cancelar(id);
    cargar();
  };

  const lista = inscripciones.filter(
    (i) => filtroEvento === 'Todos' || String(i.eventoId) === String(filtroEvento)
  );

  return (
    <div className="container my-4">
      <div className="card-minimal overflow-hidden">
        <div className="p-4 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <h1 className="h6 fw-bold mb-0">Consulta de Inscritos por Evento</h1>
            <small className="text-muted">Control de asistencia académica</small>
          </div>
          <select
            className="form-select"
            style={{ maxWidth: '340px' }}
            value={filtroEvento}
            onChange={(e) => setFiltroEvento(e.target.value)}
          >
            <option value="Todos">Todos los eventos ({inscripciones.length})</option>
            {eventos.map((e) => (
              <option key={e.id} value={e.id}>{e.titulo}</option>
            ))}
          </select>
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Evento Académico</th>
                <th>Código</th>
                <th>Participante</th>
                <th>Rol</th>
                <th>Fecha</th>
                <th className="text-end">Acción</th>
              </tr>
            </thead>
            <tbody>
              {lista.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">No hay inscritos registrados.</td>
                </tr>
              ) : (
                lista.map((ins) => {
                  const ev = eventos.find((e) => String(e.id) === String(ins.eventoId));
                  const part = participantes.find((p) => String(p.id) === String(ins.participanteId));
                  return (
                    <tr key={ins.id}>
                      <td className="fw-semibold">{ev ? ev.titulo : 'Evento eliminado'}</td>
                      <td className="text-primary fw-semibold">{part?.codigo}</td>
                      <td>
                        <div>{part?.nombres}</div>
                        <small className="text-muted">{part?.email}</small>
                      </td>
                      <td><span className="badge bg-light text-dark border">{part?.rol}</span></td>
                      <td className="small">{ins.fechaInscripcion}</td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleAnular(ins.id)}>
                          Anular
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}