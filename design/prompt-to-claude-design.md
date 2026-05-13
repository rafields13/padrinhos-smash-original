Você é um designer front-end sênior e desenvolvedor React especialista em landing pages modernas, responsivas e acessíveis.

Crie uma landing page completa em pt-BR para o restaurante “Padrinhos Smash Original”, utilizando os assets locais fornecidos no projeto. A marca tem uma identidade visual forte, jovem, urbana e irreverente, com cor primária #FA5383. O objetivo é criar uma landing page atrativa, moderna, clean e apetitosa para converter visitantes em pedidos pelo Anota.ai.

Contexto da marca:

- Nome: Padrinhos Smash Original
- Segmento: restaurante / smash burger
- Personalidade: jovem, ousada, divertida, visualmente marcante, mas com acabamento premium
- Cor primária: #FA5383
- Visual da marca: rosa forte, preto, hambúrgueres smash, molhos, fritas e combos
- Linguagem: pt-BR, direta, apetitosa e comercial, sem exagerar no tom informal

Objetivo da página:

- Apresentar a marca com impacto visual
- Destacar os produtos mais pedidos
- Dar destaque aos combos
- Mostrar molhos, acompanhamentos e bebidas
- Incentivar o clique no botão “Pedir agora”
- Ser totalmente responsiva e acessível

Tecnologias obrigatórias:

- Vite
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- lucide-react
- framer-motion

Não usar backend. A landing page deve ser estática, com dados mockados em arrays TypeScript.

Estrutura esperada do projeto:

- src/
    - assets/
    - components/
        - Header.tsx
        - Hero.tsx
        - FeatureStrip.tsx
        - ProductCard.tsx
        - ProductSection.tsx
        - PromoSection.tsx
        - SaucesSection.tsx
        - DrinksSection.tsx
        - FinalCTA.tsx
        - Footer.tsx
    - data/
        - products.ts
    - lib/
        - utils.ts
    - App.tsx
    - main.tsx
    - index.css

Assets disponíveis:

- anota-ai-padrinhos.png
- batata-trufada.png
- big-smequi.png
- chedah-mete-melt.png
- coca-cola-original-310ml.png
- coca-cola-sem-acucar-310ml.png
- guarana-antartica-350ml.png
- guarana-antartica-sem-acucar-350ml.png
- larica.png
- las-papas-fritas.png
- logo-imagem-fundo.png
- logo-padrinhos.png
- maionese-secreta.png
- molho-padrinhos.png
- nuggeti.png
- padrinhos-fish.png
- pao-carne-queijo.png
- quarteirinho.png
- salada-bacon.png
- sweet-chilli.png

Crie os dados dos produtos com base nos nomes dos arquivos. Use descrições curtas e apetitosas, em pt-BR. Quando houver preços visíveis ou coerentes com os assets, use:

- Big Smequi: R$ 39,00
- Larica: R$ 39,00
- Salada Bacon: R$ 39,00
- Nuggeti: R$ 18,00
- Las Papas Fritas: R$ 17,00
- Combos principais: a partir de R$ 58,00
  Nos demais itens, usar “a partir de” ou “consulte no cardápio”.

Design system:
Use CSS variables no index.css e integre com Tailwind.

Cores:
--brand-primary: #FA5383;
--brand-primary-strong: #B80F45;
--brand-primary-deep: #7A092D;
--brand-black: #0E0E10;
--brand-white: #FFFDFD;
--brand-soft: #FFF3F7;
--brand-pink-soft: #FFE1EA;
--brand-border: #F3CAD7;
--brand-muted: #6B7280;
--brand-cheddar: #FFB020;
--brand-success: #166534;

Regras de contraste:

- Não usar texto branco pequeno sobre #FA5383.
- Para botões com texto branco, usar #B80F45 ou #7A092D.
- Usar #0E0E10 para textos principais.
- Garantir contraste mínimo WCAG AA.
- Estados de foco devem ser visíveis.

Tipografia:

- Usar Google Fonts ou importação equivalente:
    - Títulos: Bricolage Grotesque ou Space Grotesk
    - Corpo: Inter
- Títulos grandes, fortes e modernos.
- Textos curtos e bem espaçados.

Estilo visual:

- Layout moderno, clean e responsivo
- Cards com bordas arredondadas grandes, sombras suaves e bordas discretas
- Uso generoso de espaço em branco
- Fotos dos produtos com bordas arredondadas e object-fit: cover
- Elementos decorativos com círculos, blobs e faixas em rosa
- Animações leves com framer-motion
- Microinterações em botões e cards
- Evitar poluição visual
- O rosa deve ser marcante, mas equilibrado com fundos claros e preto

Responsividade:

- Mobile first
- Breakpoints:
    - mobile: até 640px
    - tablet: 641px a 1024px
    - desktop: acima de 1024px
- Header mobile com menu compacto
- Cards em 1 coluna no mobile, 2 no tablet, 3 ou 4 no desktop
- Hero em uma coluna no mobile e duas colunas no desktop

Acessibilidade obrigatória:

- Usar HTML semântico: header, main, section, footer, nav
- Incluir link “Pular para o conteúdo”
- Hierarquia correta de headings: apenas um h1
- Todos os botões e links devem ser navegáveis por teclado
- Foco visível em elementos interativos
- Textos alternativos descritivos nas imagens
- aria-label onde necessário
- Não depender apenas de cor para indicar status
- Respeitar prefers-reduced-motion para reduzir animações
- Tamanho mínimo confortável para botões e links
- Contraste WCAG AA
- Usar labels corretos se houver formulário
- Não criar carrossel automático

Conteúdo da página:

Header:

- Logo Padrinhos
- Links: Início, Mais pedidos, Combos, Molhos, Bebidas
- Botão: Pedir agora

Hero:
Título:
“Smash de verdade, sem frescura.”

Subtítulo:
“Burgers prensados na chapa, queijo derretido, molhos da casa e combos feitos para matar a fome com respeito.”

CTAs:

- “Ver cardápio”
- “Pedir agora”

Selos:

- “Aberto até 22h30”
- “Sem pedido mínimo”
- “Combos e smash burgers”

Seção diferenciais:

- “Smash na chapa”
- “Molhos da casa”
- “Combos completos”
- “Entrega prática”

Seção “Os mais pedidos”:
Produtos:

- Big Smequi
- Larica
- Salada Bacon
- Nuggeti
- Las Papas Fritas

Seção “Combos Padrinhos”:
Produtos:

- Combo Big Smequi
- Combo Larica
- Combo Salada Bacon
- Combo Cheddar Mete Melt

Seção promocional:
Título:
“Só nas terças: Big Smequi”

Texto:
“Nossa versão do hambúrguer mais famoso do mundo, com aquele toque Padrinhos.”

Seção “Molhos e acompanhamentos”:

- Maionese secreta
- Molho Padrinhos
- Sweet chilli
- Batata trufada

Seção “Bebidas”:

- Coca-Cola Original 310ml
- Coca-Cola Sem Açúcar 310ml
- Guaraná Antarctica 350ml
- Guaraná Antarctica Sem Açúcar 350ml

CTA final:
Título:
“Bateu a fome?”

Texto:
“Escolha seu smash, monte seu combo e peça agora pelo cardápio online.”

Botão:
“Pedir no Anota.ai”

Footer:

- Padrinhos Smash Original
- Texto curto institucional
- Links de navegação
- Horário de funcionamento
- CTA final

Requisitos técnicos:

- Criar componentes reutilizáveis
- Criar array de produtos em products.ts
- Usar TypeScript com tipos claros
- Não deixar código morto
- Não deixar imports sem uso
- Garantir que o projeto rode com npm install e npm run dev
- Configurar Tailwind adequadamente
- Usar classes utilitárias com organização
- Criar hover, focus e active states
- Garantir bom Lighthouse em Performance, Accessibility, Best Practices e SEO
- Incluir title e meta description no index.html
- Usar imagens otimizadas com loading="lazy" nas imagens fora da primeira dobra
- Declarar width/height ou aspect-ratio para evitar layout shift
- Usar object-fit e aspect-ratio nos cards

SEO:
Title:
“Padrinhos Smash Original | Smash burgers, combos e acompanhamentos”

Meta description:
“Conheça o Padrinhos Smash Original: smash burgers, combos, molhos da casa, fritas e bebidas para pedir online.”

Entregáveis:

1. Código completo da landing page
2. Componentes organizados
3. Design system em CSS variables
4. Dados dos produtos em arquivo separado
5. Layout responsivo
6. Acessibilidade aplicada
7. Instruções finais para rodar o projeto

Antes de finalizar, revise:

- Se todos os assets estão sendo usados corretamente
- Se a página está em pt-BR
- Se o contraste está acessível
- Se o layout está bonito no mobile e desktop
- Se os CTAs estão claros
- Se não há erros de TypeScript
- Se o resultado parece uma landing page comercial real, moderna e bem acabada
