import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Breadcrumb, Rotulo } from "@/components/ui";
import { Secao } from "@/components/blocos";
import { ESCRITORIO } from "@/lib/escritorio";
import { JsonLd, breadcrumb } from "@/lib/schema";
import { POLITICA, type Bloco } from "@/lib/politica";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Controlador, dados tratados, finalidade, base legal, compartilhamento, prazo de guarda e como exercer os direitos previstos na LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
};

/** O e-mail do escritório vira link dentro do texto. */
function comEmail(texto: string): ReactNode {
  const partes = texto.split(ESCRITORIO.email);
  return partes.map((parte, i) => (
    <span key={i}>
      {parte}
      {i < partes.length - 1 && (
        <a href={`mailto:${ESCRITORIO.email}`} className="text-acento underline underline-offset-4">{ESCRITORIO.email}</a>
      )}
    </span>
  ));
}

function BlocoDaPolitica({ bloco }: { bloco: Bloco }) {
  if (bloco.tabela) {
    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[46rem] text-mini">
          <thead>
            <tr className="border-b border-borda text-left">
              {bloco.colunas?.map((c) => (
                <th key={c} scope="col" className="py-3 pr-5 font-display">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="text-texto-suave">
            {bloco.tabela.map(([situacao, ...resto]) => (
              <tr key={situacao} className="border-b border-borda align-top last:border-0">
                <th scope="row" className="py-3 pr-5 text-left font-normal text-texto">{situacao}</th>
                {resto.map((c) => <td key={c} className="py-3 pr-5">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (bloco.lista) {
    return (
      <ul className="flex max-w-[70ch] flex-col gap-3 text-texto-suave">
        {bloco.lista.map(([rotulo, texto]) => (
          <li key={rotulo}><strong className="text-texto">{rotulo}:</strong> {texto}</li>
        ))}
      </ul>
    );
  }
  return <p className="max-w-[70ch] text-texto-suave">{comEmail(bloco.p ?? "")}</p>;
}

export default function Privacidade() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 md:px-8">
      <JsonLd dados={breadcrumb([{ nome: "Início", href: "/" }, { nome: "Política de privacidade", href: "/politica-de-privacidade" }])} />
      <div className="pt-8">
        <Breadcrumb trilha={[{ nome: "Início", href: "/" }, { nome: "Política de privacidade" }]} />
      </div>

      <div className="py-14 md:py-20">
        <Rotulo>Política de privacidade</Rotulo>
        <h1 className="text-h1 mb-6">{POLITICA.titulo}</h1>
        <p className="text-mini text-texto-suave">
          {ESCRITORIO.nome} · Versão {POLITICA.versao} · {POLITICA.data}
        </p>
      </div>

      {POLITICA.secoes.map((s, i) => (
        <Secao key={s.titulo} rotulo={String(i + 1)} titulo={s.titulo} className="!py-12 md:!py-16">
          <div className="flex flex-col gap-5">
            {s.blocos.map((b, n) => <BlocoDaPolitica key={n} bloco={b} />)}
          </div>
        </Secao>
      ))}
    </div>
  );
}
