
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import EventForm from "../pages/EventForm";
import { crearEvento } from "../services/api";

const mockNavegar = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavegar
}));

jest.mock("../services/api", () => ({
  crearEvento: jest.fn()
}));

describe("Pruebas del formulario EventForm", () => {

  beforeEach(() => {
    localStorage.clear();
    mockNavegar.mockClear();
    jest.clearAllMocks();
    window.alert = jest.fn();

    crearEvento.mockResolvedValue({
      data: {
        id: 123,
        titulo: "Congreso de Ingeniería",
        tipo: "Conferencia",
        descripcion: "Evento académico de ingeniería.",
        fecha: "2026-12-20",
        lugar: "Auditorio Central",
        inscritos: 0
      }
    });
  });

  test("debe mostrar correctamente el formulario", () => {
    render(<EventForm />);

    expect(
      screen.getByText("Registrar nuevo evento")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Ej. Congreso de Tecnología")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Registrar evento" })
    ).toBeInTheDocument();
  });

  test("debe registrar un evento y guardarlo en localStorage", async () => {
    const { container } = render(<EventForm />);

    fireEvent.change(
      screen.getByPlaceholderText("Ej. Congreso de Tecnología"),
      { target: { value: "Congreso de Ingeniería" } }
    );

    fireEvent.change(
      screen.getByPlaceholderText("Describe el evento..."),
      { target: { value: "Evento académico de ingeniería." } }
    );

    fireEvent.change(
      container.querySelector('input[name="fecha"]'),
      { target: { value: "2026-12-20" } }
    );

    fireEvent.change(
      screen.getByPlaceholderText("Ej. Auditorio Principal"),
      { target: { value: "Auditorio Central" } }
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Registrar evento" })
    );

    await waitFor(() => {
      expect(crearEvento).toHaveBeenCalledWith({
        titulo: "Congreso de Ingeniería",
        tipo: "Conferencia",
        descripcion: "Evento académico de ingeniería.",
        fecha: "2026-12-20",
        lugar: "Auditorio Central",
        inscritos: 0
      });
    });

    await waitFor(() => {
      const eventosGuardados = JSON.parse(
        localStorage.getItem("eventos")
      );

      expect(eventosGuardados).toHaveLength(1);
      expect(eventosGuardados[0].titulo).toBe("Congreso de Ingeniería");
      expect(eventosGuardados[0].tipo).toBe("Conferencia");
      expect(eventosGuardados[0].inscritos).toBe(0);

      expect(window.alert).toHaveBeenCalled();
      expect(mockNavegar).toHaveBeenCalledWith("/eventos");
    });
  });

  test("debe redirigir al presionar Cancelar", () => {
    render(<EventForm />);

    fireEvent.click(
      screen.getByRole("button", { name: "Cancelar" })
    );

    expect(mockNavegar).toHaveBeenCalledWith("/eventos");
  });

});
