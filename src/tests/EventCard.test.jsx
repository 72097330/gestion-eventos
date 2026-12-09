
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import EventCard from "../components/EventCard";

describe("Pruebas del componente EventCard", () => {
  const eventoPrueba = {
    id: 1,
    titulo: "Congreso de Tecnología",
    tipo: "Conferencia",
    descripcion: "Innovación y tendencias tecnológicas.",
    fecha: "15/12/2026",
    lugar: "Auditorio Principal",
    inscritos: 45,
  };

  test("debe mostrar correctamente la información del evento", () => {
    render(
      <MemoryRouter>
        <EventCard evento={eventoPrueba} onEliminar={() => {}} />
      </MemoryRouter>
    );

    expect(screen.getByText("Congreso de Tecnología")).toBeInTheDocument();
    expect(screen.getByText("Conferencia")).toBeInTheDocument();
    expect(screen.getByText("Innovación y tendencias tecnológicas.")).toBeInTheDocument();
    expect(screen.getByText("15/12/2026")).toBeInTheDocument();
    expect(screen.getByText("Auditorio Principal")).toBeInTheDocument();
    expect(screen.getByText("45")).toBeInTheDocument();
  });

  test("debe mostrar el enlace para editar el evento", () => {
    render(
      <MemoryRouter>
        <EventCard evento={eventoPrueba} onEliminar={() => {}} />
      </MemoryRouter>
    );

    const enlaceEditar = screen.getByRole("link", {
      name: "Editar"
    });

    expect(enlaceEditar).toHaveAttribute("href", "/editar-evento/1");
  });

  test("debe ejecutar la función al eliminar un evento", async () => {
    const usuario = userEvent.setup();
    const funcionEliminar = jest.fn();

    render(
      <MemoryRouter>
        <EventCard
          evento={eventoPrueba}
          onEliminar={funcionEliminar}
        />
      </MemoryRouter>
    );

    await usuario.click(
      screen.getByRole("button", { name: "Eliminar evento" })
    );

    expect(funcionEliminar).toHaveBeenCalledWith(1);
  });
});
