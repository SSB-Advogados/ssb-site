import type { Metadata } from "next";
import { Suspense } from "react";
import { FichaCadastral } from "@/components/FichaCadastral";

/**
 * Ficha cadastral do cliente. Só abre com o código do link gerado no SOCIUS
 * (Clientes › Links do formulário), por isso fica fora da busca e do sitemap.
 */
export const metadata: Metadata = {
  title: "Dados para Ficha Cadastral de Cliente",
  description: "Formulário do SSB Advogados para a ficha cadastral de cliente.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function Cadastro() {
  return (
    <div className="folha-clara">
      <div className="mx-auto max-w-[620px] px-5 py-12 md:py-16">
        {/* O código vem do endereço, que só existe no navegador: a página é estática. */}
        <Suspense fallback={<p className="text-texto-suave">Abrindo o formulário.</p>}>
          <FichaCadastral />
        </Suspense>
      </div>
    </div>
  );
}
