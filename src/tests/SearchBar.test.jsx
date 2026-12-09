
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "../components/SearchBar";

describe("Pruebas del componente SearchBar", () => {

  test("debe mostrar el campo de búsqueda", () => {
    render(
      <SearchBar
        busqueda=""
        setBusqueda={() => {}}
      />
    );

    expect(
      screen.getByPlaceholderText("Buscar eventos universitarios...")
    ).toBeInTheDocument();
  });

  test("debe actualizar el texto de búsqueda al escribir", async () => {
    const usuario = userEvent.setup();
    const funcionBusqueda = jest.fn();

    render(
      <SearchBar
        busqueda=""
        setBusqueda={funcionBusqueda}
      />
    );

    const campoBusqueda = screen.getByPlaceholderText(
      "Buscar eventos universitarios..."
    );

    await usuario.type(campoBusqueda, "Congreso");

    expect(funcionBusqueda).toHaveBeenLastCalledWith("o");
    expect(funcionBusqueda).toHaveBeenCalledTimes(8);
  });

});
