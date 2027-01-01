import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ClipboardCheck, FileSearch, ShieldCheck, Truck } from "lucide-react";
import { Breadcrumbs } from "@/components/site/PageHeader";
import { AddToQuote, ProductCard, ProductImage } from "@/components/site/ProductCard";
import { WhatsAppIcon } from "@/components/site/WhatsAppButton";
import { CtaBand } from "@/components/site/CtaBand";
import { productQuery } from "@/lib/catalog.functions";
import { useQuoteBasket } from "@/lib/quote-basket";
import { whatsappUrl } from "@/lib/business";
import { aspName, categoryBy, conditions, engineBy, fuelName, gearboxBy, makeBy, partTypeBy, productDescription, vehicleBy, years, type ProductRow } from "@/lib/taxonomy";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { VEHICLE_INTERIORS, interiorGroup } from "@/content/vehicle-interiors";
import { fixedPrice } from "@/content/fixed-prices";
import { CHECKOUT_ENABLED } from "@/lib/checkout-config";
import { BUSINESS } from "@/lib/business";

/** <title> for long listing names (search results show ~65 characters). The H1 and the listing name stay unchanged. */
function shortTitle(p: { name: string; make: string; veh: string | null }): string {
  let t = p.name;
  const steps: ((s: string) => string)[] = [
    (s) => {
      const v = p.veh ? vehicleBy.get(p.veh) : undefined;
      return v && v.model.includes(" / ") ? s.replace(v.model, v.model.split(" / ")[0] ?? v.model) : s;
    },
    (s) => s.replace(/\s*\([^)]*\)$/, ""),
    (s) => {
      const make = makeBy.get(p.make)?.name;
      return make && s.startsWith(make + " ") ? s.slice(make.length + 1) : s;
    },
  ];
  for (const step of steps) {
    if (t.length <= 65) break;
    t = step(t);
  }
  return t;
}

export const Route = createFileRoute("/part/$slug")({
  staticData: { sitemap: true },
  loader: async ({ context, params }) => {
    const data = await context.queryClient.ensureQueryData(productQuery(params.slug));
    if (!data) throw notFound();
    return { name: data.product.name, description: productDescription(data.product), sku: data.product.sku, cat: data.product.cat, make: data.product.make, veh: data.product.veh, ptype: data.product.ptype };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Part not found" }, { name: "robots", content: "noindex" }] };
    const cat = categoryBy.get(loaderData.cat);
    const fp = fixedPrice(params.slug);
    const productLd = fp
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name: loaderData.name,
          sku: loaderData.sku,
          description: `${loaderData.name}. Version: ${fp.version}.`,
          image: `${BUSINESS.website}${fp.image ?? `/feed/${loaderData.ptype === "headlight" ? "headlight" : loaderData.ptype === "tail-light" ? "taillight" : loaderData.ptype === "wing-mirror" ? "mirror" : "grille"}.png`}`,
          offers: {
            "@type": "Offer",
            url: `${BUSINESS.website}/part/${params.slug}`,
            priceCurrency: "USD",
            price: fp.usd.toFixed(2),
            availability: "https://schema.org/InStock",
            itemCondition: fp.condition === "used" ? "https://schema.org/UsedCondition" : "https://schema.org/NewCondition",
            shippingDetails: { "@type": "OfferShippingDetails", shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "USD" }, shippingDestination: { "@type": "DefinedRegion", addressCountry: "US" } },
          },
        }
      : null;
    return pageHead({
      title: shortTitle(loaderData),
      description: loaderData.description,
      path: `/part/${params.slug}`,
      ld: [
        breadcrumbLd([{ name: "Parts catalog", path: "/parts" }, ...(cat ? [{ name: cat.name, path: `/category/${cat.slug}` }] : []), { name: loaderData.name, path: `/part/${params.slug}` }]),
        ...(productLd ? [productLd] : []),
      ],
    });
  },
  component: PartPage,
});

function Spec({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[9.5rem_1fr] gap-3 border-b border-line px-4 py-2.5 last:border-b-0">
      <dt className="mono pt-0.5 text-[11px] uppercase tracking-[0.08em] text-muted">{label}</dt>
      <dd className="text-[14px]">{children}</dd>
    </div>
  );
}

function PartPage() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(productQuery(slug));
  const basket = useQuoteBasket();
  if (!data) return null;
  const { product: p, related } = data;
  const pt = partTypeBy.get(p.ptype);
  const cat = categoryBy.get(p.cat);
  const v = p.veh ? vehicleBy.get(p.veh) : undefined;
  const e = p.eng ? engineBy.get(p.eng) : undefined;
  const g = p.gbx ? gearboxBy.get(p.gbx) : undefined;
  const make = makeBy.get(v?.make ?? p.make);
  const fitVehicles = e ? e.vehicles.map((id) => vehicleBy.get(id)).filter(Boolean) : [];
  const vi = p.cat === "interior" && v ? VEHICLE_INTERIORS[v.id] : undefined;
  const viGroup = vi ? interiorGroup(p.ptype) : undefined;
  const viText = vi && viGroup ? vi[viGroup] : undefined;
  const inBasket = basket.has(p.slug);
  const fp = fixedPrice(p.slug);
  const usd = (n: number) => `$${n.toFixed(2)}`;
  const wa = fp
    ? whatsappUrl(`Hello Auto Global Supply, I'd like to order: ${p.name} (${p.sku}), ${fp.version}, ${usd(fp.usd)}. My VIN is: `)
    : whatsappUrl(`Hello Auto Global Supply, I'd like a quotation for: ${p.name} (${p.sku}). My VIN is: `);

  return (
    <>
      <div className="border-b border-line bg-panel">
        <div className="wrap py-3.5">
          <Breadcrumbs tone="light" items={[{ name: "Parts catalog", to: "/parts" }, ...(cat ? [{ name: cat.name, to: "/category/$slug", params: { slug: cat.slug } }] : []), { name: p.name }]} />
        </div>
      </div>

      <div className="wrap grid gap-8 py-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:py-12">
        <div className="max-lg:order-last">
          <ProductImage p={p} className="aspect-[4/3] w-full border border-line" />
          {fp?.credit ? (
            <p className="mt-2 text-[12.5px] text-muted">Reference photo of this part fitted to the vehicle ({fp.credit.caption}). Photo: {fp.credit.author}, <a href={fp.credit.source} target="_blank" rel="noopener noreferrer" className="underline">{fp.credit.license}</a>, via Wikimedia Commons, cropped{p.side ? "; opposite-side parts shown mirrored" : ""}. The part supplied is the version listed here.</p>
          ) : !p.image ? <p className="mt-2 text-[12.5px] text-muted">Technical illustration of the part type. Photographs of the actual part are supplied with your quotation.</p> : null}
        </div>

        <div>
          <p className="mono flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-muted">
            <span>{cat?.name}</span>
            <span className="text-ink">SKU {p.sku}</span>
            {p.oem ? <span className="text-ink">OEM ref {p.oem}</span> : null}
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl">{p.name}</h1>
          <p className="mt-3 text-[15px] text-ink-2">
            {v ? `For ${make?.name} ${v.model} ${v.gen}, model years ${years(v)}.` : e ? `For vehicles fitted with the ${e.code} ${e.disp} ${e.layout} ${fuelName(e.fuel).toLowerCase()} engine.` : g ? `Used in: ${g.apps}.` : ""}
          </p>

          {fp ? null : <Link to="/request-a-part" search={{ part: `${p.name} (SKU ${p.sku})`.slice(0, 300) }} className="btn btn-signal btn-lg mt-4 w-full whitespace-normal text-center sm:w-auto">Request a quote for this part</Link>}

          <div className="mt-5 flex flex-wrap gap-1.5">
            {conditions(pt).map((c) => <span key={c} className="tag h-7 px-2.5">{c}</span>)}
          </div>

          {fp ? (
            <div className="panel mt-6 border-l-4 border-l-signal-deep p-5">
              <p className="font-display text-4xl font-bold">{usd(fp.usd)} <span className="text-base font-normal text-muted">USD</span></p>
              <p className="mt-1 text-[14px]"><span className="font-semibold">Version:</span> {fp.version}</p>
              <p className="mt-0.5 text-[14px]"><span className="font-semibold">Condition:</span> {fp.condition === "used" ? "Used original part" : "New aftermarket part"}</p>
              <p className="mt-0.5 text-[14px]"><span className="font-semibold">Shipping:</span> Free to every US state, 1 to 3 business days</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {CHECKOUT_ENABLED ? (
                  <Link to="/checkout" search={{ part: p.slug }} className="btn btn-signal btn-lg">Buy now</Link>
                ) : (
                  <Link to="/request-a-part" search={{ part: `ORDER: ${p.name} (SKU ${p.sku}), ${fp.version}, ${usd(fp.usd)} USD`.slice(0, 300) }} className="btn btn-signal btn-lg">Order now</Link>
                )}
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-lg bg-whatsapp text-white hover:brightness-110"><WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp</a>
              </div>
              <p className="mt-3 text-[13px] text-ink-2">{CHECKOUT_ENABLED ? "In stock. Pay by card at checkout. Add your VIN and we check the fit before we ship." : "Send your order with your VIN. We confirm the fit and email your payment link, then ship."} Need a different version (for example LED instead of halogen)? <Link to="/request-a-part" search={{ part: `${p.name} (SKU ${p.sku}), other version`.slice(0, 300) }} className="underline decoration-signal-deep decoration-2 underline-offset-4">Ask for a quote</Link>.</p>
            </div>
          ) : (
          <div className="panel mt-6 border-l-4 border-l-signal-deep p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-2xl font-bold uppercase">Price on quotation</p>
                <p className="mt-0.5 text-[13px] text-muted">Price, condition, lead time and shipping are confirmed in writing before you order.</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <AddToQuote p={p} size="lg" className={inBasket ? undefined : "btn-line"} />
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-lg bg-whatsapp text-white hover:brightness-110"><WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp</a>
            </div>
            <p className="mt-3 text-[13px] text-ink-2">Need several parts? Added parts go to your <Link to="/quote" className="underline decoration-signal-deep decoration-2 underline-offset-4">quote list</Link>. Send the list with your VIN when you are ready.</p>
          </div>
          )}

          <ul className="mt-6 grid gap-3 text-[13.5px] sm:grid-cols-2">
            {[[FileSearch, "Fitment checked against your VIN"], [ClipboardCheck, fp ? "Fixed price, no quotation needed" : "Written quotation before purchase"], [ShieldCheck, "Warranty terms stated in the quotation"], [Truck, "Free US shipping, 1 to 3 business days"]].map(([Icon, text]) => {
              const I = Icon as typeof Truck;
              return <li key={text as string} className="flex items-center gap-2.5"><I className="h-4.5 w-4.5 shrink-0 text-ink" />{text as string}</li>;
            })}
          </ul>
        </div>
      </div>

      <div className="border-y border-line bg-panel">
        <div className="wrap grid gap-10 py-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:py-14">
          <div>
            <h2 className="text-3xl">About this part</h2>
            <div className="prose-ags">
              {p.note ? <p>{p.note}</p> : null}
              <p>{pt?.d}</p>
              {vi && v ? (
                <>
                  <h3>About the {make?.name} {v.model} {v.gen} interior</h3>
                  <p>{vi.intro}</p>
                  {viText ? <p>{viText}</p> : null}
                  {vi.guide ? <p>Read our guide: <Link to="/guides/$slug" params={{ slug: vi.guide.slug }}>{vi.guide.title}</Link>.</p> : null}
                </>
              ) : null}
              <p>
                Catalog listings describe the part type and the vehicles it is listed for. The exact part number depends on the build of your vehicle, so we confirm it from your VIN before quoting. If more than one version exists for your car, the quotation shows which one we matched and why.
              </p>
              <h3>What to send for a quotation</h3>
              <ul>
                <li><strong>VIN</strong> (17 characters). This settles most fitment questions.</li>
                <li>The <strong>part number</strong> printed on your existing part, if you can read it (<Link to="/guides/$slug" params={{ slug: "how-to-find-your-oem-part-number" }}>how to find your OEM part number</Link>).</li>
                <li>A <strong>photograph</strong> of the part or its label.</li>
                <li>The <strong>condition</strong> you prefer and the <strong>US state</strong> we are shipping to.</li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-3xl">Specification & fitment</h2>
            <dl className="mt-5 border border-line bg-paper">
              <Spec label="Part type">{pt?.n}{p.side ? `, ${p.side} side` : ""}</Spec>
              <Spec label="Category">{cat ? <Link to="/category/$slug" params={{ slug: cat.slug }} className="underline underline-offset-4">{cat.name}</Link> : null}{p.cat === "interior" && v ? <> · <Link to={["dashboard", "dashboard-upgrade-kit"].includes(p.ptype) ? "/dashboards/$make" : "/interior-parts/$make"} params={{ make: v.make }} className="underline underline-offset-4">All {make?.name} {["dashboard", "dashboard-upgrade-kit"].includes(p.ptype) ? "dashboards" : "interior parts"}</Link></> : null}</Spec>
              <Spec label="SKU"><span className="mono">{p.sku}</span></Spec>
              <Spec label="Conditions offered">{conditions(pt).join(", ")}</Spec>
              {v ? (
                <>
                  <Spec label="Make"><Link to="/brands/$slug" params={{ slug: v.make }} className="underline underline-offset-4">{make?.name}</Link></Spec>
                  <Spec label="Model">{v.model}</Spec>
                  <Spec label="Generation"><span className="mono">{v.gen}</span></Spec>
                  <Spec label="Model years">{years(v)}</Spec>
                  {v.engines.length ? <Spec label="Engines in range"><span className="flex flex-wrap gap-1.5">{v.engines.map((c) => <Link key={c} to="/parts" search={{ engine: c }} className="tag hover:border-ink">{c}</Link>)}</span></Spec> : null}
                </>
              ) : null}
              {e ? (
                <>
                  <Spec label="Engine code"><span className="mono">{e.code}</span></Spec>
                  <Spec label="Displacement">{e.disp}</Spec>
                  <Spec label="Layout">{e.layout}</Spec>
                  <Spec label="Fuel">{fuelName(e.fuel)}</Spec>
                  <Spec label="Induction">{aspName(e.asp)}</Spec>
                  <Spec label="About the engine">{e.note}</Spec>
                </>
              ) : null}
              {g ? (
                <>
                  <Spec label="Gearbox">{g.name}</Spec>
                  <Spec label="Type">{g.kind === "dct" ? "Dual-clutch automatic" : "Torque-converter automatic"}</Spec>
                  <Spec label="Applications">{g.apps}</Spec>
                </>
              ) : null}
              <Spec label="Sold by">AUTO SPARE PARTS IMPORT EXPORT LLC, Florida, USA</Spec>
            </dl>

            {fitVehicles.length ? (
              <>
                <h3 className="mt-8 text-xl">Vehicles listed with this engine</h3>
                <div className="mt-3 border border-line bg-paper">
                  {fitVehicles.map((fv) => (
                    <Link key={fv!.id} to="/parts" search={{ make: fv!.make, model: fv!.modelSlug, gen: fv!.genSlug }} className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 text-[14px] last:border-b-0 hover:bg-panel">
                      <span className="font-medium">{fv!.name}</span>
                      <span className="mono text-[11.5px] text-muted">{years(fv!)}</span>
                    </Link>
                  ))}
                </div>
                <p className="mt-2 text-[12.5px] text-muted">Engine variants differ between models and years. This list is a guide. Your VIN confirms the match.</p>
              </>
            ) : null}
          </div>
        </div>
      </div>

      {related.length ? (
        <section className="wrap py-12">
          <p className="eyebrow text-muted">{v ? `More for the ${v.model} ${v.gen}` : e ? `More for the ${e.code}` : "Related"}</p>
          <h2 className="mt-2 text-3xl">Related parts</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{related.map((r: ProductRow) => <ProductCard key={r.slug} p={r} />)}</div>
          {v ? <Link to="/parts" search={{ make: v.make, model: v.modelSlug, gen: v.genSlug }} className="btn btn-line mt-6">All parts for the {v.model} {v.gen}</Link> : null}
        </section>
      ) : null}
      <CtaBand />
    </>
  );
}
