// Model-specific text for interior listings (dashboards, seats, steering wheels, consoles, trim).
// Shown on /part/ pages of the interior category for the vehicle generations below, so the
// top US models get unique, useful text instead of only the shared part-type description.
//
// Rules: US model years, American English, facts checked against manufacturer press releases
// or major US auto media (Dec 2026). No prices, no fixed delivery promises other than the site's
// standard shipping line, no plug-and-play claims, no stock claims.
//
// Keys are vehicle ids from src/data/taxonomy.json (make:model-slug:gen-slug).

export type InteriorGroup = "dash" | "seats" | "wheel" | "console";

export type VehicleInterior = {
  /** Shown on every interior listing for the vehicle. */
  intro: string;
  /** Dashboard assemblies and dashboard & infotainment upgrade kits. */
  dash?: string;
  /** Front seat sets, complete seat sets and rear seats. */
  seats?: string;
  /** Steering wheels. */
  wheel?: string;
  /** Center consoles. */
  console?: string;
  /** Optional related guide on this site. */
  guide?: { slug: string; title: string };
};

const GROUP_BY_PTYPE: Record<string, InteriorGroup> = {
  dashboard: "dash",
  "dashboard-upgrade-kit": "dash",
  "front-seat-set": "seats",
  "complete-seat-set": "seats",
  "rear-seat": "seats",
  "steering-wheel": "wheel",
  "centre-console": "console",
};

export function interiorGroup(ptype: string): InteriorGroup | undefined {
  return GROUP_BY_PTYPE[ptype];
}

const W222: VehicleInterior = {
  intro:
    "The W222 S-Class was sold in the US for model years 2014 to 2020, and every US sedan is the long-wheelbase version. The 2018 model-year update is the main dividing line inside: it brought a new steering wheel with touch-control buttons and updated displays, so parts from early and late cars are not always interchangeable.",
  dash:
    "Most US cars have the widescreen cockpit, two 12.3-inch displays under one glass panel. The dashboard top on these cars is known for lifting or bubbling near the windshield after years of heat. When you ask for a quote, tell us the model year, whether the car has the head-up display, and the trim and wood color, because the dashboard cover and speaker grilles change with them.",
  seats:
    "Front seats range from standard power seats to active multicontour seats with massage, heating and ventilation. Rear seats can be a fixed bench or the Executive package with reclining seats. Seat airbags, occupancy sensors and connectors differ by equipment, so send the VIN and photos of the seat labels.",
  wheel:
    "Steering wheels for 2014 to 2017 cars and 2018 to 2020 cars differ: the later wheel has touch-control buttons and different wiring. Heated wheels, paddle shifters and AMG versions are separate part numbers. The VIN settles which one fits.",
  guide: { slug: "mercedes-s-class-w222-dashboard-peeling-replacement", title: "W222 S-Class dashboard peeling and replacement" },
};

const W223: VehicleInterior = {
  intro:
    "The W223 S-Class arrived in the US for the 2021 model year with a completely new, screen-based interior built around MBUX. Many controls that used to be buttons now sit in the central touchscreen, so dashboard, console and screen parts are closely linked.",
  dash:
    "The center of the dashboard is a 12.8-inch OLED touchscreen in portrait format, with a 12.3-inch driver display behind the wheel (a 3D version is optional). An augmented-reality head-up display is available. Tell us the screens, head-up display and trim on your car when you ask for a quote, because the dashboard and its cut-outs change with them.",
  seats:
    "Rear seating ranges from a fixed bench to Executive reclining seats, and rear screens can be mounted on the front seat backs. Seat airbags (including the rear seat-cushion airbag on Executive seats), massage and ventilation change the part number, so send the VIN.",
};

const GLE_W167: VehicleInterior = {
  intro:
    "The W167 GLE has been sold in the US since the 2020 model year, as a five-seater or with an optional third row. The 2024 model-year update brought a new steering wheel and updated MBUX software, so early and late interior parts can differ.",
  dash:
    "The dashboard carries two 12.3-inch displays side by side. Trim finish, the head-up display and the AMG versions change the dashboard and center stack, so send the VIN and a photo of the dashboard when you ask for a quote.",
  seats:
    "Seat sets depend on the seating layout (two or three rows), front seat equipment (heating, ventilation, massage) and upholstery color. Send the VIN so we can match the layout.",
};

const GLS_X167: VehicleInterior = {
  intro:
    "The X167 GLS has been sold in the US since the 2020 model year. It is a full-size three-row SUV, offered with a second-row bench (seven seats) or second-row captain's chairs (six seats). The Maybach GLS shares the shell but has its own rear interior.",
  dash:
    "The dashboard carries two 12.3-inch displays that read as one wide screen. Trim, the head-up display and the AMG GLS 63 version change the dashboard parts, so tell us the model year and trim when you ask for a quote.",
  seats:
    "Second-row seats differ between the bench and captain's chairs, and front seats change with heating, ventilation and massage. Tell us how many seats your GLS has and send the VIN.",
};

const X5_G05: VehicleInterior = {
  intro:
    "The G05 X5 has been sold in the US since the 2019 model year. The 2024 model-year update changed the dashboard and center console around a new display layout, so 2019 to 2023 cars and 2024-on cars use different dashboard and console parts.",
  dash:
    "2019 to 2023 cars have two separate 12.3-inch displays. From the 2024 model year, a 12.3-inch driver display and a 14.9-inch center screen sit in one bezel running iDrive 8, with a different dashboard and console. Tell us the model year and whether the car is an M Sport or X5 M when you ask for a quote.",
  seats:
    "The X5 can have two or three rows. Front seats vary between standard, sport and multifunction seats, with heating, ventilation and massage options. The 2024 update kept the seat design, but upholstery colors changed, so send the VIN and the color.",
  wheel:
    "The 2024 model-year update brought a new steering wheel. Sport and M wheels, heating and the driver-assistance sensors in the rim change the part number.",
};

const X7_G07: VehicleInterior = {
  intro:
    "The G07 X7 is BMW's three-row SUV, sold in the US since the 2019 model year with second-row captain's chairs or a bench. The 2023 model-year update brought the curved display and a redesigned dashboard and console, so early and late cars use different parts.",
  dash:
    "2019 to 2022 cars have two 12.3-inch displays. From the 2023 model year the X7 uses the curved display, which combines the driver display and center screen in one unit with a new dashboard. Tell us the model year and trim when you ask for a quote.",
  seats:
    "Second-row seats differ between the bench and captain's chairs. Front seats change with heating, ventilation and massage, and colors vary by trim. Tell us the seat layout and send the VIN.",
};

const RANGE_ROVER_L405: VehicleInterior = {
  intro:
    "The L405 Range Rover was sold in the US from the 2013 to the 2021 model year, in standard and long-wheelbase versions. The 2018 model-year update is the main dividing line inside: it brought the Touch Pro Duo screens, a new 12-inch driver display and new front seat frames.",
  dash:
    "2018-on cars have Touch Pro Duo, two stacked 10-inch touchscreens in the center stack. Earlier cars have a single touchscreen and more physical buttons, so the dashboard, center stack and console differ. Tell us the model year and trim (HSE, Autobiography, SVAutobiography) when you ask for a quote.",
  seats:
    "From the 2018 model year the front seats offer up to 24-way adjustment. The rear can have Executive Class seats that recline up to 40 degrees with massage, heating and cooling, mostly on long-wheelbase cars. Send the VIN and tell us whether the car is long-wheelbase.",
};

const RANGE_ROVER_L460: VehicleInterior = {
  intro:
    "The L460 Range Rover has been sold in the US since the 2022 model year, with five seats, or seven seats on long-wheelbase versions, and SV versions with a different rear cabin. Its interior is built around the Pivi Pro system, so dashboard, screen and console parts are closely linked.",
  dash:
    "The dashboard holds a 13.1-inch curved floating touchscreen and a 13.7-inch driver display. Trim and the SV versions change the finishes. Tell us the model year, trim and wheelbase when you ask for a quote.",
  seats:
    "Seat sets depend on the layout (five or seven seats, SV rear seats) and the front seat equipment. Send the VIN so we can match the layout and color.",
};

const F150_P552: VehicleInterior = {
  intro:
    "The P552 F-150 covers the 2015 to 2020 model years. Inside, the parts change mainly with trim (XL, XLT, Lariat, King Ranch, Platinum, Limited), with the front seating (40/20/40 bench or buckets with a floor console) and with the shifter on the column or the console.",
  dash:
    "Dashboards change with the center screen and audio unit, the cluster (a 4.2-inch or 8-inch screen between the gauges), the shifter position and the trim color. Tell us the trim, model year and shifter position when you ask for a quote.",
  seats:
    "Front seats are a 40/20/40 bench or bucket seats with a console. Heated, cooled and massage seats on higher trims use different wiring and airbags. Tell us the cab type (Regular, SuperCab, SuperCrew) and send the VIN.",
  console:
    "Floor consoles come with bucket seats and differ between column-shift and console-shift trucks. Tell us the trim and the shifter position.",
  guide: { slug: "ford-f-150-dashboard-replacement-guide", title: "Ford F-150 dashboard replacement guide" },
};

const F150_P702: VehicleInterior = {
  intro:
    "The P702 F-150 has been sold since the 2021 model year. Higher trims (King Ranch, Platinum, Limited) offer Max Recline front seats, and trucks with a console shifter have a lever that folds flat to open the Interior Work Surface, a fold-out table on the console.",
  dash:
    "The center screen is 8 inches as standard or 12 inches as an option. Behind the wheel, trucks have a 4-inch screen between analog gauges, an 8-inch screen, or a full 12.3-inch digital cluster. The lower dash trim also differs between column-shift and console-shift trucks. Tell us the screen sizes, trim and shifter position when you ask for a quote.",
  seats:
    "Front seats are a bench or bucket seats, and Max Recline seats fold back to nearly flat. Seat airbags, heating, cooling and massage change the part number, so send the VIN and the cab type.",
  console:
    "Console-shift trucks can have the fold-flat shifter and Interior Work Surface. Tell us the trim and the shifter position.",
  guide: { slug: "ford-f-150-dashboard-replacement-guide", title: "Ford F-150 dashboard replacement guide" },
};

const TAHOE_SUBURBAN_T1XX: VehicleInterior = {
  intro:
    "The T1XX Tahoe and Suburban have been sold since the 2021 model year. The 2025 model-year refresh changed the dashboard completely, so 2021 to 2024 trucks and 2025-on trucks use different dashboard and console parts. Fleet and police trucks often have equipment cut-outs that change the dash and console.",
  dash:
    "2021 to 2024 trucks have a 10.2-inch center touchscreen and push-button shift controls on the dash. For the 2021 model year the cluster is mostly analog; from 2022 a 12-inch digital cluster is available. From the 2025 model year the dashboard holds a 17.7-inch screen and an 11-inch cluster, with a column shifter. Tell us the model year, trim and whether the truck has a head-up display when you ask for a quote.",
  seats:
    "Second-row seats are a bench or captain's chairs, and the third row can be manual or power-folding. Front seats change with heating, ventilation and trim color. Tell us the seat layout and send the VIN.",
  console:
    "The center console changed with the 2025 refresh and differs on fleet and police trucks. Tell us the model year and any equipment fitted in the console.",
  guide: { slug: "chevy-tahoe-dashboard-replacement-guide", title: "Chevy Tahoe dashboard replacement guide" },
};

const ESCALADE_T1XL: VehicleInterior = {
  intro:
    "The current Escalade and the long-wheelbase Escalade ESV have been sold since the 2021 model year. The 2025 model-year refresh replaced the dashboard display with a much larger one, so 2021 to 2024 and 2025-on dashboards are not interchangeable.",
  dash:
    "2021 to 2024 trucks have a 38-inch curved OLED display made of three screens: a 14.2-inch cluster, a 16.9-inch center screen and a 7.2-inch touch panel to the left of the wheel. From the 2025 model year a curved pillar-to-pillar display measures 55 inches diagonally. Tell us the model year and trim when you ask for a quote.",
  seats:
    "Second-row seats are a bench or captain's chairs, and rear-seat entertainment uses 12.6-inch screens on the front seat backs. The 2025 Executive Second Row package adds massaging seats. Send the VIN, the seat layout and the interior color.",
  wheel:
    "The 2025 refresh brought a new steering wheel, so 2021 to 2024 and 2025-on wheels are different parts. Trucks with Super Cruise use a wheel with a light bar along the top of the rim, and heated rims and trim materials change the part number too. The VIN settles which one fits.",
  guide: { slug: "cadillac-escalade-steering-wheel-replacement", title: "Cadillac Escalade steering wheel replacement guide" },
};

const SILVERADO_T1XX: VehicleInterior = {
  intro:
    "The T1XX Silverado 1500 has been sold since the 2019 model year. The 2022 model-year refresh gave LT trims and up an all-new interior, while Work Truck and Custom trims kept the earlier design, so the trim decides which dashboard family a truck uses.",
  dash:
    "2022-on LT and higher trims have a 13.4-inch center touchscreen and a 12.3-inch digital cluster. Earlier trucks and 2022-on Work Truck and Custom trims have the earlier dashboard with a smaller screen. Tell us the model year and trim when you ask for a quote.",
  seats:
    "Front seats are a bench or bucket seats with a console, and trucks with bucket seats from the 2022 refresh have an electronic shifter on the console. Send the VIN, cab type and trim.",
};

const RAM_DT: VehicleInterior = {
  intro:
    "The DT Ram 1500 has been sold since the 2019 model year. It uses a rotary shift dial on the dashboard, and the screen size sets which dashboard and center stack a truck has. The 2025 model-year update added larger screens.",
  dash:
    "2019 to 2024 trucks have a 5-inch, 8.4-inch or 12-inch vertical Uconnect screen. From the 2025 model year the center screen is 12 inches or 14.5 inches, with a 12.3-inch digital cluster and an available 10.25-inch front passenger screen. Tell us the screen size, model year and trim when you ask for a quote.",
  seats:
    "Front seats are a bench or bucket seats, and higher trims (Limited, Limited Longhorn, and Tungsten from 2025) have heated, ventilated and massaging seats. Send the VIN, cab type and interior color.",
};

const WRANGLER_JL: VehicleInterior = {
  intro:
    "The JL Wrangler has been sold since the 2018 model year, as a two-door or four-door. The 2024 model-year update changed the dashboard center around a bigger standard screen and added side curtain airbags.",
  dash:
    "2018 to 2023 Wranglers have a 5-inch, 7-inch or 8.4-inch Uconnect screen. From the 2024 model year a 12.3-inch Uconnect 5 touchscreen is standard on every trim, with a different center dashboard. Tell us the model year and screen size when you ask for a quote.",
  seats:
    "Front seats change with trim, heating and upholstery, and from the 2024 model year High Altitude and higher trims have 12-way power front seats. Send the VIN, the number of doors and the trim.",
};

const GRAND_CHEROKEE_WL: VehicleInterior = {
  intro:
    "The WL Grand Cherokee has been sold since the 2021 model year as the three-row Grand Cherokee L and since 2022 as the two-row Grand Cherokee. Higher trims can have a 10.25-inch touchscreen in the dashboard for the front passenger.",
  dash:
    "The dashboard changes with the center screen size, the passenger screen (standard on Summit Reserve, available on Limited, Overland and Summit) and the trim finish. Tell us the model year, trim and whether the car is an L when you ask for a quote.",
  seats:
    "Seat sets depend on two or three rows, second-row bench or captain's chairs, and front seat equipment. Rear-seat entertainment uses two 10.1-inch screens. Send the VIN and the seat layout.",
};

export const VEHICLE_INTERIORS: Record<string, VehicleInterior> = {
  "mercedes-benz:s-class:w222": W222,
  "mercedes-benz:s-class:w223": W223,
  "mercedes-benz:gle:w167": GLE_W167,
  "mercedes-benz:gls:x167": GLS_X167,
  "bmw:x5:g05": X5_G05,
  "bmw:x7:g07": X7_G07,
  "range-rover:range-rover:l405": RANGE_ROVER_L405,
  "range-rover:range-rover:l460": RANGE_ROVER_L460,
  "ford:f-150:p552": F150_P552,
  "ford:f-150:p702": F150_P702,
  "chevrolet:tahoe:t1xx": TAHOE_SUBURBAN_T1XX,
  "chevrolet:suburban:t1xx": TAHOE_SUBURBAN_T1XX,
  "cadillac:escalade:t1xl": ESCALADE_T1XL,
  "cadillac:escalade-esv:t1xl": ESCALADE_T1XL,
  "chevrolet:silverado-1500:t1xx": SILVERADO_T1XX,
  "ram:1500:dt": RAM_DT,
  "jeep:wrangler:jl": WRANGLER_JL,
  "jeep:grand-cherokee:wl": GRAND_CHEROKEE_WL,
};
