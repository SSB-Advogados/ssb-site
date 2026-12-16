import Image from "next/image";
import { LARGURA_PRINT, PERFIL_GOOGLE, linkNoGoogle, type Avaliacao, type SlugSocio } from "@/lib/avaliacoes";
import { SOCIOS, nomeExibicao, socioPorSlug } from "@/lib/escritorio";

/* Os prints aparecem como saíram do Google. O que é do site (nome do sócio e
   convite para conferir) fica sempre fora do quadro branco, para ninguém
   confundir uma coisa com a outra. */

const quadro =
  "block flex-1 overflow-hidden rounded-ssb border border-borda bg-white transition-[border-color,box-shadow] duration-200 " +
  "group-hover:border-borda-forte group-hover:shadow-[0_10px_30px_-12px_rgba(30,32,34,0.28)]";
const convite = "text-acento underline decoration-borda-forte underline-offset-4 group-hover:decoration-current";

/** O print inteiro é o link: um clique e a pessoa lê a mesma avaliação no Google. */
export function PrintAvaliacao({ avaliacao: a, comSocio = true }: { avaliacao: Avaliacao; comSocio?: boolean }) {
  const socio = socioPorSlug(a.socio)!;
  return (
    <a href={linkNoGoogle(a)} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">
      <span className={`${quadro} px-1 py-1.5`}>
        <Image
          src={`/fotos/avaliacoes/${a.id}.webp`}
          alt={`Avaliação de ${a.nome} no Google, 5 estrelas: ${a.texto}`}
          width={LARGURA_PRINT}
          height={a.altura}
          className="h-auto w-full"
        />
      </span>
      <span className="flex flex-wrap justify-between gap-x-4 pt-2.5 text-mini text-texto-suave">
        {comSocio && (
          <span>
            Sobre {socio.profissao === "Advogada" ? "a" : "o"} {nomeExibicao(socio)}
          </span>
        )}
        <span className={convite}>Conferir no Google</span>
      </span>
    </a>
  );
}

/** Print da nota de cada sócio, com link para o perfil. */
export function NotasNoGoogle() {
  return SOCIOS.map((s) => {
    const g = PERFIL_GOOGLE[s.slug as SlugSocio];
    return (
      <a key={s.slug} href={s.perfilGoogle} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">
        <span className={`${quadro} flex items-center px-3 py-4`}>
          <Image
            src={`/fotos/avaliacoes/nota-${s.slug}.webp`}
            alt={`Nota ${g.nota} no Google, ${g.total} avaliações, todas de 5 estrelas`}
            width={702}
            height={209}
            className="h-auto w-full"
          />
        </span>
        <span className="flex items-center gap-3 pt-3 text-mini">
          <Image src={s.fotoQuadrada} alt="" width={640} height={640} className="h-11 w-11 shrink-0 rounded-full object-cover" />
          <span>
            <span className="block font-medium text-texto">{nomeExibicao(s)}</span>
            <span className={convite}>Ver o perfil no Google</span>
          </span>
        </span>
      </a>
    );
  });
}
