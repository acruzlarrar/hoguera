import { describe, expect, it } from "vitest"

import { diaEnEspana, duracion, edad, fechaCorta, fechaLarga, hora, inicial, plazasLibres, precio, quedan, valoracion } from "@/lib/formato"

describe("fechas en hora de España", () => {
  it("escribe la fecha larga con el horario", () => {
    expect(fechaLarga("2026-12-12T17:00:00+01:00", "2026-12-12T21:00:00+01:00")).toBe(
      "Sábado 12 de diciembre, 17:00 a 21:00",
    )
  })

  it("escribe la fecha corta sin puntos", () => {
    expect(fechaCorta("2026-12-19T16:30:00+01:00")).toBe("Sáb 19 dic, 16:30")
    expect(fechaCorta("2026-12-16T19:00:00+01:00")).toBe("Mié 16 dic, 19:00")
  })

  it("convierte una hora en UTC a la de España", () => {
    expect(hora("2026-12-12T16:00:00Z")).toBe("17:00")
    expect(hora("2026-07-04T16:00:00Z")).toBe("18:00")
  })

  it("calcula la duración en horas y medias horas", () => {
    expect(duracion("2026-12-12T17:00:00+01:00", "2026-12-12T21:00:00+01:00")).toBe("4 horas")
    expect(duracion("2026-12-18T18:00:00+01:00", "2026-12-18T21:30:00+01:00")).toBe("3 horas y media")
    expect(duracion("2026-12-18T18:00:00+01:00", "2026-12-18T19:00:00+01:00")).toBe("1 hora")
  })

  it("el día cambia a medianoche de España, no de UTC", () => {
    expect(diaEnEspana("2026-12-12T23:30:00Z")).toBe("2026-12-13")
    expect(diaEnEspana("2026-12-12T22:30:00+01:00")).toBe("2026-12-12")
  })
})

describe("plazas", () => {
  it("dice cuántas quedan", () => {
    expect(quedan(1)).toBe("Queda 1")
    expect(quedan(3)).toBe("Quedan 3")
    expect(quedan(0)).toBe("Completa")
  })

  it("concuerda en singular y plural", () => {
    expect(plazasLibres(1, 5)).toBe("1 plaza libre de 5")
    expect(plazasLibres(2, 5)).toBe("2 plazas libres de 5")
  })
})

describe("otros datos de la ficha", () => {
  it("precio", () => {
    expect(precio(0)).toBe("Gratis")
    expect(precio(5).replace(/\s/g, " ")).toBe("5 €")
    expect(precio(7.5).replace(/\s/g, " ")).toBe("7,50 €")
  })

  it("edad", () => {
    expect(edad(16)).toBe("A partir de 16 años")
    expect(edad(null)).toBe("Todas las edades")
  })

  it("valoración con coma y una cifra", () => {
    expect(valoracion(4.8)).toBe("4,8")
    expect(valoracion(5)).toBe("5,0")
  })

  it("inicial del director", () => {
    expect(inicial(" marta R.")).toBe("M")
  })
})
