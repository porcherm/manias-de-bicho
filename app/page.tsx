import { business } from "../config/business";
import { seo } from "../lib/seo";
import {
  HeroCopy,
  Photo,
  Features,
  OfferGrid,
  Steps,
  FAQ,
  ContactPanel,
} from "../components/Common";
import Link from "next/link";

export const metadata = seo(
  "/",
  business.label + " em Cachoeirinha",
  business.subtitle,
);

export default function Home() {
  return (
    <>
      <section className="hero manias-hero">
        <div className="wrap hero-inner">
          <HeroCopy eyebrow="Pet shop · Vila Cachoeirinha" />
          <Photo />
        </div>
      </section>
      <Features className="manias-strip" />
      <OfferGrid title="Para a rotina do seu pet" />
      <section className="section manias-routine">
        <div className="wrap">
          <p className="eyebrow">Manias que fazem bem</p>
          <h2>Pequenos cuidados que deixam o dia mais leve.</h2>
          <p>Consulte as categorias da loja e encontre o que combina com a rotina do seu pet.</p>
          <div className="info-stack">
            <div><h3>Rotina</h3><p>Itens para os cuidados de todos os dias.</p></div>
            <div><h3>Passeio</h3><p>Acessórios para acompanhar vocês fora de casa.</p></div>
            <div><h3>Mimo</h3><p>Opções para cuidar e agradar o seu pet.</p></div>
          </div>
        </div>
      </section>
      <section className="special-band manias-band">
        <div className="wrap">
          <div>
            <h2>Reposição sem complicação.</h2>
            <p>
              Confira com a loja a disponibilidade do item que você precisa.
            </p>
          </div>
          <Link className="btn" href="/catalogo">
            Explorar opções
          </Link>
        </div>
      </section>
      <Steps title="Da escolha à consulta" />
      <FAQ />
      <ContactPanel />
    </>
  );
}
