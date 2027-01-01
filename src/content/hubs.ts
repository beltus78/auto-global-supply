// Landing pages for the two priority search themes: dashboards and interior parts.
// Copy here is the main lever for rankings; the scheduled SEO task may extend it.

export type HubFaq = [question: string, answer: string];
export type HubMakeExtra = { title?: string; description?: string; body: string; faq: HubFaq[] };
export type Hub = {
  key: "dashboards" | "interior-parts";
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  types: string[]; // part type slugs listed on the hub
  featuredTypes: string[]; // shown as large tiles
  tableTypes: { s: string; label: string }[]; // columns on brand pages
  sections: { h: string; p: string[]; list?: string[] }[];
  faq: HubFaq[];
  guides: string[];
  /**
   * Optional extra copy for individual /<hub>/<make> pages: title/description override the generic head,
   * body is markdown (##, ###, -, 1., **bold**, [text](/path)), faq replaces the generic FAQ block and is
   * emitted as FAQPage JSON-LD. American English, US-only wording, no prices.
   */
  makeExtras?: Record<string, HubMakeExtra>;
  upgradeCategories: string[];
  makeTitle: (make: string) => string;
  makeDescription: (make: string, models: string, count: number) => string;
  makeIntro: (make: string, models: string) => string;
  searchPhrases: string[];
};

export const HUBS: Record<Hub["key"], Hub> = {
  dashboards: {
    key: "dashboards",
    path: "/dashboards",
    title: "Car Dashboards & Dashboard Upgrade Kits | Auto Global Supply",
    description: "Replacement car dashboards, dashboard upgrade kits, instrument clusters and infotainment screens for Mercedes-Benz, BMW, Range Rover, Porsche and more. Free US shipping in 1 to 3 business days.",
    eyebrow: "Dashboards · clusters · screens · upgrade kits",
    h1: "Car dashboards and dashboard upgrade kits",
    intro: "Replacement dashboard assemblies, complete dashboard upgrade kits, instrument clusters, infotainment screens and steering wheels. Dashboards are our most requested interior part, led by the Mercedes-Benz V-Class and Vito W447.",
    types: ["dashboard", "dashboard-upgrade-kit", "instrument-cluster", "infotainment-screen", "infotainment-head-unit", "infotainment-upgrade", "steering-wheel", "centre-console"],
    featuredTypes: ["dashboard", "dashboard-upgrade-kit", "instrument-cluster", "infotainment-screen"],
    tableTypes: [
      { s: "dashboard", label: "Dashboard" },
      { s: "dashboard-upgrade-kit", label: "Upgrade kit" },
      { s: "instrument-cluster", label: "Cluster" },
      { s: "infotainment-screen", label: "Screen" },
      { s: "steering-wheel", label: "Steering wheel" },
      { s: "centre-console", label: "Console" },
    ],
    sections: [
      {
        h: "Replacement dashboard or upgrade kit?",
        p: [
          "A replacement dashboard is the same design your car left the factory with. It is the right choice after airbag deployment, cracking, sun damage or a fire, when you want the cabin to look and work exactly as before. We match it by steering side, trim color and equipment, so the vents, display and head-up unit line up with what is already in the car.",
          "A dashboard upgrade kit replaces the original design with a later one. On the Mercedes-Benz V-Class and Vito W447, for example, customers fit the later wide-screen dashboard to earlier vans. A kit normally includes the dashboard, vents, screens, center console, controller or touchpad and wiring. Some kits also include the steering wheel and airbag. Because a kit changes the electrical layout, it is a conversion rather than a bolt-on part.",
        ],
      },
      {
        h: "What we check before quoting a dashboard",
        p: ["A dashboard that arrives in the wrong configuration cannot be fitted, so we confirm these points against your VIN first:"],
        list: [
          "Left- or right-hand drive. Dashboards are built for one steering side only.",
          "Trim material and color, including leather-covered or stitched upper sections.",
          "Head-up display, passenger airbag position and knee airbags.",
          "Infotainment generation and screen size, which change the dashboard cut-outs.",
          "For upgrade kits: every component included, the wiring adaptation needed and whether coding is required.",
        ],
      },
      {
        h: "Instrument clusters, screens and head units",
        p: [
          "Digital instrument clusters and infotainment screens fail more often than the dashboard itself. A cluster stores mileage and vehicle data and must be coded to the car by a qualified repair shop after fitting. Screens are matched by size and connector type, and head units by hardware number and region. Send the part number printed on the back of your unit and we can usually identify the replacement straight away.",
        ],
      },
      {
        h: "Shipping a dashboard",
        p: [
          "Dashboards are large and easy to damage, so they travel crated or in reinforced cartons with the vents and screens packed separately. Shipping is free within the US and takes 1 to 3 business days, complete kits and multi-van orders included. The packing method is stated in your quotation.",
        ],
      },
    ],
    faq: [
      ["Do you sell dashboards for the Mercedes V-Class and Vito W447?", "Yes. W447 dashboards and dashboard upgrade kits are the interior parts we are asked for most. We supply replacement dashboards and complete upgrade kits with vents, screens, console, controller and wiring, matched to left- or right-hand drive."],
      ["Is a dashboard upgrade kit plug-and-play?", "No. A kit changes the dashboard design and the wiring behind it, so treat it as a conversion. We check the kit against your VIN and list every component in the quotation, and your installer handles wiring adaptation and coding."],
      ["Can I replace a cracked or airbag-damaged dashboard?", "Yes. We supply replacement dashboards in the original design, matched by steering side, trim color and equipment. After airbag deployment the airbag modules and control unit also need replacing, and we can quote those with the dashboard."],
      ["Do I need coding after replacing an instrument cluster?", "Almost always. Clusters store mileage and vehicle data and must be coded to the car by a qualified repair shop. We match the cluster by part number so that coding is possible."],
      ["What do you need to quote a dashboard?", "Your VIN, the steering side, photographs of the current dashboard and, for upgrade kits, a description or photo of the look you want. The VIN settles most of the fitment questions."],
      ["Do you ship dashboards to every US state?", "Yes, and shipping is free. Dashboards are crated or packed in reinforced cartons and arrive in 1 to 3 business days."],
    ],
    guides: ["mercedes-w447-dashboard-upgrade-guide", "mercedes-s-class-w222-dashboard-peeling-replacement", "ford-f-150-dashboard-replacement-guide", "chevy-tahoe-dashboard-replacement-guide", "dashboard-upgrade-kits-what-to-check-before-ordering", "mercedes-sprinter-dashboard-replacement-w906-w907"],
    makeExtras: {
      "mercedes-benz": {
        body: `## Mercedes Sprinter dashboards: W906 (2007–2018) vs W907 (2019 on)

The Sprinter is the Mercedes-Benz most US fleets, upfitters and camper-van builders work on, and its two generations use completely different dashboards. A part from one will not fit the other, so start with the model year.

- **Sprinter W906, US model years 2007–2018** (sold as Dodge, Freightliner and Mercedes-Benz). The 2014 update brought a standard 5.8-inch dashboard screen, so early and late vans differ in the center of the dash. Listings: [W906 dashboard assembly](/part/mercedes-benz-sprinter-w906-dashboard-assembly), [W906 instrument cluster](/part/mercedes-benz-sprinter-w906-instrument-cluster), [W906 infotainment head unit](/part/mercedes-benz-sprinter-w906-infotainment-head-unit), [W906 dashboard and infotainment upgrade kit](/part/mercedes-benz-sprinter-w906-dashboard-and-infotainment-upgrade-kit).
- **Sprinter W907, US model years 2019 on.** All-new cabin with the MBUX touchscreen, USB-C ports in the dash and steering wheel touch controls. Listings: [W907 dashboard assembly](/part/mercedes-benz-sprinter-w907-dashboard-assembly), [W907 instrument cluster](/part/mercedes-benz-sprinter-w907-instrument-cluster), [W907 infotainment display](/part/mercedes-benz-sprinter-w907-infotainment-display), [W907 dashboard and infotainment upgrade kit](/part/mercedes-benz-sprinter-w907-dashboard-and-infotainment-upgrade-kit).

Within each generation, body type (cargo, crew or passenger), screen, cluster, driver assistance equipment and upfitter changes decide the exact part, so we check the VIN before quoting. Upgrade kits are conversions, not plug-and-play parts. Fleets and upfitters can send one VIN per van for a bulk quotation in USD, with free shipping to every US state in 1–3 business days. Read the [Sprinter dashboard replacement guide](/guides/mercedes-sprinter-dashboard-replacement-w906-w907), see [US wholesale terms](/wholesale-auto-parts-usa) or [request a Sprinter quote](/request-a-part).`,
        faq: [],
      },
      dodge: {
        title: "Dodge Dashboard & Display Parts: Challenger, Charger, Durango",
        description:
          "Dodge dashboards, instrument clusters, Uconnect displays and head units for Challenger, Charger and Durango. VIN-matched, quotes in USD, free US shipping.",
        body: `## Dodge dashboard and display parts for US shops and dealers

This page brings together every Dodge dashboard and display listing in our catalog: complete dashboard assemblies, digital instrument clusters, Uconnect touchscreen displays, head units, OEM-style infotainment upgrades, steering wheels, center consoles and dashboard upgrade kits for the **Challenger (LC)**, **Charger (LD)** and **Durango (WD)**. Auto Global Supply sells from its own stock to trade buyers across the United States, including independent repair shops, collision and body shops, used-car dealers, audio and restyling installers, and rental or police-fleet operators that keep Chargers and Durangos in service. Every order starts with a written quotation in USD, each part is matched to the VIN before we quote, and shipping is free to every US state, delivered in 1–3 business days by courier, freight or pallet. Trade terms are explained on our [US wholesale auto parts page](/wholesale-auto-parts-usa).

## Which Dodge display do you need? Know the model year first

Dodge kept the same three platforms for more than a decade, but each one had a mid-life interior update that changed the dashboard, the cluster and the screen. Naming the model year is the fastest way to avoid a part that will not fit.

### Challenger (LC), 2008–2023

The 2015 model year brought an all-new Challenger interior: a new instrument panel with a **7-inch configurable driver information display** between the speedometer and tachometer, and an **8.4-inch Uconnect touchscreen** in the center stack. A dashboard, cluster or center bezel from a 2008–2014 car does not carry over to a 2015–2023 car, and the reverse is also true. Hellcat, Scat Pack and widebody cars can use different cluster faces and speedometer scales, so the trim on the VIN matters as well.

### Charger (LD), 2011–2023

The Charger was updated for 2015 with a new interior. Depending on trim, it used a **7-inch full-color driver information display** in the cluster and either a **5-inch or 8.4-inch Uconnect touchscreen**, with an electronic shifter across the lineup. Clusters differ by speedometer range (SRT and Scat Pack versions read higher than base cars), and screens differ by size and by navigation. Police-package Chargers carry their own equipment, so fleets should always send the VIN.

### Durango (WD), 2011 on

The 2014 refresh gave the Durango a **7-inch LCD instrument cluster**, a **5-inch or 8.4-inch Uconnect touchscreen** depending on trim and a rotary gear selector. The 2021 refresh went further: a redesigned, driver-focused dashboard and a **10.1-inch Uconnect 5 touchscreen** on most trims, while some trims kept the 8.4-inch screen. That makes three distinct Durango dashboard designs, and a 2021-on dashboard or screen will not drop into an earlier truck.

### Looking for a Ram truck display?

Ram pickups were once sold as the Dodge Ram, which is why many buyers still search for "Dodge" when they need a Ram 1500 or 2500 screen. Ram trucks have been sold under their own brand since the early 2010s, and their dashboards, Uconnect displays and conversion kits are listed separately on [Ram dashboards](/dashboards/ram), for example the [Ram 1500 DT dashboard and infotainment upgrade kit](/part/ram-1500-dt-dashboard-and-infotainment-upgrade-kit) and the [Ram 1500 DT facelift conversion kit](/part/ram-1500-dt-facelift-new-look-conversion-kit).

## Dodge dashboard and display parts in the catalog

### Instrument clusters

Digital clusters are usually replaced after a dead screen, a flickering backlight or water damage. Listings include the [Challenger LC instrument cluster](/part/dodge-challenger-lc-instrument-cluster), the [Charger LD instrument cluster](/part/dodge-charger-ld-instrument-cluster) and the [Durango WD instrument cluster](/part/dodge-durango-wd-instrument-cluster). A cluster stores mileage and vehicle data, so plan for it to be programmed to the car by a qualified repair shop after fitting.

### Uconnect displays and head units

The touchscreen and the radio module behind it are separate parts on these cars. If the screen is cracked, delaminating or no longer responds to touch, the display alone may be enough, such as the [Charger LD infotainment display](/part/dodge-charger-ld-infotainment-display) or the [Durango WD infotainment display](/part/dodge-durango-wd-infotainment-display). If the system will not boot, has no audio or has lost navigation, the fault is often in the head unit, like the [Challenger LC infotainment head unit](/part/dodge-challenger-lc-infotainment-head-unit). Screen size, navigation and the hardware number on the unit all have to match.

### Dashboard assemblies

Complete dashboards are ordered after a passenger airbag deployment, a cracked or sun-faded dash pad, or a cabin fire. Examples are the [Challenger LC dashboard assembly](/part/dodge-challenger-lc-dashboard-assembly), the [Charger LD dashboard assembly](/part/dodge-charger-ld-dashboard-assembly) and the [Durango WD dashboard assembly](/part/dodge-durango-wd-dashboard-assembly). After an airbag deployment, the airbag modules and control unit also need replacing; ask for them in the same request. Our guide on [new, used or upgrade dashboards](/guides/replacement-car-dashboard-new-used-or-upgrade) helps you choose.

### Upgrade kits and OEM-style screen upgrades

Some owners want a later look rather than a like-for-like part: a larger Uconnect screen in an earlier car, or a later dashboard design. We list dashboard and infotainment upgrade kits and OEM-style infotainment upgrades for all three models, for example the [Durango WD dashboard and infotainment upgrade kit](/part/dodge-durango-wd-dashboard-and-infotainment-upgrade-kit). Treat any kit as a conversion, not a plug-and-play part: wiring adaptation and programming are normally needed, and every component is listed in the quotation. Read [what to check before ordering a dashboard upgrade kit](/guides/dashboard-upgrade-kits-what-to-check-before-ordering) first, and see other conversions on [parts and upgrades](/parts-upgrades).

## How a Dodge dashboard or display quote works

1. Send the 17-character VIN and the part you need through [request a part](/request-a-part). Add the part number from the label on the back of the cluster, screen or head unit if you can read it; our guide on [finding an OEM part number](/guides/how-to-find-your-oem-part-number) shows where to look.
2. Tell us the screen size you have now (5, 7, 8.4 or 10.1 inches), whether the car has navigation, and send a photo of the dashboard if the trim color matters.
3. We match the part to the VIN and send a written quotation in USD with condition, availability and quantities confirmed.
4. After approval, the order ships free to any US state, delivered in 1–3 business days. Dashboards travel crated or in reinforced cartons; see our [shipping page](/shipping).

Need seats, consoles or trim as well? Browse [Dodge interior parts](/interior-parts/dodge) or [all Dodge parts](/brands/dodge).`,
        faq: [
          ["Will a 2014 Challenger dashboard or cluster fit a 2015–2023 Challenger?", "No. The 2015 model year brought an all-new Challenger interior with a new instrument panel, a 7-inch cluster display and an 8.4-inch Uconnect screen. Dashboards, clusters and center bezels are not interchangeable between the two designs. Send the VIN and we match the right version."],
          ["Do I need the Uconnect display or the head unit?", "On these Dodge models the touchscreen and the radio module are separate parts. A cracked or unresponsive screen usually needs the display; a system that will not start, has no sound or has lost navigation often needs the head unit. Send the part number from the back of the unit and a short description of the fault."],
          ["Can I put the 10.1-inch Uconnect 5 screen in an older Durango?", "The 2021-on Durango uses a redesigned dashboard around the 10.1-inch screen, so it is not a simple swap into a 2011–2020 truck. Upgrade kits and OEM-style screen upgrades exist; we check what is possible for your VIN and list every component and the wiring and programming involved."],
          ["Does a replacement instrument cluster need programming?", "Almost always. Clusters store mileage and vehicle data and must be programmed to the car by a qualified repair shop. We match the cluster by part number so that programming is possible."],
          ["Where are Ram truck screens and dashboards?", "Ram pickups have their own brand pages. Ram 1500, 1500 Classic, 2500 and 3500 dashboards, Uconnect displays and conversion kits are on our Ram dashboards page."],
          ["Do you ship Dodge dashboards to every US state?", "Yes, and shipping is free. Orders are delivered in 1 to 3 business days by courier, freight or pallet, bulk and fleet orders included."],
        ],
      },
    },
    upgradeCategories: ["Interior & Infotainment"],
    makeTitle: (make) => `${make} Dashboards & Dashboard Kits`,
    makeDescription: (make, models, count) => `${make} dashboards, upgrade kits, instrument clusters and screens for ${models}. ${count} listings, matched to your VIN. Free US shipping.`,
    makeIntro: (make, models) => `Replacement dashboards, dashboard upgrade kits, instrument clusters, infotainment screens, steering wheels and consoles for the ${make} ${models}. Choose your model and generation below. Every dashboard is matched to your VIN for steering side, trim and equipment before we quote.`,
    searchPhrases: ["V-Class W447 dashboard kit", "S-Class W222 dashboard", "G-Class W463A dashboard", "X5 G05 instrument cluster", "Range Rover L405 dashboard"],
  },
  "interior-parts": {
    key: "interior-parts",
    path: "/interior-parts",
    title: "Car Interior Parts: Seats, Dashboards & Trim | Auto Global Supply",
    description: "Car interior parts for BMW, Mercedes-Benz, Range Rover, Porsche and more: seats, dashboards, steering wheels, consoles, door panels, trim and VIP van interiors.",
    eyebrow: "Seats · dashboards · steering wheels · trim · conversions",
    h1: "Car interior parts",
    intro: "Seats and seat sets, dashboards, steering wheels, center consoles, door panels, headliners, trim and complete interior conversions, including VIP interiors for the Mercedes-Benz V-Class, Vito and Sprinter.",
    types: ["front-seat-set", "complete-seat-set", "rear-seat", "dashboard", "dashboard-upgrade-kit", "steering-wheel", "centre-console", "door-panel-set", "headliner", "interior-trim-set", "glove-box", "a-pillar-trim", "sun-visor", "floor-carpet", "door-sill-plate", "interior-upgrade-package", "vip-interior-conversion"],
    featuredTypes: ["complete-seat-set", "dashboard", "steering-wheel", "vip-interior-conversion"],
    tableTypes: [
      { s: "front-seat-set", label: "Front seats" },
      { s: "complete-seat-set", label: "Seat set" },
      { s: "dashboard", label: "Dashboard" },
      { s: "steering-wheel", label: "Steering wheel" },
      { s: "centre-console", label: "Console" },
      { s: "door-panel-set", label: "Door panels" },
    ],
    sections: [
      {
        h: "Interior parts matched to your car's trim",
        p: [
          "Interior parts depend on more than the model. The same car can leave the factory with several seat designs, leather colors, stitching patterns, wood or carbon trims and equipment levels. We match interior parts by VIN and by photographs of your current interior, and for used parts we send photographs of the actual items before you confirm.",
        ],
      },
      {
        h: "Seats and seat sets",
        p: [
          "Front seat pairs, rear seats and complete front-and-rear sets. Heating, ventilation, massage, memory and side airbags all change the seat and its wiring, so we check each function against your vehicle. Complete sets are popular for color changes and for upgrading to a sport or comfort seat design.",
        ],
      },
      {
        h: "Dashboards, steering wheels and consoles",
        p: [
          "Replacement dashboards and dashboard upgrade kits are covered on our dashboards page. Steering wheels are matched by rim design, heating, shift paddles and driver-assistance buttons, and are supplied without the airbag module. Center consoles are matched by color and by the controls they carry.",
        ],
      },
      {
        h: "Interior upgrades and VIP conversions",
        p: [
          "For vans such as the Mercedes-Benz V-Class, Vito and Sprinter we supply complete passenger-cabin conversions: captain chairs, partitions, roof and floor trim, lighting, tables, fridges and entertainment equipment. For cars we supply interior upgrade packages to a later or higher-specification design. Each is specified to your layout and every component is listed in the quotation.",
        ],
        list: [
          "Send photographs of your current interior and describe the result you want.",
          "Tell us the seat layout and any equipment that must stay.",
          "We confirm what can be supplied and what installation involves.",
        ],
      },
    ],
    faq: [
      ["Can you match my interior color?", "Yes. We match by VIN and by photographs of your current interior. For used parts we send photographs of the actual items before you confirm, so you can check the color and condition."],
      ["Do replacement seats come with airbags and electrics?", "Seats are supplied with the functions of the original unit, such as heating, ventilation and memory. Side airbags fitted in the seat are confirmed in the quotation. All electrical connections are checked against your vehicle."],
      ["Do you supply VIP interiors for the V-Class, Vito and Sprinter?", "Yes. We supply complete passenger-cabin conversions built to the layout you specify, including captain chairs, partitions, trim, lighting, tables and entertainment equipment."],
      ["Do steering wheels include the airbag?", "Steering wheels are supplied without the airbag module as standard. If you need an airbag module, ask for it in your request and we will quote it separately where it can be supplied."],
      ["Can I upgrade an older car's interior to a newer design?", "Often, yes. Interior upgrade packages and dashboard kits are available for many models. We check what is possible for your car and list every component and the installation work involved."],
      ["Do you ship interior parts across the US?", "Yes, free to every US state. Seats and dashboards are crated or packed in reinforced cartons and arrive in 1 to 3 business days."],
    ],
    guides: ["mercedes-v-class-vip-interior-conversion-guide", "replacement-car-seats-wiring-airbags-fitment", "car-interior-parts-buying-checklist", "cadillac-escalade-steering-wheel-replacement", "how-to-find-your-oem-part-number", "arizona-nevada-sun-damaged-dashboard-replacement"],
    makeExtras: {
      maserati: {
        title: "Maserati Interior Parts: Ghibli, Levante & Quattroporte Seats",
        description:
          "Maserati interior parts for Ghibli, Levante, Quattroporte and Grecale: seats, dashboards, steering wheels, consoles and trim. VIN-matched, free US shipping.",
        body: `## Maserati interior parts for US repair shops, dealers and restorers

This page collects every Maserati interior listing in our catalog in one place: front seat sets, complete front-and-rear seat sets, rear seats, dashboard assemblies, steering wheels, center consoles, door panel sets, headliners, interior trim sets and interior upgrade packages for the **Ghibli (M157)**, **Levante (M161)**, **Quattroporte (M156)** and **Grecale (M182)**. Auto Global Supply sells from its own stock to trade buyers across the United States: independent European and exotic-car repair shops, collision and body shops, pre-owned luxury dealers reconditioning trade-ins, auto upholstery and restyling shops, and owners working through their own shop. Each request gets a written quotation in USD, every part is matched to the VIN before we quote, and shipping is free to every US state, delivered in 1–3 business days by courier, freight or pallet. Trade terms are on our [US wholesale auto parts page](/wholesale-auto-parts-usa).

## Know the model and the interior generation first

Maserati updated its cabins several times during the life of each model. A seat, dashboard or console from one update can look almost identical to another and still not fit, so the model year and trim on the VIN are the starting point.

### Ghibli (M157) and Quattroporte (M156)

The two sedans share much of their cabin hardware, and they were updated together. For the 2017 model year the Quattroporte received a redesigned dash, an **8.4-inch high-resolution touchscreen** with Apple CarPlay and Android Auto support, rotary volume and function controls and a larger storage bay in the center console, and the Ghibli received the same type of update. The two trim lines introduced then also changed the interior: **GranLusso** cars were offered with Ermenegildo Zegna silk upholstery and open-pore wood, and **GranSport** cars with more heavily bolstered sport seats, Piano Black trim and a sport steering wheel with aluminum shift paddles.

For the 2021 model year both sedans moved to a **10.1-inch central touchscreen** with a curved glass top, running the new Maserati Intelligent Assistant system, and an instrument cluster with analog gauges around a **7-inch TFT display** behind flat anti-glare glass. In practice that gives three center-stack designs for each sedan: early cars, 2017–2020 cars and 2021-on cars. A center console or dashboard from one design will usually not take the screen or controls of another.

### Levante (M161)

Maserati's first SUV arrived in the US for the 2017 model year. It kept an **8.4-inch touchscreen** throughout, but the 2021 update gave it sharper graphics, new software and the same gauge cluster with a 7-inch display behind flat glass. Levante interiors vary more by trim than by year: base, S, GTS and Trofeo cars, GranLusso and GranSport lines, and Zegna Pelletessuta woven-leather options all use different seat covers, stitching, trim inserts and steering wheels.

### Grecale (M182)

The compact SUV came to the US for the 2023 model year in GT, Modena and Trofeo versions with a completely new cabin: a **12.3-inch** digital cluster, a **12.3-inch** upper touchscreen and an **8.8-inch** lower display that replaces the traditional climate buttons. None of its dashboard or console parts are shared with the Levante. At the moment our Grecale interior listing is the [Grecale M182 steering wheel](/part/maserati-grecale-m182-steering-wheel); for other Grecale interior parts, send a request with the VIN.

## Maserati interior parts in the catalog

### Seats and seat sets

Seats are the most requested Maserati interior part, usually after torn or worn side bolsters, a failed heater or ventilation element, a damaged frame after a collision, or a color change. We list front seat sets such as the [Ghibli M157 front seat set](/part/maserati-ghibli-m157-front-seat-set), the [Levante M161 front seat set](/part/maserati-levante-m161-front-seat-set) and the [Quattroporte M156 front seat set](/part/maserati-quattroporte-m156-front-seat-set), complete front-and-rear sets for the [Levante](/part/maserati-levante-m161-complete-seat-set-front-and-rear), [Ghibli](/part/maserati-ghibli-m157-complete-seat-set-front-and-rear) and [Quattroporte](/part/maserati-quattroporte-m156-complete-seat-set-front-and-rear), and the [Levante M161 rear seat assembly](/part/maserati-levante-m161-rear-seat-assembly). Heating, ventilation, memory, power lumbar and seat side airbags all change the seat and its wiring, so we confirm each function against the car. Our guide to [replacement seats, wiring and airbags](/guides/replacement-car-seats-wiring-airbags-fitment) explains what to check.

### Dashboards, steering wheels and center consoles

Dashboard assemblies are ordered after a passenger airbag deployment, sun damage or a cracked or lifting leather dash top. Listings include the [Ghibli M157 dashboard assembly](/part/maserati-ghibli-m157-dashboard-assembly), the [Levante M161 dashboard assembly](/part/maserati-levante-m161-dashboard-assembly) and the [Quattroporte M156 dashboard assembly](/part/maserati-quattroporte-m156-dashboard-assembly); screens, clusters and dashboard upgrade kits are on [Maserati dashboards](/dashboards/maserati). Steering wheels, such as the [Levante M161 steering wheel](/part/maserati-levante-m161-steering-wheel) and the [Quattroporte M156 steering wheel](/part/maserati-quattroporte-m156-steering-wheel), are matched by rim design, heating, shift paddles and driver-assistance buttons and are supplied without the airbag module. Center consoles for the [Ghibli](/part/maserati-ghibli-m157-centre-console), [Levante](/part/maserati-levante-m161-centre-console) and [Quattroporte](/part/maserati-quattroporte-m156-centre-console) are matched by color, trim insert and the controls they carry.

### Door panels, headliners and trim

Door panel sets are listed for the [Ghibli](/part/maserati-ghibli-m157-door-panel-set), [Levante](/part/maserati-levante-m161-door-panel-set) and [Quattroporte](/part/maserati-quattroporte-m156-door-panel-set). For the Levante we also list the [headliner](/part/maserati-levante-m161-headliner), the [interior trim set](/part/maserati-levante-m161-interior-trim-set) and an [interior upgrade package](/part/maserati-levante-m161-interior-upgrade-package) for owners who want a later or higher-specification look. An upgrade package is a conversion, not a plug-and-play part: every component and the work involved are listed in the quotation. Not sure what a part is called? Our [car interior parts names checklist](/guides/car-interior-parts-buying-checklist) explains the terms.

## How a Maserati interior quote works

1. Send the 17-character VIN and the part you need through [request a part](/request-a-part). If you can read a part number on the label of the seat, console or trim panel, add it; our guide on [finding an OEM part number](/guides/how-to-find-your-oem-part-number) shows where to look.
2. Send photos of the current interior, including the seat stitching and the trim inserts, and name the trim line (GranLusso, GranSport, GTS, Trofeo, Modena) if you know it.
3. We match the part to the VIN and send a written quotation in USD with condition, availability and quantities confirmed. For used parts we send photos of the actual items before you confirm.
4. After approval the order ships free to any US state, delivered in 1–3 business days. Seats and dashboards travel crated or in reinforced cartons; see our [shipping page](/shipping).

Need mechanical or body parts as well? See [all Maserati parts](/brands/maserati). Repair shops and dealers buying regularly can open a [trade account](/trade).`,
        faq: [
          ["Will a 2016 Ghibli or Quattroporte console fit a 2017–2020 car?", "Usually not. For the 2017 model year both sedans got a redesigned dash, an 8.4-inch touchscreen and new rotary controls in the center console, and for 2021 a 10.1-inch screen. Consoles, dashboard centers and trim around the screen change with each design. Send the VIN and we match the right version."],
          ["Do Maserati replacement seats come with heating, ventilation and airbags?", "Seats are supplied with the functions of the original unit, such as heating, ventilation and memory, and seat side airbags are confirmed in the quotation. Because these functions change the wiring, we check each one against your VIN."],
          ["Can you match GranLusso, GranSport or Zegna upholstery?", "We match by VIN and by photos of your current interior, including stitching and trim inserts. For used parts we send photos of the actual items before you confirm, so you can check the color, material and condition."],
          ["Are Levante and Grecale interior parts interchangeable?", "No. The Grecale has a completely different cabin with a 12.3-inch cluster, a 12.3-inch upper screen and an 8.8-inch lower display, so its dashboard and console parts are not shared with the Levante."],
          ["Does a Maserati steering wheel include the airbag?", "Steering wheels are supplied without the airbag module as standard. If you need one, ask for it in your request and we will quote it separately where it can be supplied."],
          ["Do you ship Maserati interior parts to every US state?", "Yes, and shipping is free. Orders are delivered in 1 to 3 business days by courier, freight or pallet, bulk and trade orders included."],
        ],
      },
    },
    upgradeCategories: ["Interior & Infotainment", "VIP Interiors", "Seats"],
    makeTitle: (make) => `${make} Interior Parts: Seats, Dashboards & Trim`,
    makeDescription: (make, models, count) => `${make} interior parts for ${models}: seats, dashboards, steering wheels, consoles and door panels. ${count} listings, matched to your VIN.`,
    makeIntro: (make, models) => `Seats, dashboards, steering wheels, center consoles, door panels, headliners and trim for the ${make} ${models}. Choose your model and generation below. Interior parts are matched by VIN and by photographs of your current interior.`,
    searchPhrases: ["X5 G05 front seats", "S-Class W223 steering wheel", "V-Class VIP interior", "Range Rover L405 seats", "Cayenne 9YA dashboard"],
  },
};
