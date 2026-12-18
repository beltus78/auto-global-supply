/**
 * Extra copy for individual /brands/<make> pages (optional, one entry per make).
 * title/description override the generic brand head; body is markdown (##, ###, -, 1., **bold**, [text](/path));
 * faq is shown on the page and as FAQPage JSON-LD. American English, US-only wording, no prices.
 */
export type BrandExtra = {
  title?: string;
  description?: string;
  body: string;
  faq: [string, string][];
};

export const BRAND_EXTRAS: Record<string, BrandExtra> = {
  "rolls-royce": {
    title: "Rolls-Royce Parts Wholesale USA | Cullinan, Ghost, Phantom",
    description:
      "Rolls-Royce parts for US repair shops and dealers: Cullinan, Ghost, Phantom, Wraith and Dawn. VIN check, quotes in USD, free US shipping in 1–3 business days.",
    body: `## Rolls-Royce parts for US repair shops, dealers and body shops

Auto Global Supply sells Rolls-Royce parts from its own stock to trade buyers across the United States: independent European and exotic repair shops, pre-owned luxury dealers, collision and body shops, restyling and upholstery specialists, and chauffeur or limousine fleets that run a Ghost or Phantom every day. Every order starts with a written quotation in USD, the part is matched to the car's VIN before we quote, and shipping is free to every US state, delivered in 1–3 business days by courier, freight or pallet, bulk orders included. See how trade orders work on our [US wholesale auto parts page](/wholesale-auto-parts-usa).

The catalog covers the modern cars US shops actually see in the bay: the **Cullinan** SUV, both generations of the **Ghost**, the **Phantom**, and the **Wraith** coupe and **Dawn** convertible. Listings run from engine, transmission and air suspension parts to body panels, lighting and the cabin parts these cars are known for, such as dashboard assemblies, instrument clusters, steering wheels, seats and center consoles. Availability and quantities are confirmed in each quotation.

## Which Rolls-Royce is it? Generations and chassis codes

Rolls-Royce parts are not shared across the range as freely as the badge suggests. The quickest way to avoid a wrong part is to name the chassis code before anything else:

- **Cullinan (RR31), 2018 on:** the SUV, built on the brand's aluminum "Architecture of Luxury" with all-wheel drive and air suspension. Interior, dashboard and suspension parts are specific to it.
- **Ghost, first generation (RR4), 2010–2020:** shares much of its engineering with the BMW 7 Series of the same period, but trim, dashboard and body parts are Rolls-Royce only.
- **Ghost, second generation (RR21), 2020 on:** moved to the aluminum architecture with all-wheel drive. Very few cabin or body parts carry over from the RR4.
- **Wraith (RR5), 2013–2023 and Dawn (RR6), 2015–2023:** the coupe and convertible related to the first Ghost. Seats, door panels and many trim parts differ between the two because of the convertible roof.
- **Phantom (RR11), 2017 on:** the eighth-generation Phantom, standard and extended wheelbase. Rear-cabin parts often differ between the two lengths.

Every generation above uses a twin-turbo V12 from the same engine family and an eight-speed ZF automatic transmission. Displacement, software and many ancillaries still differ by model and year, so engine and transmission (gearbox) parts are always matched by VIN. Our [ZF 8HP guide](/guides/zf-8hp-gearbox-identify-right-replacement) explains how to identify the exact transmission version.

## What trade buyers order most for Rolls-Royce

### Dashboards, clusters and screens

Dash pads, complete dashboard assemblies, instrument clusters and infotainment displays are the most requested Rolls-Royce cabin parts, usually after heat, sun or water damage or a collision that fired the passenger airbag. Browse them all on [Rolls-Royce dashboards](/dashboards/rolls-royce), for example the [Cullinan RR31 dashboard assembly](/part/rolls-royce-cullinan-rr31-dashboard-assembly) or the [Phantom RR11 instrument cluster](/part/rolls-royce-phantom-rr11-instrument-cluster). Leather color, wood or piano-black veneer and stitching are confirmed on the quote, because they vary from car to car.

### Seats, steering wheels and interior trim

Front seat sets, complete seat sets, rear seat assemblies, steering wheels, center consoles, door panel sets and headliners are listed by generation on [Rolls-Royce interior parts](/interior-parts/rolls-royce), such as the [Ghost RR21 steering wheel](/part/rolls-royce-ghost-rr21-steering-wheel). Steering wheels are supplied without the airbag module, and seats are checked for heating, ventilation and massage wiring before quoting; our [replacement seats guide](/guides/replacement-car-seats-wiring-airbags-fitment) covers what to check.

### Air suspension, brakes and running gear

Air struts, air springs, compressors and valve blocks are steady repeat orders for shops that keep older Ghosts, Wraiths and Phantoms on the road. The [Cullinan RR31 front air strut](/part/rolls-royce-cullinan-rr31-front-air-strut) is a typical example; brake discs, calipers, control arms and wheel bearings are listed for each generation too.

### Body panels, lighting and engine parts

Collision shops order bumpers, hoods, fenders, grilles, headlights and tail lights by generation, and engine and transmission parts are matched to the V12 and ZF version on the VIN. Browse everything in the catalog for [all Rolls-Royce parts](/parts?make=rolls-royce).

## How a Rolls-Royce parts quote works

1. Send the part name and the 17-character VIN through [request a part](/request-a-part), or add the OEM part number if you have it. Our guide on [finding an OEM part number by VIN](/guides/how-to-find-your-oem-part-number) shows where to find it.
2. We match the part to the VIN, including trim color, veneer and electronics coding where it applies.
3. You receive a written quotation in USD with condition, availability and quantities confirmed.
4. After approval the order ships free to any US state, delivered in 1–3 business days. Read the details on our [shipping page](/shipping).

Repair shops, dealers and fleets that order regularly can open a [trade account](/trade) to keep quotes and orders in one place.`,
    faq: [
      [
        "Do you sell Rolls-Royce parts to US repair shops and dealers?",
        "Yes. Auto Global Supply sells Rolls-Royce parts from its own stock to US repair shops, dealers, body shops, parts stores and fleets. Every order starts with a written quotation in USD.",
      ],
      [
        "Which Rolls-Royce models do you list parts for?",
        "Cullinan (RR31), Ghost first generation (RR4) and second generation (RR21), Wraith (RR5), Dawn (RR6) and Phantom (RR11). Parts are listed by generation so the right chassis code is clear before you request a quote.",
      ],
      [
        "Why do you ask for the VIN on Rolls-Royce parts?",
        "Interior color, veneer, electronics and many mechanical parts vary by model year and build options. The VIN lets us confirm the exact part before quoting instead of guessing from the model name.",
      ],
      [
        "How much does shipping cost and how fast is it?",
        "Shipping is free to every US state, bulk orders included, and orders are delivered in 1–3 business days by courier, freight or pallet depending on the size of the part.",
      ],
      [
        "Are Rolls-Royce steering wheels and dashboards supplied with airbags?",
        "Steering wheels are supplied without the airbag module. For dashboards, the quotation states exactly what is included, so ask for the passenger airbag or other modules on the same request if you need them.",
      ],
    ],
  },
};
