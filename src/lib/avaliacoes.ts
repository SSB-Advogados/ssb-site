/**
 * Avaliações do Google exibidas no site (seleção do Vitor em 16/12/2026).
 *
 * O que aparece na tela é sempre o print, nunca o texto redesenhado: o Vitor viu
 * as duas formas e achou que a redesenhada "parece forjado". O texto daqui é a
 * descrição da imagem, lida pelo leitor de tela e pela busca. Vai como a pessoa
 * escreveu, sem corrigir a grafia.
 *
 * Para incluir uma: salvar o print em public/fotos/avaliacoes/<id>.webp com
 * 722 px de largura, acrescentar aqui e pôr em `autor` o número que aparece no
 * link do perfil da pessoa no Maps (google.com/maps/contrib/NÚMERO).
 */

export type SlugSocio = "vitor-silvino" | "thayane-barbosa";

export type Avaliacao = {
  id: string;
  /** slug do sócio avaliado, o mesmo de SOCIOS */
  socio: SlugSocio;
  nome: string;
  /** número do perfil de quem avaliou no Google Maps; monta o link da avaliação */
  autor: string;
  /** altura do print em px, para a página não pular enquanto carrega */
  altura: number;
  texto: string;
};

export const LARGURA_PRINT = 722;

/** Dia em que os prints e os totais abaixo foram tirados do Google. */
export const PRINTS_EM = "16/12/2026";

/** `ficha` é o código do perfil no Maps (o cid de `perfilGoogle` em hexadecimal).
 *  O print da nota fica em public/fotos/avaliacoes/nota-<slug>.webp, 702 x 209. */
export const PERFIL_GOOGLE: Record<SlugSocio, { nota: string; total: number; ficha: string }> = {
  "vitor-silvino": { nota: "5,0", total: 40, ficha: "0xdbe0534d4e1ba363" },
  "thayane-barbosa": { nota: "5,0", total: 20, ficha: "0x6009d0a28b1885e4" },
};

/** Abre no Google Maps só aquela avaliação. Funciona sem login. */
export const linkNoGoogle = (a: Avaliacao) =>
  `https://www.google.com/maps/reviews/data=!4m5!14m4!1m3!1m2!1s${a.autor}!2s0x0:${PERFIL_GOOGLE[a.socio].ficha}?hl=pt-BR`;

/** A ordem é a da tela. De três em três, prints de altura parecida: é o que
 *  deixa as fileiras alinhadas no computador. */
export const AVALIACOES: Avaliacao[] = [
  { id: "vitor-leticia-galvao", socio: "vitor-silvino", nome: "Leticia Galvão", autor: "103569935673584210926", altura: 328, texto: "Ótimo atendimento, Vitor sempre muito atencioso, muito cuidadoso e sempre disposto á tirar as dúvidas e esclarecer os processos, excelentíssimo profissional!!!" },
  { id: "thayane-cristiane-santos", socio: "thayane-barbosa", nome: "Cristiane Santos", autor: "101343834748621951377", altura: 326, texto: "Excelente atendimento e profissionalismo. A equipe demonstra muito conhecimento, clareza nas orientações e compromisso com o cliente. Recomendo com confiança." },
  { id: "vitor-leticia-tavares", socio: "vitor-silvino", nome: "Leticia Tavares", autor: "106317095495335894824", altura: 328, texto: "Foi ótima minha experiência com o Vitor, um trabalho impecável, super coerente em suas falas e explicações. Sempre que precisar de advogado, irei aciona-lo." },
  { id: "vitor-gabriel-martel", socio: "vitor-silvino", nome: "Gabriel Martel", autor: "101764027861287562651", altura: 328, texto: "Profissionais incríveis e extremamente competentes, se mostraram a disposição para tirar todas as minhas dúvidas e questionamentos, só tenho a agradecer pela ajuda 🙏🏽 …" },
  { id: "thayane-raissa-vitoria", socio: "thayane-barbosa", nome: "Raissa Vitoria", autor: "101355659523289397279", altura: 326, texto: "Conheci através de uma indicação de um amigo, gostei muito do trabalho da Thayane, foi atenciosa com a minha causa, sempre solicita, e me orientou da melhor forma." },
  { id: "vitor-breno-massaro", socio: "vitor-silvino", nome: "Breno Massaro", autor: "110920356736862353731", altura: 328, texto: "Sempre que precisei de qualquer orientação jurídica o Vitor sempre foi muito prestativo, rápido e eficiente! Além do mais importante: sempre resolveu minhas pendências com êxito." },
  { id: "vitor-derick-fernando", socio: "vitor-silvino", nome: "Derick Fernando", autor: "117170634838286240330", altura: 288, texto: "Excelente profissional, foi sempre muito solicito, transparente e didático nas explicações do meu caso. Recomendo" },
  { id: "thayane-robson-goncalves", socio: "thayane-barbosa", nome: "Robson Gonçalves", autor: "108937266610775895107", altura: 288, texto: "Foi ótimo atendeu todas as minhas expectativas, tirou todas as dúvidas com muita paciência e atenção. Obrigada Dra.Thayane!" },
  { id: "vitor-wallace-vitor", socio: "vitor-silvino", nome: "Wallace Vitor", autor: "118294421502394265723", altura: 288, texto: "Dr. Vitor é um excelente profissional, super atencioso, cosneguimos resolver na justiça um problema que eu tinha, e deu tudo certo!!" },
  { id: "vitor-lailyane-oliveira", socio: "vitor-silvino", nome: "Lailyane Oliveira", autor: "114590538137184682264", altura: 288, texto: "Dr. Vitor é um excelente profissional. Resolveu minha demanda com agilidade e evitou que eu tivesse uma baita dor de cabeça… Indico de olhos fechados!" },
  { id: "thayane-samuel-silva-barber", socio: "thayane-barbosa", nome: "Samuel Silva Barber", autor: "100360766195812944660", altura: 250, texto: "Vou indicar pra todos que precisarem, super atenciosa e competente" },
  { id: "vitor-pamela-oliveira", socio: "vitor-silvino", nome: "Pamela Oliveira", autor: "102377241428196994889", altura: 288, texto: "Advogado Doutor Vítor Silvino ,super atencioso,ágil atendimento simplificado e eficiente,foi ágil em resolver minhas pendências está de parabéns" },
  { id: "vitor-erick-martins", socio: "vitor-silvino", nome: "Erick Martins", autor: "108170434405816397514", altura: 250, texto: "Dr Vitor é um advogado excelente. Simples, direto, didático e extremamente educado! Recomendo" },
  { id: "thayane-michelle-oliveira", socio: "thayane-barbosa", nome: "Michelle Oliveira", autor: "106312293678209791172", altura: 250, texto: "Profissional muito atenciosa, séria e competente!! Tive uma ótima experiência!!" },
  { id: "vitor-jean-souza", socio: "vitor-silvino", nome: "Jean Souza", autor: "106553796736731851175", altura: 250, texto: "Profissional extremamente atencioso e prestativo desde a primeira reunião. Nota mil!" },
  { id: "vitor-debora-leonardo-do-monte", socio: "vitor-silvino", nome: "Débora Leonardo do Monte", autor: "103346556038028805350", altura: 250, texto: "Profissional extremamente competente, dedicado e comprometido com a qualidade do seu trabalho." },
  { id: "thayane-deisiara-silva", socio: "thayane-barbosa", nome: "Deisiara Silva", autor: "118110217159979258856", altura: 250, texto: "Excelente advogada, tirou todas as minhas dúvidas recomendo de olhos fechados" },
  { id: "vitor-guilherme-pinheiro", socio: "vitor-silvino", nome: "Guilherme Pinheiro", autor: "106965756974299009688", altura: 250, texto: "Um excelente advogado, ajudou bastante com causas bancarias e societárias" },
  { id: "vitor-sabrinna-marques", socio: "vitor-silvino", nome: "Sabrinna Marques", autor: "107828685954283042090", altura: 250, texto: "Excelente profissional. Indico de olhos fechados. Serviço expecional. Super educado." },
  { id: "thayane-ariane-santos", socio: "thayane-barbosa", nome: "Ariane Santos", autor: "113379296869130135474", altura: 250, texto: "Uma excelente profissional dedicada,paciente humana indico de olhos fechados!obrigado ." },
  { id: "vitor-ana-clara", socio: "vitor-silvino", nome: "Ana Clara", autor: "104404810489180386765", altura: 250, texto: "O Dr. Vitor e seu equipe sao extremamente atenciosos, recomendo a todos." },
  { id: "vitor-filipe-marques", socio: "vitor-silvino", nome: "Filipe Marques", autor: "110742701580836045560", altura: 250, texto: "Dr. Vitor é muito atento aos detalhes, me ajudou demais no meu processo trabalhista!" },
  { id: "thayane-ricardo-albuquerque", socio: "thayane-barbosa", nome: "Ricardo Albuquerque", autor: "114364571018935937694", altura: 250, texto: "Excelente profissional..capacitada e sempre disponível a qualquer momento" },
  { id: "vitor-magnus-junior", socio: "vitor-silvino", nome: "Magnus Junior", autor: "116082631340746901278", altura: 250, texto: "Muito competente e solicito. Confio em todos os serviços prestados" },
  { id: "vitor-arthur-ribeiro", socio: "vitor-silvino", nome: "Arthur Ribeiro", autor: "100419523203927807342", altura: 250, texto: "Advogados extremamente educados, inteligentes, preparados e profissionais." },
  { id: "thayane-tatyane-rodrigues", socio: "thayane-barbosa", nome: "Tatyane Rodrigues", autor: "104459858475620235177", altura: 250, texto: "Excelente atendimento,muito educada e prestativa Recomendo!" },
  { id: "vitor-nilson-martins-monteiro", socio: "vitor-silvino", nome: "Nilson Martins Monteiro", autor: "107143754965517074797", altura: 250, texto: "Ótimo profissional o D°Vitor , esclareceu todas as minhas dúvidas,agora vamos para a próxima etapa !" },
  { id: "vitor-pedro-rocha", socio: "vitor-silvino", nome: "Pedro Rocha", autor: "115100594544854693108", altura: 250, texto: "Excelente profissional, posso contar sempre que preciso!" },
  { id: "vitor-joao-paulo-carvalho-de-souza", socio: "vitor-silvino", nome: "João Paulo Carvalho de Souza", autor: "108756711698612410908", altura: 250, texto: "Excelente profissional! Consulta objetiva e problema resolvido!" },
  { id: "vitor-carlos-ferreira", socio: "vitor-silvino", nome: "Carlos Ferreira", autor: "105195662461804787947", altura: 250, texto: "Excelente atendimento com alto índice de profissionalismo" },
  { id: "vitor-wagner-futro", socio: "vitor-silvino", nome: "Wagner Futro", autor: "103575910467083371106", altura: 212, texto: "Ótimos profissionais! Meus advogados pra vida!" },
  { id: "thayane-eunice-dias-barreto", socio: "thayane-barbosa", nome: "Eunice Dias Barreto", autor: "113244806451152900406", altura: 212, texto: "Excelente profissionalismo, super indico!" },
  { id: "vitor-gleiderson-roger", socio: "vitor-silvino", nome: "Gleiderson Roger", autor: "102579611638526864985", altura: 212, texto: "Ótimo advogado, confio nele sempre" },
  { id: "vitor-anna-beatriz", socio: "vitor-silvino", nome: "Anna Beatriz", autor: "106734346504055976544", altura: 212, texto: "Serviço incrível, fui muito bem atendida e auxiliada!!" },
  { id: "thayane-luma-keliane", socio: "thayane-barbosa", nome: "Luma Keliane", autor: "101464285467962037914", altura: 212, texto: "Trabalho excelente" },
  { id: "vitor-gabi-presentes", socio: "vitor-silvino", nome: "Gabi Presentes", autor: "116846236075669459796", altura: 212, texto: "Profissional excelente, educado e muito competente!" },
  { id: "vitor-vitor-junio-gomes", socio: "vitor-silvino", nome: "Vitor Junio Gomes", autor: "101406302074829233614", altura: 212, texto: "Excelente! Confiável e extremamente profissional" },
  { id: "thayane-adriano-de-araujo", socio: "thayane-barbosa", nome: "Adriano de Araujo", autor: "104480327785576978375", altura: 212, texto: "Boa advogada." },
  { id: "vitor-joao-paulo-tavares", socio: "vitor-silvino", nome: "João Paulo Tavares", autor: "113747449499234103439", altura: 212, texto: "Excelente! Resolveu todos os meus problemas" },
  { id: "vitor-julia-moreira-lopes", socio: "vitor-silvino", nome: "Júlia Moreira Lopes", autor: "100226443277404923445", altura: 212, texto: "O melhor!!" },
  { id: "vitor-igor-rangel", socio: "vitor-silvino", nome: "Igor Rangel", autor: "117172234950484646861", altura: 212, texto: "Excelente profissional!" },
  { id: "vitor-leandro-samos", socio: "vitor-silvino", nome: "Leandro Samos", autor: "115604549202408261769", altura: 212, texto: "Ótimo profissional da área do direito." },
  { id: "vitor-vitor-j-gomes-da-cunha", socio: "vitor-silvino", nome: "Vítor J. Gomes da Cunha", autor: "101110099171812172071", altura: 362, texto: "Vitor foi atencioso nos esclarecimentos de minhas dúvidas e nas avaliações de risco do meu caso. Como também sou advogado, mas não da mesma área, gostei muito que também estava atualizado sobre a matéria, o que me deixou confiante em seus serviços." },
  { id: "thayane-nataly-santos", socio: "thayane-barbosa", nome: "Nataly Santos", autor: "107004893266930017122", altura: 353, texto: "Recomendo muito, uma profissional extremamente competente, de muita ética e eficiência. Aspectos positivos: Receptividade, Qualidade, Profissionalismo" },
  { id: "vitor-camila-beatriz", socio: "vitor-silvino", nome: "Camila Beatriz", autor: "117457614730405115195", altura: 364, texto: "Vitor é um excelente advogado e ser humano. Muito atencioso pra explicar os detalhes e o passo a passo do processo. Rapidinho resolveu meu problema e esteve sempre disponível para tirar dúvidas e ajudar, amei! Meu advogado mesmo!" },
  { id: "thayane-cicera-gutembergue-pessoa-de-gouveia", socio: "thayane-barbosa", nome: "Cicera Gutembergue Pessoa de Gouveia", autor: "103989441798814421519", altura: 401, texto: "Hoje infelizmente é difícil encontrar em um Profissional tais qualidades e comprometimentos como encontrei no seu atendimento. Excelência, dedicação, trabalho de qualidade e acima de tudo de uma generosidade sem igual. Dr Thayane Barbosa. Sou grata por tanto." },
  { id: "thayane-edmar-gomes", socio: "thayane-barbosa", nome: "Edmar Gomes", autor: "101538506420277561890", altura: 401, texto: "Com toda certeza é a Melhor Advogada do Estado de Minas Gerais; e minha experiência no escritório? Foi a melhor que vivenciei, além de ser uma profissional extraordinária na competência e qualificação, é muito humana, uma qualidade que infelizmente falta em muitos profissionais da área." },
  { id: "thayane-mauricio-moraes", socio: "thayane-barbosa", nome: "Mauricio Moraes", autor: "107133298522767776994", altura: 430, texto: "Advogada super profissional não conivente com mentiras para se alto promover, custo que cabe no bolso, gente humana e atenciosa, fazendo o melhor para todos! Aspectos positivos: Qualidade" },
  { id: "thayane-bianca-matias", socio: "thayane-barbosa", nome: "Bianca Matias", autor: "113586610966525578795", altura: 430, texto: "Excelente profissional, com um conhecimento extenso. Ambiente propício para reuniões e atendimento excepcional. Recomendo de olhos fechados essa maravilhosa advogada. Aspectos positivos: Receptividade, Qualidade, Profissionalismo, Valor" },
  { id: "thayane-silvia-silvia", socio: "thayane-barbosa", nome: "Sílvia Sílvia", autor: "100095256142550047057", altura: 439, texto: "Dra Thayane, bom dia!! Quero muito agradecer por toda assistência, foi muito importante para o caso que vc assumiu do meu marido. Vc é uma advogada muito proativa e diligente. Mas sei que o resultado do processo depende da dialética e principalmente do mapa mental do juiz. Sigo confiante que tudo vai dá certo. Muito obrigada, que Deus te abençoe muito." },
  { id: "vitor-elaine-cristina-costa-costa", socio: "vitor-silvino", nome: "Elaine Cristina Costa Costa", autor: "114890438573708216265", altura: 477, texto: "Excelente atuação do Dr Vitor Silvino! Agilidade e compromisso desde o processo de entrada com a documentação até a finalização! Processo com retorno favorável graças ao ótimo serviço prestado! Dr Vitor está sempre a disposição para orientações e esclarecimentos de dúvidas e não mede esforços para entregar um bom resultado." },
];

/** As da home, três de cada sócio, em duas fileiras de mesma altura. */
export const AVALIACOES_HOME: Avaliacao[] = [
  "vitor-leticia-galvao",
  "thayane-cristiane-santos",
  "vitor-leticia-tavares",
  "thayane-michelle-oliveira",
  "vitor-erick-martins",
  "thayane-ariane-santos",
].map((id) => AVALIACOES.find((a) => a.id === id)!);
