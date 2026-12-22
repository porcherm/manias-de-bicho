/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Mania’s de Bicho",
  brand: "Mania’s de Bicho",
  label: "Pet shop",
  theme: "manias",
  headline: "Para cada dia com seu pet.",
  subtitle:
    "Consulte itens para seu amigo e os cuidados divulgados pela loja na Vila Cachoeirinha.",
  cta: "Consultar telefone (a confirmar)",
  listing: "Catálogo",
  route: "catalogo",
  phone: "(51) 99988-4909 (a confirmar)",
  number: "5551999884909",
  whatsapp: false,
  address: "Rua Papa João XXIII, 196",
  district: "Vila Cachoeirinha",
  social: "",
  socialLabel: "Instagram",
  intro:
    "Pet shop de bairro com registro comercial para artigos e alimentos para animais de estimação e perfil comercial associado a cuidados estéticos. Consulte os serviços atuais.",
  photo: "Cão em cenário colorido de cuidado pet, imagem ilustrativa.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Alimentação", "Consulte o item que você procura."],
    ["Acessórios", "Confirme disponibilidade na loja."],
    ["Cuidado", "Pergunte pelos serviços atuais."],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "MB",
  phoneNumber: "5551999884909",
  addressConfirmed: true,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];
