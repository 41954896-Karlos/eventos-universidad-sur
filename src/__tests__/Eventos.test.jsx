import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import EventosPage from '../pages/EventosPage';
import { EventosService, ParticipantesService, InscripcionesService } from '../services/api';

jest.mock('../services/api');

const mockEventos = [
  {
    id: '1',
    titulo: 'Congreso de Inteligencia Artificial',
    tipo: 'Conferencia',
    fecha: '2026-12-15',
    hora: '09:00',
    lugar: 'Auditorio Principal',
    ponente: 'Dr. Fernando Ríos',
    capacidad: 100
  },
  {
    id: '2',
    titulo: 'Taller de Docker',
    tipo: 'Taller',
    fecha: '2026-12-18',
    hora: '15:00',
    lugar: 'Lab B-204',
    ponente: 'Ing. Christian Vega',
    capacidad: 40
  }
];

describe('Pruebas de Gestión de Eventos (EventosPage)', () => {
  beforeEach(() => {
    EventosService.listar.mockResolvedValue(mockEventos);
    ParticipantesService.listar.mockResolvedValue([
      { id: '101', codigo: 'U2026001', nombres: 'Carlos Quispe Pareja', rol: 'Estudiante' }
    ]);
    InscripcionesService.listar.mockResolvedValue([]);
  });

  test('Renderiza correctamente los eventos y tarjetas KPI', async () => {
    render(<EventosPage />);
    expect(await screen.findByText('Congreso de Inteligencia Artificial')).toBeInTheDocument();
    expect(screen.getByText('Taller de Docker')).toBeInTheDocument();
    expect(screen.getByText('Eventos Programados')).toBeInTheDocument();
  });

  test('Filtra eventos en tiempo real al escribir en el buscador', async () => {
    render(<EventosPage />);
    await screen.findByText('Congreso de Inteligencia Artificial');

    const inputBusqueda = screen.getByPlaceholderText(/Buscar evento o ponente/i);
    fireEvent.change(inputBusqueda, { target: { value: 'Docker' } });

    await waitFor(() => {
      expect(screen.getByText('Taller de Docker')).toBeInTheDocument();
      expect(screen.queryByText('Congreso de Inteligencia Artificial')).not.toBeInTheDocument();
    });
  });

  test('Abre el modal de registro al hacer clic en Nuevo Evento', async () => {
    render(<EventosPage />);
    await screen.findByText('Congreso de Inteligencia Artificial');

    fireEvent.click(screen.getByText(/Nuevo Evento/i));
    expect(screen.getByText('Registrar Nuevo Evento')).toBeInTheDocument();
  });
});