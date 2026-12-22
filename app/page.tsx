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
