export const ORDER_LINKS = {
  anotaai: 'https://pedido.anota.ai/loja/padrinhos-smash-original',
  ifoodAsaNorte:
    'https://www.ifood.com.br/delivery/brasilia-df/padrinhos-smash-original---107-norte-asa-norte/ca20b31f-3e6f-48f7-b181-757372b9ed3c?UTM_Medium=share',
  ifoodLagoSul:
    'https://www.ifood.com.br/delivery/brasilia-df/padrinhos-smash-original---lago-sul-setor-de-habitacoes-individuais-sul/628ffa62-e1a1-4dbf-b6bf-0f5b5fe12606?UTM_Medium=share',
} as const;

export const ORDER_URL = ORDER_LINKS.anotaai;

// Telefone único compartilhado pelas duas lojas (E.164 sem o +)
export const WHATSAPP_PHONE = '5561999950781';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}`;

export interface Store {
  id: 'asa-norte' | 'lago-sul';
  name: string;
  address: string;
  ifoodUrl: string;
  whatsappUrl: string;
}

export const STORES: Store[] = [
  {
    id: 'asa-norte',
    name: 'Asa Norte',
    address: 'SHCN Comércio Local Norte 107 B, 07 — Plano Piloto, Brasília — DF, 70743-520',
    ifoodUrl: ORDER_LINKS.ifoodAsaNorte,
    whatsappUrl: WHATSAPP_URL,
  },
  {
    id: 'lago-sul',
    name: 'Lago Sul',
    address: 'St. de Habitações Individuais Sul QI 5 — Lago Sul, Brasília — DF, 71615-560',
    ifoodUrl: ORDER_LINKS.ifoodLagoSul,
    whatsappUrl: WHATSAPP_URL,
  },
];

export const INSTAGRAM_URL = 'https://www.instagram.com/padrinhos_smashoriginal/?hl=pt';

export const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#mais-pedidos', label: 'Mais pedidos' },
  { href: '#combos', label: 'Combos' },
  { href: '#molhos', label: 'Molhos' },
  { href: '#bebidas', label: 'Bebidas' },
  { href: '#lojas', label: 'Lojas' },
] as const;
