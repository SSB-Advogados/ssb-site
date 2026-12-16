/**
 * A Política de Privacidade em dados, uma versão por arquivo.
 *
 * O mesmo texto fica no SOCIUS (includes/lgpd/politica_vN.php), que guarda a
 * versão que cada cliente aceitou na ficha cadastral. Por isso a versão que já
 * foi ao ar não se edita: mudança de texto é um arquivo novo, nos dois lados,
 * e o SOCIUS sobe antes.
 */
import v3 from "@/conteudo-legal/politica-v3.json";

export type Bloco = {
  p?: string;
  lista?: string[][];
  colunas?: string[];
  tabela?: string[][];
};

export type Politica = {
  versao: number;
  data: string;
  titulo: string;
  /** o que aparece no próprio formulário, acima da caixa de ciência */
  resumo: { finalidade: string; detalhes: string[][] };
  ciencia: string;
  secoes: { titulo: string; blocos: Bloco[] }[];
};

export const POLITICA: Politica = v3;
