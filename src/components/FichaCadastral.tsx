"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ESCRITORIO } from "@/lib/escritorio";
import { POLITICA } from "@/lib/politica";

/**
 * O formulário da ficha cadastral. Envia direto para o SOCIUS, que confere tudo
 * de novo, grava e avisa os sócios. Nada do que a pessoa digita fica guardado
 * no navegador nem passa por outro lugar, exceto o número do CEP, que vai ao
 * ViaCEP para preencher o endereço.
 *
 * Campos e limites: FICHA_CAMPOS, em includes/ficha_cadastral.php do SOCIUS.
 */
const API =
  process.env.NEXT_PUBLIC_FICHA_API ?? "https://socius.ssbadvogados.com.br/api/ficha_publica.php";

const UFS = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");
const ESTADOS_CIVIS = ["solteiro(a)", "casado(a)", "divorciado(a)", "viúvo(a)", "união estável", "separado(a)"];

type Campo = {
  k: string;
  rotulo: string;
  max: number;
  completar?: string;
  teclado?: "numeric" | "tel" | "email";
  opcoes?: string[];
  opcional?: boolean;
};

const GRUPOS: { titulo: string; campos: Campo[] }[] = [
  {
    titulo: "Seus dados",
    campos: [
      { k: "nome", rotulo: "Nome completo", max: 150, completar: "name" },
      { k: "cpf", rotulo: "CPF", max: 14, teclado: "numeric" },
      { k: "nacionalidade", rotulo: "Nacionalidade", max: 60 },
      { k: "estado_civil", rotulo: "Estado civil", max: 40, opcoes: ESTADOS_CIVIS },
      { k: "profissao", rotulo: "Profissão", max: 100, completar: "organization-title" },
    ],
  },
  {
    titulo: "Contato",
    campos: [
      { k: "whatsapp", rotulo: "WhatsApp", max: 15, completar: "tel-national", teclado: "tel" },
      { k: "email", rotulo: "E-mail", max: 150, completar: "email", teclado: "email" },
    ],
  },
  {
    titulo: "Endereço",
    campos: [
      { k: "cep", rotulo: "CEP (se souber)", max: 9, completar: "postal-code", teclado: "numeric", opcional: true },
      { k: "rua", rotulo: "Rua ou avenida", max: 140, completar: "address-line1" },
      { k: "numero", rotulo: "Número", max: 20 },
      { k: "complemento", rotulo: "Complemento (se houver)", max: 80, opcional: true },
      { k: "bairro", rotulo: "Bairro", max: 100 },
      { k: "cidade", rotulo: "Cidade", max: 100, completar: "address-level2" },
      { k: "uf", rotulo: "Estado", max: 2, completar: "address-level1", opcoes: UFS },
    ],
  },
];
const CAMPOS = GRUPOS.flatMap((g) => g.campos);

const numeros = (v: string) => v.replace(/\D/g, "");

function mascara(k: string, v: string): string {
  const n = numeros(v);
  if (k === "cpf") {
    return n.slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }
  if (k === "cep") return n.slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");
  if (k === "whatsapp") {
    // O preenchimento automático do celular costuma trazer o +55.
    const local = n.length > 11 && n.startsWith("55") ? n.slice(2) : n;
    return local.slice(0, 11).replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{4,5})(\d{4})$/, "$1-$2");
  }
  return v;
}

function cpfValido(v: string): boolean {
  const s = numeros(v);
  if (s.length !== 11 || /^(\d)\1+$/.test(s)) return false;
  const digito = (ate: number) => {
    let soma = 0;
    for (let i = 0; i < ate; i++) soma += Number(s[i]) * (ate + 1 - i);
    return ((soma * 10) % 11) % 10;
  };
  return digito(9) === Number(s[9]) && digito(10) === Number(s[10]);
}

function erroDoCampo(c: Campo, valor: string): string {
  const v = valor.trim();
  if (!v) {
    if (c.opcional) return "";
    return c.k === "nacionalidade" ? "Selecione a nacionalidade." : "Preencha este campo.";
  }
  if (c.k === "nome" && !/\S+\s+\S+/.test(v)) return "Informe o nome completo.";
  if (c.k === "cpf" && !cpfValido(v)) return "CPF inválido. Confira os números.";
  if (c.k === "cep" && numeros(v).length !== 8) return "O CEP tem 8 números.";
  if (c.k === "whatsapp" && numeros(v).length < 10) return "Informe o DDD e o número.";
  if (c.k === "email" && !/^\S+@\S+\.\S+$/.test(v)) return "E-mail inválido.";
  return "";
}

const maiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const ESTILO_CAMPO =
  "min-h-12 w-full rounded-ssb border border-borda-forte bg-fundo-elevado px-4 text-texto focus:border-acento " +
  "aria-[invalid=true]:border-[#9b1c1c]";
const TEXTO_ERRO = "text-mini font-medium text-[#9b1c1c]";

/** Quem chega aqui já contratou: mensagem sem "(ref: ...)", para não entrar no funil como contato novo. */
function Ajuda({ texto, children }: { texto: string; children: ReactNode }) {
  return (
    <a href={`${ESCRITORIO.whatsapp}?text=${encodeURIComponent(texto)}`} target="_blank" rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center text-acento underline underline-offset-4">
      {children}
    </a>
  );
}

function Aviso({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div role="status" className="flex min-h-[46vh] flex-col justify-center gap-4 text-center">
      <h1 className="text-h2">{titulo}</h1>
      <div className="mx-auto text-texto-suave">{children}</div>
    </div>
  );
}

type Situacao = "abrindo" | "ativo" | "expirado" | "enviado" | "falha";

export function FichaCadastral() {
  const codigo = useSearchParams().get("c") ?? "";
  const [situacao, setSituacao] = useState<Situacao>(codigo ? "abrindo" : "expirado");
  const [tentativa, setTentativa] = useState(0);
  const [valores, setValores] = useState<Record<string, string>>({});
  const [outra, setOutra] = useState(false);
  const [ciente, setCiente] = useState(false);
  const [erros, setErros] = useState<Record<string, string>>({});
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [dicaCep, setDicaCep] = useState(false);
  const formulario = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!codigo) return;
    let vale = true;
    fetch(`${API}?c=${encodeURIComponent(codigo)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => vale && setSituacao(j.situacao === "ativo" ? "ativo" : "expirado"))
      .catch(() => vale && setSituacao("falha"));
    return () => { vale = false; };
  }, [codigo, tentativa]);

  useEffect(() => {
    if (situacao === "enviado") window.scrollTo(0, 0);
  }, [situacao]);

  function gravar(novos: Record<string, string>) {
    setValores((v) => ({ ...v, ...novos }));
    setErros((e) => ({ ...e, ...Object.fromEntries(Object.keys(novos).map((k) => [k, ""])) }));
  }

  async function mudar(k: string, bruto: string) {
    const v = mascara(k, bruto);
    gravar({ [k]: v });
    if (k !== "cep") return;
    setDicaCep(false);
    if (numeros(v).length !== 8) return;
    try {
      const r = await fetch(`https://viacep.com.br/ws/${numeros(v)}/json/`, { referrerPolicy: "no-referrer" });
      const e = await r.json();
      if (e.erro) return;
      const achados = { rua: e.logradouro, bairro: e.bairro, cidade: e.localidade, uf: e.uf };
      const cheios = Object.fromEntries(Object.entries(achados).filter(([, x]) => typeof x === "string" && x)) as Record<string, string>;
      if (Object.keys(cheios).length) { gravar(cheios); setDicaCep(true); }
    } catch {
      // Sem a busca do CEP, a pessoa preenche o endereço à mão.
    }
  }

  function mostrarErros(novos: Record<string, string>) {
    setErros(novos);
    const primeiro = [...CAMPOS.map((c) => c.k), "lgpd"].find((k) => novos[k]);
    if (primeiro) formulario.current?.querySelector<HTMLElement>(`[data-foco="${primeiro}"]`)?.focus();
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (enviando) return;
    setAviso("");
    const novos: Record<string, string> = {};
    for (const c of CAMPOS) {
      const m = erroDoCampo(c, valores[c.k] ?? "");
      if (m) novos[c.k] = m;
    }
    if (!ciente) novos.lgpd = "Marque a ciência para enviar.";
    if (Object.keys(novos).length) return mostrarErros(novos);

    setEnviando(true);
    try {
      const r = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ c: codigo, versao: POLITICA.versao, ciente: true, dados: valores }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setValores({}); setSituacao("enviado"); }
      else if (r.status === 410) setSituacao("expirado");
      else if (r.status === 422 && j.erros) mostrarErros(j.erros);
      else setAviso(j.erro ?? "Não foi possível enviar agora. Os dados continuam nesta página: tente de novo em alguns minutos.");
    } catch {
      setAviso("Não foi possível enviar. Confira a internet e toque em Enviar dados de novo. Os dados continuam nesta página.");
    } finally {
      setEnviando(false);
    }
  }

  if (situacao === "abrindo") return <p className="min-h-[46vh] text-texto-suave">Abrindo o formulário.</p>;
  if (situacao === "expirado") return <Aviso titulo="Link expirado"><p>Este link não vale mais. Peça um novo link ao escritório.</p><Ajuda texto="Olá, o link da minha ficha cadastral expirou. Pode enviar um novo?">Pedir novo link no WhatsApp</Ajuda></Aviso>;
  if (situacao === "enviado") return <Aviso titulo="Dados recebidos"><p>O escritório vai conferir a sua ficha e enviar os documentos para assinatura.</p></Aviso>;
  if (situacao === "falha") {
    return (
      <Aviso titulo="Não foi possível abrir">
        <p className="mb-6">O formulário não respondeu. Confira a internet e tente de novo.</p>
        <button type="button" className="min-h-12 rounded-full bg-acento px-7 text-mini text-fundo hover:bg-texto"
          onClick={() => { setSituacao("abrindo"); setTentativa((t) => t + 1); }}>
          Tentar de novo
        </button>
      </Aviso>
    );
  }

  const campo = (c: Campo) => {
    const erro = erros[c.k];
    const comum = {
      id: `f-${c.k}`,
      value: valores[c.k] ?? "",
      "aria-invalid": Boolean(erro),
      "aria-describedby": erro ? `e-${c.k}` : undefined,
      className: ESTILO_CAMPO,
    };
    const mensagem = erro && <p id={`e-${c.k}`} className={TEXTO_ERRO}>{erro}</p>;

    if (c.k === "nacionalidade") {
      const escolhida = outra ? "outra" : valores.nacionalidade;
      return (
        <fieldset key={c.k} className="flex flex-col gap-2">
          <legend className="mb-2 text-mini font-medium">{c.rotulo}</legend>
          <div className="grid grid-cols-3 gap-2">
            {["brasileira", "brasileiro", "outra"].map((o, i) => (
              <button key={o} type="button" aria-pressed={escolhida === o} data-foco={i === 0 && !outra ? c.k : undefined}
                className="min-h-12 rounded-ssb border border-borda-forte bg-fundo-elevado px-2 text-mini aria-pressed:border-acento aria-pressed:bg-acento aria-pressed:text-fundo"
                onClick={() => { setOutra(o === "outra"); gravar({ nacionalidade: o === "outra" ? "" : o }); }}>
                {maiuscula(o)}
              </button>
            ))}
          </div>
          {outra && (
            <input {...comum} data-foco={c.k} maxLength={c.max} aria-label="Qual nacionalidade" placeholder="Ex.: portuguesa"
              onChange={(e) => mudar(c.k, e.target.value)} />
          )}
          {mensagem}
        </fieldset>
      );
    }
    return (
      <div key={c.k} className="flex flex-col gap-2">
        <label htmlFor={`f-${c.k}`} className="text-mini font-medium">{c.rotulo}</label>
        {c.opcoes ? (
          <select {...comum} data-foco={c.k} autoComplete={c.completar ?? "off"} onChange={(e) => mudar(c.k, e.target.value)}>
            <option value="">Selecione</option>
            {c.opcoes.map((o) => <option key={o} value={o}>{maiuscula(o)}</option>)}
          </select>
        ) : (
          <input {...comum} data-foco={c.k} inputMode={c.teclado} autoComplete={c.completar ?? "off"}
            // O corte do telefone é da máscara: o +55 do preenchimento automático precisa caber antes de sair.
            maxLength={c.k === "whatsapp" ? 20 : c.max}
            onChange={(e) => mudar(c.k, e.target.value)} />
        )}
        {c.k === "cep" && dicaCep && <p className="text-mini text-texto-suave">Endereço preenchido pelo CEP. Confira.</p>}
        {mensagem}
      </div>
    );
  };

  const [antes, depois] = POLITICA.ciencia.split("Política de Privacidade");
  return (
    <form ref={formulario} noValidate onSubmit={enviar} className="flex flex-col gap-6">
      <div className="border-b border-borda pb-6">
        <h1 className="mb-4 text-h2">Dados para Ficha Cadastral de Cliente</h1>
        <p className="text-texto-suave">O preenchimento desta ficha reserva a condição promocional pelo prazo de 24 ou 48 horas, conforme apresentado pelo escritório.</p>
      </div>

      {GRUPOS.map((g) => (
        <section key={g.titulo} className="flex flex-col gap-5">
          <h2 className="text-h3">{g.titulo}</h2>
          {g.campos.map(campo)}
        </section>
      ))}

      <section className="flex flex-col gap-4 border-t border-borda pt-6">
        <h2 className="text-h3">Proteção de dados (LGPD)</h2>
        <p className="text-mini text-texto-suave"><strong className="text-texto">Para que servem.</strong> {POLITICA.resumo.finalidade}</p>
        <details className="text-mini text-texto-suave">
          <summary className="min-h-11 cursor-pointer py-2 font-medium text-acento">Quem trata, por quanto tempo e seus direitos</summary>
          <div className="flex flex-col gap-3 pt-2">
            {POLITICA.resumo.detalhes.map(([r, t]) => <p key={r}><strong className="text-texto">{r}.</strong> {t}</p>)}
          </div>
        </details>
        <label className="flex cursor-pointer items-start gap-3 text-mini">
          <input type="checkbox" data-foco="lgpd" checked={ciente} aria-invalid={Boolean(erros.lgpd)} aria-describedby={erros.lgpd ? "e-lgpd" : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-[#645940]"
            onChange={(e) => { setCiente(e.target.checked); setErros((x) => ({ ...x, lgpd: "" })); }} />
          <span>
            {antes}
            <a href="/politica-de-privacidade/" target="_blank" rel="noopener" className="text-acento underline underline-offset-4">Política de Privacidade</a>
            {depois}
          </span>
        </label>
        {erros.lgpd && <p id="e-lgpd" className={TEXTO_ERRO}>{erros.lgpd}</p>}
      </section>

      <div aria-live="polite">{aviso && <p className={TEXTO_ERRO}>{aviso}</p>}</div>
      <button type="submit" disabled={enviando}
        className="min-h-14 rounded-full bg-acento px-7 font-medium text-fundo transition-colors hover:bg-texto disabled:opacity-60">
        {enviando ? "Enviando" : "Enviar dados"}
      </button>
      <p className="text-center text-mini text-texto-suave">Este formulário não pede senha, código nem dados de cartão.</p>
      <p className="text-center text-mini">
        <Ajuda texto="Olá, recebi o link da ficha cadastral e preciso de ajuda para preencher.">Precisa de ajuda? Fale com o escritório no WhatsApp</Ajuda>
      </p>
    </form>
  );
}
