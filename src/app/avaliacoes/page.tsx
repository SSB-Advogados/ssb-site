import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb, Rotulo } from "@/components/ui";
import { Avaliacoes } from "@/components/Avaliacoes";
import { ChamadaFinal } from "@/components/blocos";
import { NotasNoGoogle } from "@/components/PrintAvaliacao";
import { PRINTS_EM } from "@/lib/avaliacoes";
import { JsonLd, breadcrumb, legalService } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Avaliações de clientes",
  description:
    "O que os clientes dizem sobre o trabalho do SSB Advogados: avaliações públicas no Google do Dr. Vitor Silvino e da Dra. Thayane Barbosa, com link para conferir cada uma.",
  alternates: { canonical: "/avaliacoes" },
};

// Sem marcação de Review ou AggregateRating no schema, de propósito: avaliação
// publicada pelo próprio avaliado não vira estrela na busca do Google.
export default function PaginaAvaliacoes() {
  return (
    <>
      <JsonLd dados={[
        legalService(),
        breadcrumb([{ nome: "Início", href: "/" }, { nome: "Avaliações", href: "/avaliacoes" }]),
      ]} />

      {/* Mesma composição do topo da home: foto em sangria à direita no
          computador, apagada atrás do texto em tela estreita. */}
      <section className="relative overflow-hidden border-b border-borda">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]">
          <Image
            src="/fotos/hero-sofa-2655i.webp"
            alt="Thayane Barbosa e Vitor Silvino, sócios do SSB Advogados"
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-[40%_25%] opacity-20 lg:opacity-100"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 10%, #000 26%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 10%, #000 26%)",
            }}
          />
          <div aria-hidden className="hero-veu absolute inset-0" />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="pt-8">
            <Breadcrumb trilha={[{ nome: "Início", href: "/" }, { nome: "Avaliações" }]} />
          </div>
          <div className="max-w-[30rem] py-16 lg:py-28">
            <Rotulo>Avaliações</Rotulo>
            <h1 className="text-h1 mb-8 max-w-[13ch] md:text-[4.25rem]">
              O que os <span className="enfase">clientes</span> dizem sobre nosso trabalho.
            </h1>
            <p className="font-display text-balance! text-[1.75rem] leading-[1.25]">
              Atenção, clareza, profissionalismo e acolhimento em cada caso,
              durante todo o processo.
            </p>
            <p className="mt-4 text-texto-suave">É assim que nossos clientes nos avaliam.</p>
          </div>
        </div>
      </section>

      <section className="folha-clara">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            <h2 className="text-h2 sm:col-span-2 lg:col-span-1">A nota de cada sócio no Google.</h2>
            <NotasNoGoogle />
          </div>
          <div className="mt-16 border-t border-borda pt-10">
            <Avaliacoes />
          </div>
          <div className="mt-12 text-mini text-texto-suave">
            Prints feitos em {PRINTS_EM} nos perfis públicos do Google. O da Dra. Thayane Barbosa inclui
            avaliações anteriores à fundação do SSB.
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <ChamadaFinal titulo="Fale com o escritório." />
      </div>
    </>
  );
}
