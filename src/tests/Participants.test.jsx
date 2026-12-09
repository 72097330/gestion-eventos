
import {
  render,
  screen,
  fireEvent,
  waitFor
} from "@testing-library/react";

import Participants from "../pages/Participants";

import {
  obtenerEventos,
  obtenerParticipantes,
  crearParticipante
} from "../services/api";

jest.mock("../services/api", () => ({
  obtenerEventos: jest.fn(),
  obtenerParticipantes: jest.fn(),
  crearParticipante: jest.fn()
}));

describe("Pruebas del componente Participants", () => {

  const eventosPrueba = [
    {
      id: 1,
      titulo: "Congreso de Tecnología",
      inscritos: 5
    },
    {
      id: 2,
      titulo: "Taller de Desarrollo Web",
      inscritos: 10
    }
  ];

  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();

    obtenerEventos.mockResolvedValue({
      data: eventosPrueba
    });

    obtenerParticipantes.mockResolvedValue({
      data: []
    });

    crearParticipante.mockResolvedValue({
      data: {
        id: 100,
        nombre: "Carlos Ramírez",
        correo: "carlos@gmail.com",
        evento: "Congreso de Tecnología",
        eventoId: 1
      }
    });

    window.alert = jest.fn();
  });

  test("debe mostrar correctamente el formulario", async () => {
    render(<Participants />);

    expect(
      screen.getByText("Gestión de Participantes")
    ).toBeInTheDocument();

    expect(
      await screen.findByPlaceholderText("Nombre del participante")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("correo@universidad.edu")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Registrar inscripción" })
    ).toBeInTheDocument();
  });

  test("debe mostrar un mensaje cuando no hay participantes", async () => {
    render(<Participants />);

    expect(
      await screen.findByText(
        "Todavía no hay participantes registrados."
      )
    ).toBeInTheDocument();
  });

  test("debe registrar un participante correctamente", async () => {
    obtenerParticipantes
      .mockResolvedValueOnce({ data: [] })
      .mockResolvedValueOnce({
        data: [
          {
            id: 100,
            nombre: "Carlos Ramírez",
            correo: "carlos@gmail.com",
            evento: "Congreso de Tecnología",
            eventoId: 1
          }
        ]
      });

    render(<Participants />);

    fireEvent.change(
      await screen.findByPlaceholderText("Nombre del participante"),
      { target: { value: "Carlos Ramírez" } }
    );

    fireEvent.change(
      screen.getByPlaceholderText("correo@universidad.edu"),
      { target: { value: "carlos@gmail.com" } }
    );

    fireEvent.change(
      screen.getByRole("combobox"),
      { target: { value: "1" } }
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Registrar inscripción" })
    );

    await waitFor(() => {
      expect(crearParticipante).toHaveBeenCalledWith({
        nombre: "Carlos Ramírez",
        correo: "carlos@gmail.com",
        evento: "Congreso de Tecnología",
        eventoId: 1
      });
    });

    expect(
      await screen.findByText("Carlos Ramírez")
    ).toBeInTheDocument();

    expect(window.alert).toHaveBeenCalledWith(
      "¡Participante registrado correctamente!"
    );
  });

  test("debe actualizar la cantidad de inscritos del evento", async () => {
    const eventosActualizados = [
      {
        ...eventosPrueba[0],
        inscritos: 6
      },
      eventosPrueba[1]
    ];

    obtenerEventos
      .mockResolvedValueOnce({ data: eventosPrueba })
      .mockResolvedValueOnce({ data: eventosActualizados });

    obtenerParticipantes
      .mockResolvedValueOnce({ data: [] })
      .mockResolvedValueOnce({
        data: [
          {
            id: 101,
            nombre: "Ana Torres",
            correo: "ana@gmail.com",
            evento: "Congreso de Tecnología",
            eventoId: 1
          }
        ]
      });

    crearParticipante.mockResolvedValue({
      data: {
        id: 101,
        nombre: "Ana Torres",
        correo: "ana@gmail.com",
        evento: "Congreso de Tecnología",
        eventoId: 1
      }
    });

    render(<Participants />);

    fireEvent.change(
      await screen.findByPlaceholderText("Nombre del participante"),
      { target: { value: "Ana Torres" } }
    );

    fireEvent.change(
      screen.getByPlaceholderText("correo@universidad.edu"),
      { target: { value: "ana@gmail.com" } }
    );

    fireEvent.change(
      screen.getByRole("combobox"),
      { target: { value: "1" } }
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Registrar inscripción" })
    );

    await waitFor(() => {
      expect(
        JSON.parse(localStorage.getItem("eventos"))[0].inscritos
      ).toBe(6);
    });

    expect(
      JSON.parse(localStorage.getItem("eventos"))[1].inscritos
    ).toBe(10);
  });

});
