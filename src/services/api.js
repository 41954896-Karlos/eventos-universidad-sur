import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 1500
});

const INITIAL_DATA = {
  eventos: [
    {
      id: '1',
      titulo: 'Congreso Internacional de Inteligencia Artificial',
      tipo: 'Conferencia',
      fecha: '2026-12-15',
      hora: '09:00',
      lugar: 'Auditorio Principal - Campus Sur',
      ponente: 'Dr. Fernando Ríos',
      capacidad: 120
    },
    {
      id: '2',
      titulo: 'Taller Práctico de React y Arquitectura Frontend',
      tipo: 'Taller',
      fecha: '2026-12-18',
      hora: '15:00',
      lugar: 'Laboratorio de Cómputo B-204',
      ponente: 'Ing. Christian Vega',
      capacidad: 40
    },
    {
      id: '3',
      titulo: 'Seminario de Investigación Científica Universitaria',
      tipo: 'Seminario',
      fecha: '2026-12-22',
      hora: '11:00',
      lugar: 'Sala de Conferencias 2',
      ponente: 'Dra. Elena Paredes',
      capacidad: 80
    }
  ],
  participantes: [
    { id: '101', codigo: 'U2026001', nombres: 'Carlos Quispe Pareja', email: 'cquispe@unsur.edu.pe', rol: 'Estudiante', carrera: 'Ingeniería de Sistemas' },
    { id: '102', codigo: 'D2026014', nombres: 'María Fernanda Torres', email: 'mtorres@unsur.edu.pe', rol: 'Docente', carrera: 'Ingeniería de Sistemas' },
    { id: '103', codigo: 'U2026002', nombres: 'Valeria Mendoza Soto', email: 'vmendoza@unsur.edu.pe', rol: 'Estudiante', carrera: 'Arquitectura' }
  ],
  inscripciones: [
    { id: '501', eventoId: '1', participanteId: '101', fechaInscripcion: '2026-12-07' },
    { id: '502', eventoId: '2', participanteId: '102', fechaInscripcion: '2026-12-07' }
  ]
};

function getLocal(key) {
  const saved = localStorage.getItem(`unsur_${key}`);
  if (!saved) {
    localStorage.setItem(`unsur_${key}`, JSON.stringify(INITIAL_DATA[key]));
    return INITIAL_DATA[key];
  }
  return JSON.parse(saved);
}

function setLocal(key, data) {
  localStorage.setItem(`unsur_${key}`, JSON.stringify(data));
}

export const EventosService = {
  listar: async () => {
    try {
      const res = await api.get('/eventos');
      return res.data;
    } catch {
      return getLocal('eventos');
    }
  },
  crear: async (evento) => {
    const nuevo = { ...evento, id: String(Date.now()) };
    try {
      await api.post('/eventos', nuevo);
    } catch {
      const lista = getLocal('eventos');
      setLocal('eventos', [nuevo, ...lista]);
    }
    return nuevo;
  },
  actualizar: async (id, evento) => {
    try {
      await api.put(`/eventos/${id}`, evento);
    } catch {
      const lista = getLocal('eventos').map((e) => (String(e.id) === String(id) ? { ...evento, id } : e));
      setLocal('eventos', lista);
    }
  },
  eliminar: async (id) => {
    try {
      await api.delete(`/eventos/${id}`);
    } catch {
      const lista = getLocal('eventos').filter((e) => String(e.id) !== String(id));
      setLocal('eventos', lista);
    }
  }
};

export const ParticipantesService = {
  listar: async () => {
    try {
      const res = await api.get('/participantes');
      return res.data;
    } catch {
      return getLocal('participantes');
    }
  },
  crear: async (participante) => {
    const nuevo = { ...participante, id: String(Date.now()) };
    try {
      await api.post('/participantes', nuevo);
    } catch {
      const lista = getLocal('participantes');
      setLocal('participantes', [nuevo, ...lista]);
    }
    return nuevo;
  },
  eliminar: async (id) => {
    try {
      await api.delete(`/participantes/${id}`);
    } catch {
      const lista = getLocal('participantes').filter((p) => String(p.id) !== String(id));
      setLocal('participantes', lista);
    }
  }
};

export const InscripcionesService = {
  listar: async () => {
    try {
      const res = await api.get('/inscripciones');
      return res.data;
    } catch {
      return getLocal('inscripciones');
    }
  },
  inscribir: async (ins) => {
    const nueva = { ...ins, id: String(Date.now()) };
    try {
      await api.post('/inscripciones', nueva);
    } catch {
      const lista = getLocal('inscripciones');
      setLocal('inscripciones', [nueva, ...lista]);
    }
    return nueva;
  },
  cancelar: async (id) => {
    try {
      await api.delete(`/inscripciones/${id}`);
    } catch {
      const lista = getLocal('inscripciones').filter((i) => String(i.id) !== String(id));
      setLocal('inscripciones', lista);
    }
  }
};