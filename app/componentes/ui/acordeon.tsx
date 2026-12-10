"use client"

import { Accordion } from "radix-ui"

// Adaptado del Accordion de shadcn/ui. Se abre una pregunta cada vez y se
// maneja con el teclado: tabulador entre preguntas, flechas arriba y abajo.

export type Pregunta = { pregunta: string; respuesta: string }

export function Acordeon({ preguntas }: { preguntas: readonly Pregunta[] }) {
  return (
    <Accordion.Root type="single" collapsible className="divide-y divide-linea">
      {preguntas.map((p, i) => (
        <Accordion.Item key={p.pregunta} value={`pregunta-${i}`}>
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center gap-4 py-4 text-left font-titulos text-[19px] font-bold text-texto hover:text-oro">
              <span className="grow">{p.pregunta}</span>
              {/* Rombo que se rellena al abrir */}
              <span
                className="size-3 flex-none rotate-45 border-2 border-oro transition-colors group-data-[state=open]:bg-oro"
                aria-hidden="true"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-acordeon-cerrar data-[state=open]:animate-acordeon-abrir">
            <p className="max-w-[60ch] pr-8 pb-5 leading-[1.6] text-texto-2">{p.respuesta}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
