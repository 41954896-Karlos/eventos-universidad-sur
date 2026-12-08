import { render, screen, fireEvent } from '@testing-library/react';
import ModalEvento from '../components/ModalEvento';
import Footer from '../components/Footer';

describe('Pruebas de Componentes de Interfaz (UI)', () => {
  test('El pie de página muestra la autoría de Carlos Quispe Pareja', () => {
    render(<Footer />);
    expect(screen.getByText(/Hecho por: Carlos Quispe Pareja/i)).toBeInTheDocument();
  });

  test('ModalEvento permite llenar datos y ejecutar onGuardar', () => {
    const onGuardarMock = jest.fn();

    render(
      <ModalEvento
        visible={true}
        eventoEditar={null}
        onClose={() => {}}
        onGuardar={onGuardarMock}
      />
    );

    fireEvent.change(screen.getByPlaceholderText(/Conferencia de Ingeniería/i), {
      target: { value: 'Seminario de Ciberseguridad' }
    });
    fireEvent.change(screen.getByPlaceholderText(/Christian Vega/i), {
      target: { value: 'Dr. Luis Gómez' }
    });
    fireEvent.change(screen.getByPlaceholderText(/Auditorio Principal/i), {
      target: { value: 'Sala 3' }
    });

    const inputFecha = document.querySelector('input[type="date"]');
    fireEvent.change(inputFecha, { target: { value: '2026-12-20' } });

    fireEvent.click(screen.getByText(/Guardar Evento/i));
    expect(onGuardarMock).toHaveBeenCalledTimes(1);
  });
});