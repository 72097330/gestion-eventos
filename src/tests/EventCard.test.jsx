
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
      <EventCard evento={eventoPrueba} onEliminar={() => {}} />
    );

    expect(screen.getByText("Congreso de Tecnología")).toBeInTheDocument();
    expect(screen.getByText("Conferencia")).toBeInTheDocument();
    expect(screen.getByText("Innovación y tendencias tecnológicas.")).toBeInTheDocument();
    expect(screen.getByText("15/12/2026")).toBeInTheDocument();
    expect(screen.getByText("Auditorio Principal")).toBeInTheDocument();
    expect(screen.getByText("45")).toBeInTheDocument();
  });

  test("debe ejecutar la función al eliminar un evento", async () => {
    const usuario = userEvent.setup();
    const funcionEliminar = jest.fn();

    render(
      <EventCard
        evento={eventoPrueba}
        onEliminar={funcionEliminar}
      />
    );

    await usuario.click(
      screen.getByRole("button", { name: "Eliminar evento" })
    );

    expect(funcionEliminar).toHaveBeenCalledWith(1);
  });
});
