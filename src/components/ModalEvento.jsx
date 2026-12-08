import { useEffect, useState } from 'react';

const VACIO = {
  titulo: '',
  tipo: 'Conferencia',
  fecha: '',
  hora: '09:00',
  lugar: '',
  ponente: '',
  capacidad: 60
};

export default function ModalEvento({ visible, eventoEditar, onClose, onGuardar }) {
  const [form, setForm] = useState(VACIO);

  useEffect(() => {
    setForm(eventoEditar ? eventoEditar : VACIO);
  }, [eventoEditar, visible]);

  if (!visible) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar({ ...form, capacidad: Number(form.capacidad) });
  };

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow" style={{ borderRadius: '16px' }}>
          <div className="modal-header border-bottom px-4 py-3">
            <h5 className="modal-title fw-bold h6">
              {eventoEditar ? 'Editar Evento Académico' : 'Registrar Nuevo Evento'}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body p-4">
              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label small fw-semibold">Título del Evento</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej. Conferencia de Ingeniería de Software"
                    value={form.titulo}
                    onChange={(e) => setForm({ ...form, titulo: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Categoría</label>
                  <select
                    className="form-select"
                    value={form.tipo}
                    onChange={(e) => setForm({ ...form, tipo: e.target.value })}
                  >
                    <option value="Conferencia">Conferencia</option>
                    <option value="Taller">Taller</option>
                    <option value="Seminario">Seminario</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Capacidad de Cupos</label>
                  <input
                    type="number"
                    className="form-control"
                    min="5"
                    max="500"
                    value={form.capacidad}
                    onChange={(e) => setForm({ ...form, capacidad: e.target.value })}
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold">Ponente / Expositor</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej. Ing. Christian Vega"
                    value={form.ponente}
                    onChange={(e) => setForm({ ...form, ponente: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Fecha</label>
                  <input
                    type="date"
                    className="form-control"
                    value={form.fecha}
                    onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Hora</label>
                  <input
                    type="time"
                    className="form-control"
                    value={form.hora}
                    onChange={(e) => setForm({ ...form, hora: e.target.value })}
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-semibold">Lugar / Ambiente</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej. Auditorio Principal"
                    value={form.lugar}
                    onChange={(e) => setForm({ ...form, lugar: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer border-top px-4 py-3">
              <button type="button" className="btn btn-light" onClick={onClose}>Cancelar</button>
              <button type="submit" className="btn btn-primary-unsur">Guardar Evento</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}