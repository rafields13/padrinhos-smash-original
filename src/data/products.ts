import type { Products } from '@/types';
import bigSmequi from '@/assets/big-smequi.png';
import larica from '@/assets/larica.png';
import saladaBacon from '@/assets/salada-bacon.png';
import nuggeti from '@/assets/nuggeti.png';
import lasPapasFritas from '@/assets/las-papas-fritas.png';
import chedahMeteMelt from '@/assets/chedah-mete-melt.png';
import maioneseSecreta from '@/assets/maionese-secreta.png';
import molhoPadrinhos from '@/assets/molho-padrinhos.png';
import sweetChilli from '@/assets/sweet-chilli.png';
import batataTrufada from '@/assets/batata-trufada.png';
import cocaOriginal from '@/assets/coca-cola-original-310ml.png';
import cocaZero from '@/assets/coca-cola-sem-acucar-310ml.png';
import guarana from '@/assets/guarana-antartica-350ml.png';
import guaranaZero from '@/assets/guarana-antartica-sem-acucar-350ml.png';

export const products: Products = {
  maisPedidos: [
    {
      id: 'big-smequi',
      name: 'Big Smequi',
      price: 'R$ 39,00',
      desc: 'Dois smashes na chapa, queijo cheddar derretido, picles e o nosso molho da casa no pão brioche.',
      img: bigSmequi,
      tag: 'Top 1',
    },
    {
      id: 'larica',
      name: 'Larica',
      price: 'R$ 39,00',
      desc: 'Smash duplo, cheddar fundido, cebolas caramelizadas e maionese secreta. Mata a larica de qualquer um.',
      img: larica,
      tag: 'Favorito',
    },
    {
      id: 'salada-bacon',
      name: 'Salada Bacon',
      price: 'R$ 39,00',
      desc: 'Smash, bacon crocante, cheddar, salada fresca, cebola roxa e molho Padrinhos no brioche.',
      img: saladaBacon,
      tag: null,
    },
    {
      id: 'nuggeti',
      name: 'Nuggeti',
      price: 'R$ 18,00',
      desc: 'Nuggets crocantes por fora, suculentos por dentro. Pra começar ou acompanhar o seu combo.',
      img: nuggeti,
      tag: null,
    },
    {
      id: 'papas-fritas',
      name: 'Las Papas Fritas',
      price: 'R$ 17,00',
      desc: 'Batatas douradas, crocantes na medida, douradas em ponto certo. Clássico que nunca falha.',
      img: lasPapasFritas,
      tag: null,
    },
  ],
  combos: [
    {
      id: 'combo-big-smequi',
      name: 'Combo Big Smequi',
      price: 'a partir de R$ 58,00',
      desc: 'Big Smequi + Las Papas Fritas + bebida 310ml. Receita certa pra resolver a fome.',
      img: bigSmequi,
      tag: 'Combo',
    },
    {
      id: 'combo-larica',
      name: 'Combo Larica',
      price: 'a partir de R$ 58,00',
      desc: 'Larica + Las Papas Fritas + bebida 310ml. Combo padrão pra quem chegou com sede e fome.',
      img: larica,
      tag: 'Combo',
    },
    {
      id: 'combo-salada-bacon',
      name: 'Combo Salada Bacon',
      price: 'a partir de R$ 58,00',
      desc: 'Salada Bacon + Las Papas Fritas + bebida 310ml. Crocante, fresco e na medida.',
      img: saladaBacon,
      tag: 'Combo',
    },
    {
      id: 'combo-cheddar',
      name: 'Combo Cheddar Mete Melt',
      price: 'a partir de R$ 62,00',
      desc: 'Cheddar Mete Melt + Las Papas Fritas + bebida 310ml. Pra quem é fã de queijo derretendo na chapa.',
      img: chedahMeteMelt,
      tag: 'Combo',
    },
  ],
  molhos: [
    {
      id: 'maionese-secreta',
      name: 'Maionese Secreta',
      price: 'a partir de R$ 6,00',
      desc: 'Cremosa, levemente defumada. Sua melhor amiga em qualquer combo.',
      img: maioneseSecreta,
    },
    {
      id: 'molho-padrinhos',
      name: 'Molho Padrinhos',
      price: 'a partir de R$ 6,00',
      desc: 'A receita da casa. Aroma, leve picância e identidade Padrinhos.',
      img: molhoPadrinhos,
    },
    {
      id: 'sweet-chilli',
      name: 'Sweet Chilli',
      price: 'a partir de R$ 6,00',
      desc: 'Doce e picante na medida — combina com nuggeti e papas fritas.',
      img: sweetChilli,
    },
    {
      id: 'batata-trufada',
      name: 'Batata Trufada',
      price: 'a partir de R$ 22,00',
      desc: 'Las papas fritas com parmesão, ervas e um toque de azeite trufado.',
      img: batataTrufada,
    },
  ],
  bebidas: [
    {
      id: 'coca-original',
      name: 'Coca-Cola Original 310ml',
      price: 'R$ 8,00',
      desc: 'Geladinha pra acompanhar.',
      img: cocaOriginal,
    },
    {
      id: 'coca-zero',
      name: 'Coca-Cola Sem Açúcar 310ml',
      price: 'R$ 8,00',
      desc: 'Sem açúcar, mesmo sabor.',
      img: cocaZero,
    },
    {
      id: 'guarana',
      name: 'Guaraná Antarctica 350ml',
      price: 'R$ 8,00',
      desc: 'Original do Brasil.',
      img: guarana,
    },
    {
      id: 'guarana-zero',
      name: 'Guaraná Antarctica Sem Açúcar 350ml',
      price: 'R$ 8,00',
      desc: 'Refrescante e sem açúcar.',
      img: guaranaZero,
    },
  ],
};
