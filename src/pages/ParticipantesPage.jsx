import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { ParticipantesService } from '../services/api';

export default function ParticipantesPage() {
  const [participantes, setParticipantes] = useState([]);
  const [form, setForm] = useState({
    codigo: '',
    nombres: '',
    email: '',
    rol: 'Estudiante',
    carrera: 'Ingeniería de Sistemas'
  });

  const cargar = async () => {
    setParticipantes(await ParticipantesService.listar());
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleGuardar = async (e) => {
    e.preventDefault();
    await ParticipantesService.crear(form);
    setForm({ codigo: '', nombres: '', email: '', rol: 'Estudiante', carrera: 'Ingeniería de Sistemas' });
    cargar();
    Swal.fire({ icon: 'success', title: 'Participante registrado', timer: 1200, showConfirmButton: false });
  };

  const handleEliminar = async (id) => {
    await ParticipantesService.eliminar(id);
    cargar();
  };

  return (
    <div className="container my-4">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card-minimal p-4">
            <h2 className="h6 fw-bold text-primary mb-3">Registrar Participante</h2>
            <form onSubmit={handleGuardar} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label small fw-semibold">Código Universitario / Docente</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. U2026015"
                  value={form.codigo}
                  onChange={(e) => setForm({ ...form, codigo: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="form-label small fw-semibold">Nombres Completos</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nombre y apellidos"
                  value={form.nombres}
                  onChange={(e) => setForm({ ...form, nombres: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="form-label small fw-semibold">Correo Institucional</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="usuario@unsur.edu.pe"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="form-label small fw-semibold">Rol</label>
                <select
                  className="form-select"
                  value={form.rol}
                  onChange={(e) => setForm({ ...form, rol: e.target.value })}
                >
                  <option value="Estudiante">Estudiante</option>
                  <option value="Docente">Docente</option>
                </select>
              </div>
              <div>
                <label className="form-label small fw-semibold">Carrera / Facultad</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.carrera}
                  onChange={(e) => setForm({ ...form, carrera: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary-unsur">Guardar Participante</button>
            </form>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card-minimal overflow-hidden">
            <div className="p-4 border-bottom">
              <h2 className="h6 fw-bold mb-0">Directorio de Participantes ({participantes.length})</h2>
            </div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Participante</th>
                    <th>Rol</th>
                    <th>Carrera</th>
                    <th className="text-end">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {participantes.map((p) => (
                    <tr key={p.id}>
                      <td className="fw-semibold text-primary">{p.codigo}</td>
                      <td>
                        <div className="fw-semibold">{p.nombres}</div>
                        <small className="text-muted">{p.email}</small>
                      </td>
                      <td><span className="badge bg-light text-dark border">{p.rol}</span></td>
                      <td className="small">{p.carrera}</td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-light border text-danger" onClick={() => handleEliminar(p.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}