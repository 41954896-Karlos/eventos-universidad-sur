import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { EventosService, ParticipantesService, InscripcionesService } from '../services/api';
import ModalEvento from '../components/ModalEvento';

export default function EventosPage() {
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [eventoEditar, setEventoEditar] = useState(null);

  const cargarTodo = async () => {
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
    cargarTodo();
  }, []);

  const eventosFiltrados = eventos.filter(
    (e) =>
      e.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      e.ponente.toLowerCase().includes(busqueda.toLowerCase()) ||
      e.tipo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleGuardarEvento = async (datos) => {
    if (eventoEditar) {
      await EventosService.actualizar(eventoEditar.id, datos);
      Swal.fire({ icon: 'success', title: 'Evento actualizado', timer: 1200, showConfirmButton: false });
    } else {
      await EventosService.crear(datos);
      Swal.fire({ icon: 'success', title: 'Evento registrado', timer: 1200, showConfirmButton: false });
    }
    setModalVisible(false);
    setEventoEditar(null);
    cargarTodo();
  };

  const handleEliminar = async (id) => {
    const conf = await Swal.fire({
      title: '¿Eliminar evento?',
      text: 'Esta acción quitará el evento de la cartelera.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });
    if (conf.isConfirmed) {
      await EventosService.eliminar(id);
      cargarTodo();
      Swal.fire({ icon: 'success', title: 'Eliminado', timer: 1000, showConfirmButton: false });
    }
  };

  const handleInscribirRapido = async (evento) => {
    const opciones = {};
    participantes.forEach((p) => {
      opciones[p.id] = `${p.codigo} - ${p.nombres} (${p.rol})`;
    });

    const { value: participanteId } = await Swal.fire({
      title: 'Inscribir Participante',
      text: evento.titulo,
      input: 'select',
      inputOptions: opciones,
      inputPlaceholder: 'Selecciona estudiante o docente...',
      showCancelButton: true,
      confirmButtonText: 'Inscribir ahora',
      cancelButtonText: 'Cancelar'
    });

    if (participanteId) {
      const yaExiste = inscripciones.some(
        (i) => String(i.eventoId) === String(evento.id) && String(i.participanteId) === String(participanteId)
      );
      if (yaExiste) {
        Swal.fire({ icon: 'info', title: 'Ya inscrito', text: 'El participante ya está registrado en este evento.' });
        return;
      }
      await InscripcionesService.inscribir({
        eventoId: String(evento.id),
        participanteId: String(participanteId),
        fechaInscripcion: new Date().toISOString().split('T')[0]
      });
      cargarTodo();
      Swal.fire({ icon: 'success', title: 'Inscripción exitosa', timer: 1200, showConfirmButton: false });
    }
  };

  return (
    <div className="container my-4">
      {/* Tarjetas KPI idénticas al proyecto anterior */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-4">
          <div className="card-minimal stat-card h-100">
            <div className="text-muted small fw-medium">Eventos Programados</div>
            <div className="h3 fw-bold mt-1 mb-0">{eventos.length}</div>
          </div>
        </div>
        <div className="col-6 col-md-4">
          <div className="card-minimal stat-card green h-100">
            <div className="text-muted small fw-medium">Participantes Registrados</div>
            <div className="h3 fw-bold mt-1 mb-0 text-success">{participantes.length}</div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card-minimal stat-card indigo h-100">
            <div className="text-muted small fw-medium">Inscripciones Activas</div>
            <div className="h3 fw-bold mt-1 mb-0 text-primary">{inscripciones.length}</div>
          </div>
        </div>
      </div>

      {/* Tabla principal con buscador y botón Nuevo Evento */}
      <div className="card-minimal overflow-hidden">
        <div className="p-3 p-md-4 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-stretch align-items-md-center gap-3">
          <div>
            <h1 className="h6 fw-bold mb-0">Cartelera de Eventos Académicos</h1>
            <small className="text-muted">Conferencias, talleres y seminarios universitarios</small>
          </div>

          <div className="d-flex flex-column flex-sm-row gap-2">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Buscar evento o ponente..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            <button
              className="btn btn-primary-unsur text-nowrap"
              onClick={() => {
                setEventoEditar(null);
                setModalVisible(true);
              }}
            >
              <i className="bi bi-plus-lg me-1"></i> Nuevo Evento
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Categoría</th>
                <th>Evento y Ponente</th>
                <th className="d-none d-md-table-cell">Fecha y Hora</th>
                <th className="d-none d-lg-table-cell">Lugar</th>
                <th>Cupos</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {eventosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">No se encontraron eventos.</td>
                </tr>
              ) : (
                eventosFiltrados.map((ev) => {
                  const inscritosCount = inscripciones.filter((i) => String(i.eventoId) === String(ev.id)).length;
                  const badgeClass =
                    ev.tipo === 'Conferencia' ? 'badge-conferencia' :
                    ev.tipo === 'Taller' ? 'badge-taller' : 'badge-seminario';

                  return (
                    <tr key={ev.id}>
                      <td><span className={`badge-pill ${badgeClass}`}>{ev.tipo}</span></td>
                      <td>
                        <div className="fw-semibold">{ev.titulo}</div>
                        <div className="small text-muted">Ponente: {ev.ponente}</div>
                      </td>
                      <td className="d-none d-md-table-cell small">
                        <div>{ev.fecha}</div>
                        <div className="text-muted">{ev.hora} hrs</div>
                      </td>
                      <td className="d-none d-lg-table-cell small">{ev.lugar}</td>
                      <td>
                        <span className="badge bg-light text-dark border">
                          {inscritosCount} / {ev.capacidad}
                        </span>
                      </td>
                      <td className="text-end text-nowrap">
                        <button
                          className="btn btn-sm btn-primary me-1"
                          onClick={() => handleInscribirRapido(ev)}
                          title="Inscribir participante"
                        >
                          <i className="bi bi-person-plus"></i> Inscribir
                        </button>
                        <button
                          className="btn btn-sm btn-light border me-1"
                          onClick={() => {
                            setEventoEditar(ev);
                            setModalVisible(true);
                          }}
                          title="Editar"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-light border text-danger"
                          onClick={() => handleEliminar(ev.id)}
                          title="Eliminar"
                        >
                          <i className="bi bi-trash"></i>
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

      <ModalEvento
        visible={modalVisible}
        eventoEditar={eventoEditar}
        onClose={() => setModalVisible(false)}
        onGuardar={handleGuardarEvento}
      />
    </div>
  );
}