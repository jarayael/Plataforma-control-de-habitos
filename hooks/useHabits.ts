"use client";

import { useSyncExternalStore } from "react";
import { cargar, CLAVE, guardar, interpretar } from "@/lib/almacen";
import {
  alternarEnChaqueta,
  cambiarModelo,
  estadoEnChaqueta,
  pinesPuestos,
  type EstadoPin,
} from "@/lib/chaqueta";
import { coleccion, masCercanos } from "@/lib/coleccion";
import {
  abrirCajita,
  agregarHabito,
  alternarHabito,
  cajitaAbierta,
  eliminarHabito,
  guardarNota,
  hechosEn,
  pinesRecientes,
  type NuevoHabito,
} from "@/lib/datos";
import { aFecha } from "@/lib/fechas";
import { heatmap } from "@/lib/heatmap";
import {
  calcularRacha,
  fechasDe,
  MATERIAL_POR_HITO,
  proximoHito,
  semana,
  type DiaSemana,
} from "@/lib/racha";
import {
  crearRespaldo,
  datosVacios,
  nombreRespaldo,
  type Respaldo,
} from "@/lib/respaldo";
import type { Datos, Fecha, Habito, Hito, Material, ModeloChaqueta, Pin } from "@/lib/tipos";

interface Estado {
  datos: Datos;
  hoy: Fecha;
  hora: number;
}

/** Un hábito con todo lo que necesita su fila. */
export interface HabitoDeHoy extends Habito {
  hecho: boolean;
  racha: number;
  semana: DiaSemana[];
  /** null si la racha ya pasó todos los hitos. */
  proximoHito: Hito | null;
  materialProximo: Material;
}

/*
 * Almacén externo: el servidor y la hidratación ven null, y localStorage se lee
 * recién al suscribirse (después de montar).
 */
let estado: Estado | null = null;
const oyentes = new Set<() => void>();

function publicar(nuevo: Estado) {
  estado = nuevo;
  oyentes.forEach((avisar) => avisar());
}

/** Mantiene la fecha y el saludo al día si la pestaña queda abierta. */
function actualizarReloj() {
  if (!estado) return;
  const ahora = new Date();
  const hoy = aFecha(ahora);
  const hora = ahora.getHours();
  if (hoy !== estado.hoy || hora !== estado.hora)
    publicar({ ...estado, hoy, hora });
}

/** Cambios hechos en otra pestaña. */
function alCambiarAlmacen(e: StorageEvent) {
  if (e.key !== CLAVE || !e.newValue || !estado) return;
  const datos = interpretar(e.newValue);
  if (datos) publicar({ ...estado, datos });
}

let reloj: ReturnType<typeof setInterval> | undefined;

function suscribir(avisar: () => void) {
  oyentes.add(avisar);
  if (oyentes.size === 1) {
    if (!estado) {
      const ahora = new Date();
      const hoy = aFecha(ahora);
      publicar({
        datos: cargar(window.localStorage, hoy),
        hoy,
        hora: ahora.getHours(),
      });
    }
    reloj = setInterval(actualizarReloj, 30_000);
    document.addEventListener("visibilitychange", actualizarReloj);
    window.addEventListener("storage", alCambiarAlmacen);
  }
  return () => {
    oyentes.delete(avisar);
    if (oyentes.size === 0) {
      clearInterval(reloj);
      document.removeEventListener("visibilitychange", actualizarReloj);
      window.removeEventListener("storage", alCambiarAlmacen);
    }
  };
}

function actualizar(datos: Datos) {
  if (!estado || datos === estado.datos) return;
  guardar(window.localStorage, datos);
  publicar({ ...estado, datos });
}

/** Cambia todos los datos, solo si quedaron guardados. */
function reemplazar(datos: Datos): boolean {
  if (!estado || !guardar(window.localStorage, datos)) return false;
  publicar({ ...estado, datos });
  return true;
}

function descargar(nombre: string, contenido: string) {
  const url = URL.createObjectURL(
    new Blob([contenido], { type: "application/json" }),
  );
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = nombre;
  enlace.click();
  // Safari necesita la URL un momento después del clic.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** randomUUID no existe fuera de https/localhost (p. ej. al probar en el celular). */
function nuevoId(): string {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
  );
}

const acciones = {
  /** Marca o desmarca un día (hoy, si no se indica). Devuelve los pines ganados. */
  alternar(id: string, fecha?: Fecha): Pin[] {
    if (!estado) return [];
    const { datos, hoy } = estado;
    const r = alternarHabito(datos, id, fecha ?? hoy, hoy);
    actualizar(r.datos);
    return r.pinesGanados;
  },
  abrirCajita(): Pin[] {
    if (!estado) return [];
    const r = abrirCajita(estado.datos, estado.hoy);
    actualizar(r.datos);
    return r.pinesGanados;
  },
  estadoDePin(pin: Pin): EstadoPin {
    return estado ? estadoEnChaqueta(estado.datos, pin) : "puesto";
  },
  /** Prende el pin o, si ya va puesto, lo quita. */
  alternarPin(pinId: string) {
    if (estado) actualizar(alternarEnChaqueta(estado.datos, pinId));
  },
  cambiarChaqueta(modelo: ModeloChaqueta) {
    if (estado) actualizar(cambiarModelo(estado.datos, modelo));
  },
  agregar(nuevo: NuevoHabito) {
    if (estado)
      actualizar(agregarHabito(estado.datos, nuevo, nuevoId(), estado.hoy));
  },
  eliminar(id: string) {
    if (estado) actualizar(eliminarHabito(estado.datos, id));
  },
  escribirNota(texto: string) {
    if (estado) actualizar(guardarNota(estado.datos, estado.hoy, texto));
  },
  exportar() {
    if (estado)
      descargar(
        nombreRespaldo(estado.hoy),
        crearRespaldo(estado.datos, estado.hoy),
      );
  },
  importar(respaldo: Respaldo): boolean {
    return reemplazar(respaldo.datos);
  },
  empezarDeCero(): boolean {
    return estado !== null && reemplazar(datosVacios(estado.datos));
  },
};

function vistaDe({ datos, hoy, hora }: Estado) {
  const hechosHoy = hechosEn(datos.registros, hoy);
  const habitos: HabitoDeHoy[] = datos.habitos.map((h) => {
    const fechas = fechasDe(datos.registros, h.id);
    const racha = calcularRacha(fechas, hoy);
    const hito = proximoHito(racha);
    return {
      ...h,
      hecho: hechosHoy.has(h.id),
      racha,
      semana: semana(fechas, hoy),
      proximoHito: hito,
      materialProximo: MATERIAL_POR_HITO[hito ?? 30],
    };
  });
  return {
    hoy,
    hora,
    habitos,
    hechos: habitos.filter((h) => h.hecho).length,
    total: habitos.length,
    celdas: heatmap(datos.habitos, datos.registros, hoy),
    recientes: pinesRecientes(datos.pines),
    cajitaAbierta: cajitaAbierta(datos, hoy),
    nota: datos.notas[hoy] ?? "",
    prefs: datos.prefs,
    inicial: datos.prefs.nombre.charAt(0).toUpperCase(),
    coleccion: coleccion(datos, hoy),
    cercanos: masCercanos(datos, hoy),
    chaqueta: { modelo: datos.chaqueta.modelo, puestos: pinesPuestos(datos) },
  };
}

export type Vista = ReturnType<typeof vistaDe>;

/** La vista del último estado, compartida por todos los que usan el hook. */
let ultima: { estado: Estado; vista: Vista } | null = null;

function vistaActual(): Vista | null {
  if (!estado) return null;
  if (ultima?.estado !== estado) ultima = { estado, vista: vistaDe(estado) };
  return ultima.vista;
}

/** `vista` es null hasta que se leen los datos del navegador. */
export function useHabits() {
  const vista = useSyncExternalStore(suscribir, vistaActual, () => null);
  return { vista, ...acciones };
}
