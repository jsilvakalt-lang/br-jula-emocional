import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { existsSync, readFileSync, statSync } from "node:fs";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { EmotionFace, precargarIlustraciones } from "@/components/app/EmotionFace";
import { EmotionScene } from "@/components/app/EmotionScene";
import { Diario } from "@/components/sala/Diario";
import { LoQuePasa } from "@/components/sala/LoQuePasa";
import { MapaCorporal } from "@/components/sala/MapaCorporal";
import { Memoria } from "@/components/sala/Memoria";
import { Ruleta } from "@/components/sala/Ruleta";
import { Tarjetas } from "@/components/sala/Tarjetas";
import { Termometro } from "@/components/sala/Termometro";
import { emociones } from "@/lib/emociones";
import { alternarSensacion, coloresUsados, faltantes, type Marca } from "@/lib/mapaCorporal";

// jsdom no trae eventos de puntero ni geometría SVG: se simulan para poder "pintar" en las pruebas.
beforeAll(() => {
  (window as unknown as { PointerEvent: unknown }).PointerEvent = class extends MouseEvent {
    pointerId: number;
    constructor(type: string, init: PointerEventInit = {}) { super(type, init); this.pointerId = init.pointerId ?? 1; }
  };
  Element.prototype.setPointerCapture = () => {};
  (SVGSVGElement.prototype as unknown as { createSVGPoint: () => unknown }).createSVGPoint = () => ({ x: 0, y: 0, matrixTransform() { return { x: (this as { x: number }).x, y: (this as { y: number }).y }; } });
  (SVGSVGElement.prototype as unknown as { getScreenCTM: () => unknown }).getScreenCTM = () => ({ inverse: () => ({}) });
});
afterEach(cleanup);

const boton = (nombre: string) => screen.getByRole("button", { name: nombre });
const agregar = () => boton("Agregar al registro");
const figura = () => screen.getByRole("img", { name: /Figura humana/ });
const marcasEnFigura = () => figura().querySelectorAll("g[clip-path] > *").length;
const pintar = (x = 100, y = 100) => {
  fireEvent.pointerDown(figura(), { clientX: x, clientY: y, pointerId: 1 });
  fireEvent.pointerMove(figura(), { clientX: x + 20, clientY: y + 20, pointerId: 1 });
  fireEvent.pointerUp(figura(), { pointerId: 1 });
};
function registrar(emocion: string, color: string, sensaciones: string[], intensidad: number) {
  fireEvent.click(boton(emocion));
  fireEvent.click(boton(color));
  for (const s of sensaciones) fireEvent.click(boton(s));
  pintar();
  fireEvent.click(boton(`Intensidad ${intensidad}`));
  fireEvent.click(agregar());
}

describe("Mapa corporal", () => {
  it("las emociones son solo palabras y el color se elige aparte", () => {
    render(<MapaCorporal edad="ninos" />);
    for (const e of emociones) expect(boton(e.nombre).querySelector("svg")).toBeNull();
    fireEvent.click(boton("Miedo"));
    expect(screen.getByText("Todavía no eliges un color.")).toBeInTheDocument();
  });

  it("se pueden elegir varias sensaciones, quitarlas y escribir otras", () => {
    render(<MapaCorporal edad="ninos" />);
    for (const s of ["Frío", "Pinchudo", "Peso"]) fireEvent.click(boton(s));
    for (const s of ["Frío", "Pinchudo", "Peso"]) expect(boton(s)).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(boton("Peso"));
    expect(boton("Peso")).toHaveAttribute("aria-pressed", "false");
    expect(boton("Frío")).toHaveAttribute("aria-pressed", "true");
    fireEvent.change(screen.getByPlaceholderText("Escribe cómo se siente"), { target: { value: "Burbujeante" } });
    fireEvent.click(boton("Agregar"));
    expect(boton("Quitar Burbujeante")).toBeInTheDocument();
    fireEvent.click(boton("Quitar Burbujeante"));
    expect(screen.queryByRole("button", { name: "Quitar Burbujeante" })).toBeNull();
  });

  it("no se puede pintar sin elegir un color", () => {
    render(<MapaCorporal edad="ninos" />);
    pintar();
    expect(marcasEnFigura()).toBe(0);
    expect(screen.getByText("Elige un color para poder pintar.")).toBeInTheDocument();
  });

  it("no deja agregar hasta tener emoción, sensación y pintura", () => {
    render(<MapaCorporal edad="ninos" />);
    expect(agregar()).toBeDisabled();
    expect(screen.getByText("Falta: una emoción, cómo se siente, pintar en la figura.")).toBeInTheDocument();
    fireEvent.click(boton("Miedo")); fireEvent.click(boton("Naranjo")); fireEvent.click(boton("Frío"));
    expect(agregar()).toBeDisabled();
    pintar();
    expect(marcasEnFigura()).toBe(1);
    expect(agregar()).toBeEnabled();
  });

  it("al agregar un registro, muestra emoción, color, sensaciones e intensidad (sin lugar del cuerpo) y reinicia todo", () => {
    render(<MapaCorporal edad="ninos" />);
    registrar("Miedo", "Naranjo", ["Frío", "Pinchudo"], 7);
    const fila = screen.getByText("Miedo", { selector: "b" }).closest("li")!;
    expect(within(fila).getByText(/Naranjo/)).toBeInTheDocument();
    expect(within(fila).getByText("Frío, Pinchudo · Intensidad 7")).toBeInTheDocument();
    expect(fila.textContent).not.toMatch(/Brazo|Pierna|Cabeza|Pecho|Guata|Pie\b/);
    // la miniatura conserva lo pintado
    expect(within(fila).getByRole("img", { name: "Lo que se pintó en la figura" }).querySelector("polyline")).not.toBeNull();
    // todo queda en blanco para el siguiente registro
    expect(marcasEnFigura()).toBe(0);
    expect(boton("Miedo")).toHaveAttribute("aria-pressed", "false");
    expect(boton("Naranjo")).toHaveAttribute("aria-pressed", "false");
    expect(boton("Frío")).toHaveAttribute("aria-pressed", "false");
    expect(boton("Pinchudo")).toHaveAttribute("aria-pressed", "false");
    expect(boton("Intensidad 5")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Todavía no eliges un color.")).toBeInTheDocument();
    expect(agregar()).toBeDisabled();
  });

  it("permite varios registros, cada uno con su propia pintura", () => {
    render(<MapaCorporal edad="adolescentes" />);
    registrar("Miedo", "Naranjo", ["Frío"], 7);
    registrar("Tristeza", "Azul", ["Peso", "Presión", "Vacío"], 4);
    expect(screen.getAllByRole("img", { name: "Lo que se pintó en la figura" })).toHaveLength(2);
    expect(screen.getByText("Peso, Presión, Vacío · Intensidad 4")).toBeInTheDocument();
    expect(screen.getByText("Frío · Intensidad 7")).toBeInTheDocument();
  });

  it("edita un registro: recupera su pintura y lo actualiza sin duplicarlo", () => {
    render(<MapaCorporal edad="ninos" />);
    registrar("Miedo", "Naranjo", ["Frío"], 7);
    fireEvent.click(boton("Editar Miedo"));
    expect(marcasEnFigura()).toBe(1);
    expect(boton("Frío")).toHaveAttribute("aria-pressed", "true");
    expect(boton("Intensidad 7")).toHaveAttribute("aria-pressed", "true");
    pintar(60, 200);
    fireEvent.click(boton("Calor"));
    fireEvent.click(boton("Intensidad 3"));
    fireEvent.click(boton("Guardar cambios"));
    expect(screen.getByText("Frío, Calor · Intensidad 3")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^Editar / })).toHaveLength(1);
    expect(marcasEnFigura()).toBe(0);
  });

  it("elimina un registro", () => {
    render(<MapaCorporal edad="ninos" />);
    registrar("Miedo", "Naranjo", ["Frío"], 7);
    registrar("Alegría", "Amarillo", ["Suave"], 4);
    fireEvent.click(boton("Eliminar Miedo"));
    expect(screen.queryByText("Frío · Intensidad 7")).toBeNull();
    expect(screen.getByText("Suave · Intensidad 4")).toBeInTheDocument();
  });

  it("deshacer y borrar quitan pinturas", () => {
    render(<MapaCorporal edad="ninos" />);
    fireEvent.click(boton("Rojo"));
    pintar(100, 100); pintar(50, 250);
    expect(marcasEnFigura()).toBe(2);
    fireEvent.click(boton("Deshacer última pintura"));
    expect(marcasEnFigura()).toBe(1);
    fireEvent.click(boton("Borrar"));
    fireEvent.pointerDown(figura(), { clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(figura(), { pointerId: 1 });
    expect(marcasEnFigura()).toBe(0);
  });

  it("la lógica de registros funciona", () => {
    const m: Marca = { color: "rojo", grosor: 10, pts: [[1, 1]] };
    expect(faltantes({ emocion: null, sensaciones: [], marcas: [] })).toHaveLength(3);
    expect(faltantes({ emocion: "miedo", sensaciones: ["Frío"], marcas: [m] })).toEqual([]);
    expect(coloresUsados([m, { ...m, color: "azul" }, m])).toEqual(["rojo", "azul"]);
    expect(alternarSensacion(["Frío"], "Calor")).toEqual(["Frío", "Calor"]);
    expect(alternarSensacion(["Frío", "Calor"], "Frío")).toEqual(["Calor"]);
  });
});

describe("Emociones en todas las actividades", () => {
  const nuevas = ["Nervios", "Asco", "Envidia", "Orgullo"];

  it("hay 12 emociones, sin Ansiedad", () => {
    expect(emociones).toHaveLength(12);
    expect(emociones.map((e) => e.nombre)).not.toContain("Ansiedad");
  });

  it("cada emoción muestra su ilustración, la misma para niños y adolescentes", () => {
    for (const e of emociones) {
      for (const sobrio of [false, true]) {
        const { unmount } = render(<EmotionFace id={e.id} sobrio={sobrio} />);
        expect(screen.getByRole("img", { name: e.nombre })).toHaveAttribute("src", `/emocion-${e.id}.png`);
        unmount();
      }
    }
  });

  it("existe el archivo de ilustración de cada emoción en la carpeta public", () => {
    for (const e of emociones) expect(existsSync(`public/emocion-${e.id}.png`), `falta public/emocion-${e.id}.png`).toBe(true);
  });

  it("las ilustraciones son livianas (menos de 30 KB cada una) para que carguen rápido", () => {
    for (const e of emociones) expect(statSync(`public/emocion-${e.id}.png`).size, `public/emocion-${e.id}.png pesa demasiado`).toBeLessThan(30 * 1024);
  });

  it("las 12 ilustraciones se precargan de una vez", () => {
    const pedidas: string[] = [];
    const Original = window.Image;
    window.Image = class { set src(v: string) { pedidas.push(v); } } as unknown as typeof Image;
    try { precargarIlustraciones(true); } finally { window.Image = Original; }
    expect(pedidas.sort()).toEqual(emociones.map((e) => `/emocion-${e.id}.png`).sort());
  });

  it("cada emoción tiene su tono suave definido en el diseño (para el fondo de las tarjetas)", () => {
    const css = readFileSync("src/styles.css", "utf8");
    for (const e of emociones) {
      expect(e.suave).toBe(`bg-emo-${e.id}-soft`);
      expect(css).toContain(`--color-emo-${e.id}-soft:`);
    }
  });

  it("los textos no usan diminutivos", () => {
    for (const e of emociones) expect(`${e.definicion} ${e.mensajeNinos}`).not.toMatch(/\b\w{3,}it[oa]s?\b/i);
  });

  it("los dibujos de luna, fantasma y regalo no tienen estrellas, rayas ni brillos alrededor", () => {
    const formas = (id: Parameters<typeof EmotionScene>[0]["id"]) => { const r = render(<EmotionScene id={id} />); const n = { path: r.container.querySelectorAll("path").length, line: r.container.querySelectorAll("line").length }; r.unmount(); return n; };
    expect(formas("calma")).toEqual({ path: 1, line: 0 });
    expect(formas("miedo")).toEqual({ path: 1, line: 0 });
    expect(formas("sorpresa")).toEqual({ path: 0, line: 0 });
  });

  it("todas las emociones tienen dibujo", () => {
    for (const e of emociones) { const { unmount } = render(<EmotionScene id={e.id} />); expect(screen.getByRole("img", { name: `Dibujo de ${e.nombre}` })).toBeInTheDocument(); unmount(); }
  });

  it("las tarjetas muestran las 12, sin registro de tarjetas abiertas", () => {
    const { container } = render(<Tarjetas rol="Psicóloga" edad="ninos" />);
    for (const n of nuevas) expect(container.textContent).toContain(n);
    fireEvent.click(screen.getAllByRole("button").find((b) => b.textContent?.includes("Asco"))!);
    expect(container.textContent).not.toMatch(/Tarjetas abiertas|Toca una tarjeta para ampliarla/);
    expect(screen.getByText(/Soy el Asco/)).toBeInTheDocument();
  });

  it("las tarjetas usan el tono suave de cada color, para niños y adolescentes", () => {
    for (const edad of ["ninos", "adolescentes"] as const) {
      const { unmount } = render(<Tarjetas rol="Psicóloga" edad={edad} />);
      for (const e of emociones) expect(screen.getAllByRole("button").find((b) => b.textContent?.includes(e.nombre))!.className).toContain(e.suave);
      unmount();
    }
  });

  it("para niños explica con la voz del personaje y un dibujo; para adolescentes, con la definición sobria", () => {
    const k = render(<Tarjetas rol="Psicóloga" edad="ninos" />);
    fireEvent.click(screen.getAllByRole("button").find((b) => b.textContent?.includes("Tristeza"))!);
    expect(screen.getByText(/Hola, soy la Tristeza/)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Dibujo de Tristeza" })).toBeInTheDocument();
    expect(k.container.textContent).not.toMatch(/orientativa|cada persona puede sentirla/i);
    k.unmount();
    const t = render(<Tarjetas rol="Psicóloga" edad="adolescentes" />);
    fireEvent.click(screen.getAllByRole("button").find((b) => b.textContent?.includes("Enojo"))!);
    expect(screen.getByText(/Es una emoción que aparece cuando algo nos molesta/)).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: "Dibujo de Enojo" })).toBeNull();
    expect(t.container.textContent).not.toMatch(/orientativa|cada persona puede sentirla/i);
  });

  it("la ruleta tiene las 12 caras bien centradas (sin clases -translate que las desplacen doble)", () => {
    const { container } = render(<Ruleta rol="Psicóloga" edad="ninos" />);
    const caras = [...container.querySelectorAll<HTMLElement>("[style*='translate(-50%,-50%)']")];
    expect(caras).toHaveLength(12);
    for (const c of caras) expect(c.className).not.toMatch(/translate/);
  });

  it("el juego de memoria sigue teniendo 12 cartas", () => {
    render(<Memoria edad="ninos" />);
    expect(screen.getAllByRole("button", { name: "Carta boca abajo" })).toHaveLength(12);
  });

  it("termómetro, diario y mapa de lo que me pasa incluyen las emociones nuevas", () => {
    for (const C of [Termometro, Diario, LoQuePasa]) {
      const { container, unmount } = render(<C edad="adolescentes" />);
      // El mapa de lo que me pasa muestra las emociones en uno de sus pasos: se avanza hasta llegar a él.
      for (let k = 0; k < 6 && !container.textContent?.includes("Nervios"); k++) {
        const sig = screen.queryByRole("button", { name: /Siguiente/ });
        if (!sig || (sig as HTMLButtonElement).disabled) break;
        fireEvent.click(sig);
      }
      for (const n of nuevas) expect(container.textContent).toContain(n);
      expect(container.textContent).not.toContain("Ansiedad");
      unmount();
    }
  });
});
