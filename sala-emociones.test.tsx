import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MapaCorporal } from "@/components/sala/MapaCorporal";
import { Ruleta } from "@/components/sala/Ruleta";
import { Tarjetas } from "@/components/sala/Tarjetas";
import { colorPorZona, faltantes, type Registro } from "@/lib/mapaCorporal";

afterEach(cleanup);
const boton = (nombre: string) => screen.getByRole("button", { name: nombre });
const agregar = () => boton("Agregar al registro");

function llenar(emocion: string, color: string, sensacion: string, zona: string, intensidad: number) {
  fireEvent.click(boton(emocion));
  fireEvent.click(boton(color));
  fireEvent.click(boton(sensacion));
  fireEvent.click(boton(zona));
  fireEvent.click(boton(`Intensidad ${intensidad}`));
  fireEvent.click(agregar());
}

describe("Mapa corporal", () => {
  it("las emociones son solo palabras y el color se elige aparte", () => {
    render(<MapaCorporal edad="ninos" />);
    expect(screen.queryAllByRole("img")).toHaveLength(0);
    fireEvent.click(boton("Miedo"));
    expect(screen.getByText("Todavía no eliges un color.")).toBeInTheDocument();
  });

  it("no deja agregar hasta completar emoción, color, sensación y zona", () => {
    render(<MapaCorporal edad="ninos" />);
    expect(agregar()).toBeDisabled();
    expect(screen.getByText(/Falta elegir: una emoción, un color, cómo se siente, dónde/)).toBeInTheDocument();
    fireEvent.click(boton("Miedo")); fireEvent.click(boton("Naranjo")); fireEvent.click(boton("Frío"));
    expect(agregar()).toBeDisabled();
    fireEvent.click(boton("Brazo izquierdo"));
    expect(agregar()).toBeEnabled();
  });

  it("agrega un registro con emoción, color, sensación, zona e intensidad, y limpia el formulario", () => {
    render(<MapaCorporal edad="ninos" />);
    llenar("Miedo", "Naranjo", "Frío", "Brazo izquierdo", 7);
    const fila = screen.getByText("Miedo", { selector: "b" }).closest("li")!;
    expect(within(fila).getByText(/Naranjo/)).toBeInTheDocument();
    expect(screen.getByText("Frío · Brazo izquierdo · Intensidad 7")).toBeInTheDocument();
    expect(agregar()).toBeDisabled();
    // la zona queda pintada con el color elegido
    expect([...boton("Brazo izquierdo").querySelectorAll("rect")].at(-1)!.getAttribute("fill")).toBe("var(--ink-4)");
  });

  it("permite varios registros, varias zonas y una sensación escrita libremente", () => {
    render(<MapaCorporal edad="adolescentes" />);
    llenar("Miedo", "Naranjo", "Frío", "Brazo izquierdo", 7);
    fireEvent.click(boton("Tristeza")); fireEvent.click(boton("Azul"));
    fireEvent.click(boton("Otra…"));
    fireEvent.change(screen.getByPlaceholderText("Escribe cómo se siente"), { target: { value: "Burbujeante" } });
    fireEvent.click(boton("Pecho")); fireEvent.click(boton("Guata"));
    fireEvent.click(agregar());
    expect(screen.getByText("Burbujeante · Pecho, Guata · Intensidad 5")).toBeInTheDocument();
    expect(screen.getByText("Frío · Brazo izquierdo · Intensidad 7")).toBeInTheDocument();
  });

  it("edita un registro y lo actualiza sin duplicarlo", () => {
    render(<MapaCorporal edad="ninos" />);
    llenar("Miedo", "Naranjo", "Frío", "Brazo izquierdo", 7);
    fireEvent.click(boton("Editar Miedo"));
    expect(boton("Guardar cambios")).toBeEnabled();
    fireEvent.click(boton("Intensidad 3"));
    fireEvent.click(boton("Calor"));
    fireEvent.click(boton("Guardar cambios"));
    expect(screen.getByText("Calor · Brazo izquierdo · Intensidad 3")).toBeInTheDocument();
    expect(screen.queryByText("Frío · Brazo izquierdo · Intensidad 7")).toBeNull();
    expect(screen.getAllByRole("button", { name: /^Editar / })).toHaveLength(1);
  });

  it("elimina un registro y la zona deja de estar pintada", () => {
    render(<MapaCorporal edad="ninos" />);
    llenar("Miedo", "Naranjo", "Frío", "Brazo izquierdo", 7);
    llenar("Alegría", "Amarillo", "Suave", "Cabeza", 4);
    fireEvent.click(boton("Eliminar Miedo"));
    expect(screen.queryByText("Frío · Brazo izquierdo · Intensidad 7")).toBeNull();
    expect(screen.getByText("Suave · Cabeza · Intensidad 4")).toBeInTheDocument();
    expect([...boton("Brazo izquierdo").querySelectorAll("rect")].at(-1)!.getAttribute("fill")).toBe("var(--card)");
  });

  it("la lógica de registros funciona", () => {
    expect(faltantes({ emocion: null, color: null, sensacion: " ", zonas: [] })).toHaveLength(4);
    expect(faltantes({ emocion: "miedo", color: "rojo", sensacion: "Frío", zonas: ["cabeza"] })).toEqual([]);
    const r = (id: string, color: Registro["color"], zonas: string[]): Registro => ({ id, emocion: "miedo", color, sensacion: "x", zonas, intensidad: 5 });
    expect(colorPorZona([r("1", "rojo", ["cabeza", "pecho"]), r("2", "azul", ["pecho"])])).toEqual({ cabeza: "rojo", pecho: "azul" });
  });
});

describe("Ruleta", () => {
  it("las caras se centran con un solo mecanismo (sin clases -translate que las desplacen doble)", () => {
    const { container } = render(<Ruleta rol="Psicóloga" edad="ninos" />);
    const caras = [...container.querySelectorAll<HTMLElement>("[style*='translate(-50%,-50%)']")];
    expect(caras).toHaveLength(9);
    for (const c of caras) expect(c.className).not.toMatch(/translate/);
  });
});

describe("Tarjetas de emociones", () => {
  const abrir = (nombre: string) => fireEvent.click(screen.getAllByRole("button").find((b) => b.textContent?.includes(nombre))!);

  it("para niños explica con la voz del personaje y un dibujo, sin la frase 'idea orientativa'", () => {
    const { container } = render(<Tarjetas rol="Psicóloga" edad="ninos" />);
    abrir("Tristeza");
    expect(screen.getByText(/Hola, soy la Tristeza/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Dibujo de Tristeza" })).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/orientativa|cada persona puede sentirla/i);
  });

  it("para adolescentes muestra la definición sobria, sin la frase 'idea orientativa'", () => {
    const { container } = render(<Tarjetas rol="Psicóloga" edad="adolescentes" />);
    abrir("Enojo");
    expect(screen.getByText(/Es una emoción que aparece cuando algo nos molesta/)).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: "Dibujo de Enojo" })).toBeNull();
    expect(container.textContent).not.toMatch(/orientativa|cada persona puede sentirla/i);
  });
});
