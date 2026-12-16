"use client";

import { useRef, useState } from "react";
import { PrintAvaliacao } from "@/components/PrintAvaliacao";
import { AVALIACOES, type SlugSocio } from "@/lib/avaliacoes";
import { SOCIOS, nomeExibicao } from "@/lib/escritorio";

/** Quantos aparecem antes do botão: seis fileiras no computador. */
const PRIMEIROS = 18;

export function Avaliacoes() {
  const [filtro, setFiltro] = useState<SlugSocio | null>(null);
  const [inteiro, setInteiro] = useState(false);
  const lista = useRef<HTMLUListElement>(null);
  const itens = filtro ? AVALIACOES.filter((a) => a.socio === filtro) : AVALIACOES;
  const recolhido = !inteiro && itens.length > PRIMEIROS;

  return (
    <>
      <div role="group" aria-label="De quem são as avaliações" className="mb-8 flex flex-wrap gap-3">
        {[null, ...SOCIOS].map((s) => {
          const slug = (s?.slug ?? null) as SlugSocio | null;
          const ligado = filtro === slug;
          return (
            <button
              key={slug ?? "todas"}
              type="button"
              aria-pressed={ligado}
              onClick={() => setFiltro(slug)}
              className={`min-h-11 cursor-pointer rounded-full border px-6 text-mini transition-colors duration-200 ${
                ligado
                  ? "border-acento bg-acento text-fundo"
                  : "border-borda-forte text-texto hover:border-acento hover:text-acento"
              }`}
            >
              {s ? nomeExibicao(s) : "Todas"}
            </button>
          );
        })}
      </div>

      {/* Todas já estão na página; as do fim só ficam escondidas até o clique. */}
      <ul ref={lista} className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {itens.map((a, i) => (
          <li key={a.id} hidden={recolhido && i >= PRIMEIROS}>
            <PrintAvaliacao avaliacao={a} comSocio={!filtro} />
          </li>
        ))}
      </ul>

      {recolhido && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setInteiro(true);
              // O botão some: o foco segue para a primeira que acabou de aparecer.
              requestAnimationFrame(() =>
                lista.current?.children[PRIMEIROS]?.querySelector("a")?.focus({ preventScroll: true }),
              );
            }}
            className="inline-flex min-h-12 cursor-pointer items-center rounded-full bg-acento px-7 text-mini tracking-[0.04em] text-fundo transition-colors duration-200 hover:bg-texto"
          >
            Mostrar as {itens.length} avaliações
          </button>
        </div>
      )}
    </>
  );
}
