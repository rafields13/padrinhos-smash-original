import { products } from '@/data/products';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeatureStrip from '@/components/FeatureStrip';
import ProductSection from '@/components/ProductSection';
import PromoSection from '@/components/PromoSection';
import SaucesSection from '@/components/SaucesSection';
import DrinksSection from '@/components/DrinksSection';
import StoresSection from '@/components/StoresSection';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <FeatureStrip />
        <ProductSection
          id="mais-pedidos"
          eyebrow="Os mais pedidos"
          title={
            <>
              Pedidos no <span className="text-brand-primary-strong">capricho.</span>
            </>
          }
          lead="Os clássicos que mais saem da chapa todo dia. Vai um?"
          items={products.maisPedidos}
          cols="lg:grid-cols-3"
        />
        <ProductSection
          id="combos"
          eyebrow="Combos Padrinhos"
          title={
            <>
              Combo completo,{' '}
              <span className="text-brand-primary-strong">fome resolvida.</span>
            </>
          }
          lead="Burger + Las Papas Fritas + bebida 310ml. Sem mistério, com sabor."
          items={products.combos}
          cols="lg:grid-cols-4"
        />
        <PromoSection />
        <SaucesSection items={products.molhos} />
        <DrinksSection items={products.bebidas} />
        <StoresSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
