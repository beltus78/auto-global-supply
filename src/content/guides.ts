import { REGION_GUIDES } from "./guides-regions";

export type Guide = { slug: string; title: string; excerpt: string; description: string; tags: string[]; published: string; /** Last substantial update, YYYY-MM-DD. */ updated?: string; body: string };

export const GUIDES: Guide[] = [
  {
    slug: "how-to-identify-the-correct-bmw-engine",
    title: "How to Identify the Correct BMW Engine",
    excerpt: "The engine code is stamped on the block and encoded in your VIN. Here is how to read both before ordering.",
    description: "Read your BMW engine code and VIN correctly before buying a replacement engine: where the code is, why the index matters and what photos to send.",
    tags: ["BMW", "Engines"],
    published: "2026-09-12",
    body: `Ordering the wrong engine is expensive, and BMW uses several engine families that look similar from the outside.

## 1. Read the engine code on the block
On most modern BMW engines the code (for example B58, N63, N55) is cast or stamped near the front of the block, close to the cylinder head joint. Clean the area before photographing it.

## 2. Check your VIN
The VIN identifies the exact build of your vehicle, including engine variant, gearbox and factory options. Send it to us and we will confirm which engine index fits.

## 3. Compare the index, not just the family
The same family (B58 for example) covers several indexes with different components. Matching only the family name is not enough on later cars.

## 4. Photograph the ancillaries
Turbocharger position, wiring plugs and mounting brackets vary between applications. Photos let us verify the fit before anything is shipped.`,
  },
  {
    slug: "how-to-find-your-oem-part-number",
    title: "OEM Part Number: What It Is and How to Find It by VIN",
    excerpt: "Where the OEM part number is printed, how to look it up by VIN, how to read Mercedes, BMW, Ford, GM and Mopar numbers, and what to send for a quote.",
    description: "What an OEM (manufacturer) part number is, where it is printed on the part, how to find it by VIN, brand number formats and what to do when it is gone.",
    tags: ["Guides", "OEM"],
    published: "2026-09-12",
    updated: "2026-12-08",
    body: `An OEM part number (also called the manufacturer part number or OE number) is the number the carmaker gives a part in its own parts catalog. It identifies one exact version of that part, for one range of vehicles and options. Two dashboards that look the same can carry different numbers because one has a head-up display opening, a different airbag or another wiring connector.

When you order with the OEM number, there is no guessing. Repair shops, dealers and fleet buyers who send the number with their request get the right part on the first try, and a faster quotation.

## OEM number, OE number, aftermarket number: what is the difference?
- **OEM or manufacturer part number:** the carmaker's own number, used by its dealers. This is the one to look for.
- **OE number:** usually means the same thing. Some catalogs use OE for the number of the original-equipment supplier that made the part for the carmaker.
- **Aftermarket number:** a number given by another brand that makes a replacement. It is cross-referenced to the OEM number, but it is not the same number.
- **VIN:** not a part number. It is the 17-character vehicle identification number. It is the key that unlocks the correct OEM number for your exact vehicle.

## Method 1: find the number printed on the part
Most parts carry the OEM number on a label, a stamp or a molded mark. Clean the area first and take a clear photo in good light. Where to look on common parts:
- **Dashboard assemblies:** on labels on the back or underside of the dash, near the mounting brackets and the passenger airbag area. The dash usually has to be partly removed to see them.
- **Instrument clusters and screens:** on a sticker on the back of the unit, often with a barcode and a hardware or software version.
- **Seats:** on labels under the seat cushion and on the seat frame. The seat airbag carries its own label.
- **Steering wheels:** on the back of the wheel or behind the airbag. Do not remove the airbag yourself: leave it to a qualified technician.
- **Center consoles, door panels and trim:** on the back of the panel, often molded into the plastic.
- **Engines and transmissions:** the engine code is stamped on the block. Transmissions usually carry a tag or plate on the case with the model and serial number.

A part can carry several numbers: the carmaker's number, the supplier's number and a production date. Photograph every label you find and send all of them.

## Method 2: look up the OEM number by VIN
This is the most reliable method, because the VIN tells the parts catalog exactly how your vehicle was built: model year, engine, trim and options.
1. Find the VIN. It is on the driver's side of the dashboard, visible through the windshield, on the driver's door jamb sticker, and on the registration and insurance cards.
2. Give the VIN to a dealer parts counter or enter it in the carmaker's online parts catalog.
3. Pick the part from the diagram. The catalog shows the OEM number that matches your build, and often notes which options change the number.
4. Check for a newer number. Carmakers replace numbers when a part is revised (this is called supersession). The old and new numbers usually fit the same vehicles.

If you send us the VIN, we do this check for you before we quote. You can [request a part](/request-a-part) with only the VIN and a description.

## How to read OEM numbers by brand
Each carmaker uses its own format. Knowing it helps you spot the right number among several on a label:
- **Mercedes-Benz:** usually starts with A followed by 10 digits. The first three digits often show the model series, for example 222 for the W222 S-Class.
- **BMW and MINI:** 11 digits, often printed in groups, for example 51 45 followed by more digits. The first two digits show the main group of the car (51 is body and interior equipment).
- **Ford and Lincoln:** three parts separated by dashes. The prefix shows the model year and vehicle line, the middle is the basic part number and the suffix is the revision.
- **GM (Chevrolet, GMC, Cadillac, Buick):** most numbers are 8 digits with no letters.
- **Mopar (Ram, Jeep, Dodge, Chrysler):** usually 8 digits followed by two letters. The letters show the revision, so 68xxxxxxAB is a later version of 68xxxxxxAA.
- **Land Rover and Range Rover:** newer parts often start with LR followed by 6 digits. Older and some newer parts use other formats.

## What if you cannot find the number?
Labels fade, wear off or sit where you cannot see them without taking the car apart. That is normal, and the VIN is enough for most parts. Send us:
- the VIN (17 characters)
- photos of the part from several angles, including any labels, connectors and mounting points
- for interior parts, the trim, color and any options on the part (screens, head-up display, seat heating, ventilation or massage)
- the quantity, if you are ordering for a fleet or for several vehicles

We confirm the matching part from the VIN and the photos, and the written quotation states which version we matched and why.

## Find parts by vehicle
Looking for a dashboard or interior part? Browse [car dashboards and dashboard upgrade kits](/dashboards) and [interior parts](/interior-parts) by brand, or see how we work with repair shops, dealers and fleets on the [wholesale auto parts page for US buyers](/wholesale-auto-parts-usa). Every order starts with a written quotation, with free US shipping in 1 to 3 business days.`,
  },
  {
    slug: "used-engine-vs-reconditioned-engine",
    title: "Used Engine vs Reconditioned Engine",
    excerpt: "The difference matters for price, warranty and expected life.",
    description: "Used engine or reconditioned engine? What separates them on price, condition and expected life, and how to choose the right one for your car.",
    tags: ["Engines", "Buying"],
    published: "2026-09-12",
    body: `## Used engine
A complete engine removed from a donor vehicle. It is cleaned, inspected and usually compression tested. Price is lower, and condition depends on the donor.

## Reconditioned engine
An engine that has been disassembled, measured and rebuilt with new wear components. Expect a higher price and a longer expected service life.

## Which should you buy?
For an older vehicle or a short-term repair, a tested used engine is often the sensible choice. For a vehicle you intend to keep, a reconditioned unit is usually better value over time.

Always agree the test and warranty terms in writing before payment.`,
  },
  {
    slug: "how-to-check-engine-compatibility-before-buying",
    title: "How to Check Engine Compatibility Before Buying",
    excerpt: "A short checklist that prevents the most common fitment mistakes.",
    description: "A five-point checklist for confirming replacement engine fitment before you pay: VIN, engine code and index, gearbox type, ancillaries and electronics.",
    tags: ["Guides", "Compatibility"],
    published: "2026-09-12",
    body: `Before you confirm an order, check these five points.

1. **VIN**: send it; it settles most questions instantly.
2. **Engine code and index**: the family alone is not enough.
3. **Gearbox type**: bellhousing and flywheel differ between manual and automatic applications.
4. **Ancillaries included**: confirm what is on the engine and what you must transfer.
5. **Electronics**: control modules are often vehicle-matched and may need coding.

Send us the details and we will confirm fitment in writing before dispatch.`,
  },
  {
    slug: "what-information-to-send-when-ordering-a-spare-part",
    title: "What Information Should You Send When Ordering a Spare Part?",
    excerpt: "Send these details and we can usually quote the same day.",
    description: "The information our parts team needs to quote an auto part accurately and quickly: VIN, part number, photos, quantity and delivery address.",
    tags: ["Guides", "Ordering"],
    published: "2026-09-12",
    body: `To quote accurately we need:

- Vehicle make, model and year
- VIN (the single most useful piece of information)
- Engine code, if the part is engine related
- OEM number, if you have it
- Part name or description, plus photos
- Quantity
- Delivery state, city and ZIP code
- Preferred contact: email or WhatsApp

If you do not know the technical name of the part, send a photo. That is usually enough.`,
  },
  {
    slug: "dashboard-upgrade-kits-what-to-check-before-ordering",
    title: "Dashboard Upgrade Kits: What to Check Before Ordering",
    excerpt: "A later-style dashboard is a conversion, not a bolt-on part. These checks keep the project on track.",
    description: "What to confirm before ordering a dashboard or infotainment upgrade kit: steering side, wiring, coding, kit contents and installation.",
    tags: ["Upgrades", "Interior"],
    published: "2026-11-09",
    body: `Dashboard upgrades are among the requests we receive most, especially for the Mercedes-Benz V-Class and Vito W447. They can transform a cabin, and they need more checking than an ordinary part.

## 1. Left- or right-hand drive
Dashboards are built for one steering side. Tell us which you have. It is the first thing we confirm.

## 2. What the kit includes
Kits differ. A typical kit covers the dashboard, vents, screens, center console, controller and wiring. Steering wheels and other components are sometimes included and sometimes not. We list every item in the quotation so nothing is assumed.

## 3. Wiring and coding
A later-design dashboard was made for a later electrical system. Expect wiring adaptation and coding. Ask your installer whether they have done this conversion before, and send us your VIN so we can check the kit against your vehicle.

## 4. Existing equipment
Camera systems, sound systems, climate controls and driver assistance functions all connect through the dashboard. Tell us what your vehicle has so we can flag anything that changes.

## 5. Installation
We supply the kit. Fitting is carried out by your own repair shop, so agree the labor and the timescale with them before you order.`,
  },
  {
    slug: "front-cut-or-individual-parts-after-front-end-damage",
    title: "Front Cut or Individual Parts After Front-End Damage?",
    excerpt: "After a frontal impact you can buy every part separately or one complete front end. Here is how to decide.",
    description: "Front cut or individual parts after front-end damage? When a complete front end makes sense, what it includes and what to confirm before ordering.",
    tags: ["Body", "Buying"],
    published: "2026-11-09",
    body: `A front cut is the complete front section of a donor vehicle: typically the bumper, headlights, hood, wings, front panel and radiator pack, supplied together.

## When a front cut makes sense
- The damage covers many parts at once: bumper, both lights, hood, radiators and supports
- The individual parts are expensive or slow to obtain separately
- You want parts that already match each other in color and specification

## When individual parts are better
- Only two or three components are damaged
- You need new parts for a newer vehicle under insurance repair
- Shipping a large crate across the country is costly compared with the parts needed

## What to confirm
1. **Exactly what is included.** We list every panel and component in the quotation.
2. **Engine included or excluded.** Front cuts are offered both ways.
3. **Specification.** Headlight type, bumper style and radar or camera equipment must match your car.
4. **Photographs.** You receive photographs of the actual unit before you commit.

Send your VIN and photographs of the damage, and we will quote both routes where both are available.`,
  },
  {
    slug: "air-suspension-faults-which-part-do-you-need",
    title: "Air Suspension Faults: Which Part Do You Need?",
    excerpt: "A car sitting low can mean a strut, a compressor or a valve block. Replacing the wrong one is a common mistake.",
    description: "Car sitting low? How to tell whether an air suspension fault points to an air strut, the compressor or the valve block before you order parts.",
    tags: ["Suspension", "Guides"],
    published: "2026-11-09",
    body: `Air suspension parts are among the most requested items for large SUVs and sedans. The symptoms overlap, so it helps to narrow the fault before ordering.

## One corner drops overnight
This usually points to a leak in that corner's air strut or air spring. The compressor is often still healthy.

## The whole car is low and will not rise
Suspect the compressor or its relay. A compressor that has been working against a leak for months often fails as a result, which is why both are frequently replaced together.

## The car rises unevenly or drops after rising
The valve block, which distributes air to each corner, may be leaking internally.

## The compressor runs constantly
There is a leak somewhere in the system. Replacing only the compressor will not last.

## What to send us
- VIN
- Which corner or corners are affected
- Any fault codes your repair shop has read
- Whether the car has adaptive damping

A repair shop diagnosis is always the right first step. With the result, we can quote the correct parts in one go.`,
  },
  {
    slug: "mercedes-w447-dashboard-upgrade-guide",
    title: "Mercedes V-Class & Vito W447 Dashboard Upgrade Guide",
    excerpt: "Fitting the later wide-screen dashboard to an earlier V-Class or Vito: what the kit contains, what changes behind it and what to check first.",
    description: "Planning a Mercedes V-Class or Vito W447 dashboard upgrade? What the kit includes, steering side, wiring, coding and installation explained.",
    tags: ["Mercedes-Benz", "Dashboards", "Upgrades"],
    published: "2026-11-14",
    body: `The Mercedes-Benz V-Class and Vito (W447) have been built since 2014, and the dashboard has changed during that time. The most recent update brought a dashboard with a wide twin-screen display. Owners of earlier vans often want that look without changing the vehicle, which is why W447 dashboard kits are the interior request we receive most.

## What a W447 dashboard kit usually includes
Kits are not all the same. The kits we supply are specified per van, and a typical scope covers:

- The dashboard itself, in the later design
- Air vents to suit the new dashboard
- The infotainment and instrument screens
- The center console
- The controller or touchpad
- The wiring needed to connect the new components

Some packages also include the steering wheel and driver airbag. Your quotation lists every component, so nothing is assumed.

## Check the steering side first
Dashboards are built for left- or right-hand drive only. Tell us which you have. It is the first thing we confirm, because a dashboard for the other side cannot be adapted.

## Wiring and coding
A later dashboard was designed around a later electrical system. Expect your installer to adapt wiring and code the new modules to the van. Plug-and-play fitment is not something we promise. Ask your installer whether they have done a W447 conversion before, and agree the labor and the timescale with them before you order.

## Existing equipment
Cameras, sound systems, climate controls, parking sensors and driver-assistance functions all connect through the dashboard area. Tell us what your van has, including 4MATIC, the trim line and any factory options, so we can flag anything that changes.

## Vito Tourer and V-Class differences
The Vito Tourer and V-Class share the W447 platform but not every interior component. Equipment levels differ, so we check the kit against the VIN rather than the model name alone.

## Going further: complete interiors
Many W447 owners combine the dashboard with seats, a partition, roof trim, lighting and entertainment equipment for a full VIP cabin. These are specified to your layout. See [VIP interior conversions](/parts?part=vip-interior-conversion) and our [parts and upgrades page](/parts-upgrades) for examples of what customers have requested.

## How to get a quotation
Send your VIN, the steering side, photographs of the current dashboard and a photo or description of the look you want. You can [request a quote here](/request-a-part) or browse [W447 dashboard listings](/dashboards/mercedes-benz).`,
  },
  {
    slug: "replacement-car-dashboard-new-used-or-upgrade",
    title: "Replacement Car Dashboard: New, Used or Upgrade Kit?",
    excerpt: "After airbag deployment, cracking or sun damage you have three routes. Here is how to choose between them.",
    description: "Choosing a replacement car dashboard after cracks, sun damage or airbag deployment: new, used or an upgrade kit, and what to check before you buy.",
    tags: ["Dashboards", "Buying"],
    published: "2026-11-14",
    body: `A damaged dashboard is one of the more involved interior repairs. You have three routes, and the right one depends on why the dashboard needs replacing and how long you plan to keep the car.

## When a dashboard needs replacing
- **Airbag deployment.** The passenger airbag door often tears the dashboard surface.
- **Cracking and sun damage.** Common on cars kept in hot climates.
- **Fire or water damage.** Usually affects the electronics behind the dashboard too.
- **Style.** Some owners want a later or higher-specification design.

## Option 1: a used dashboard in the original design
A good used dashboard from a donor car keeps the cabin exactly as it was. It is usually the most economical route. Ask for photographs of the actual unit and check the trim color, the stitching and the cut-outs for the display and head-up unit.

## Option 2: a new dashboard in the original design
A new dashboard suits a newer car, or a repair where condition matters most. Availability depends on the model, so the quotation states the lead time.

## Option 3: a dashboard upgrade kit
An upgrade kit replaces the original design with a later one. It changes the look of the cabin, but it is a conversion: wiring adaptation and coding are part of the job. Read our guide to [what to check before ordering a dashboard kit](/guides/dashboard-upgrade-kits-what-to-check-before-ordering).

## What to check whichever route you take
1. **Steering side.** Left- and right-hand drive dashboards are different parts.
2. **Trim color and material.** Match it to the rest of the cabin.
3. **Head-up display and airbag layout.** These change the dashboard shape.
4. **Display size.** The cut-out must match the infotainment generation in the car.
5. **Airbag system.** After deployment, airbag modules and the control unit also need attention. Ask us to quote them with the dashboard.

## Instrument clusters and screens
If only the cluster or the central screen has failed, the dashboard itself may not need replacing. Clusters and screens are matched by part number and coded to the car. Browse [instrument clusters](/parts?part=instrument-cluster) and [infotainment screens](/parts?part=infotainment-screen).

## Getting a quotation
Send your VIN, photographs of the current dashboard and the route you prefer. See all [dashboards and dashboard kits](/dashboards) or [request a quote](/request-a-part).`,
  },
  {
    slug: "car-interior-parts-buying-checklist",
    title: "Car Interior Parts Names & Buying Checklist: Seats, Dash, Trim",
    excerpt: "The names of car interior parts, grouped by area of the cabin, and a checklist of what to confirm before ordering seats, dashboards, consoles or trim.",
    description: "Car interior parts names explained by area: dashboard, center console, door panels, pillars, headliner, seats and cargo trim, plus a checklist for ordering.",
    tags: ["Interior", "Buying"],
    published: "2026-11-14",
    updated: "2026-12-15",
    body: `Two cars of the same model can have very different interiors. Seat design, leather color, stitching, trim inlays and equipment all vary. This guide starts with the names of the main car interior parts, grouped by area of the cabin, so the shop, the parts counter and the customer all mean the same thing. The checklist after it helps you order the right part the first time.

## Car interior parts names, explained in plain English
Interior parts go by different names in different shops and catalogs: a door panel is also a door card or door trim, a headliner is also a roof lining. Below, each part has its common name, the other names you will hear, what it does, and what a trade buyer should check before ordering it.

### Front cabin: dashboard area
- **Dashboard (dash, instrument panel, IP):** the large molded panel across the front of the cabin. It carries the vents, screens, passenger airbag and the instrument cluster. Check the trim material and color, left- or right-hand drive, head-up display opening and passenger airbag type. See [dashboards and dashboard kits](/dashboards).
- **Dashboard top pad (dash cover, crash pad):** the upper skin of the dashboard under the windshield. It is the part that cracks, peels or warps in the sun. On many vehicles it is not sold separately from the dashboard.
- **Instrument cluster (gauge cluster, speedometer cluster):** the display behind the steering wheel showing speed, RPM, fuel and warning lights. Analog or fully digital. It stores vehicle data and must be coded to the car, so send the part number from the label on the back. See [instrument clusters](/parts?part=instrument-cluster).
- **Infotainment screen (head unit display, center display):** the central screen for navigation, audio and settings. Screen size and connector type depend on the infotainment generation. See [infotainment screens](/parts?part=infotainment-screen).
- **Air vents (vent registers, louvers):** the adjustable outlets in the dashboard and console. Usually matched by trim finish.
- **Climate control panel (HVAC controls):** the buttons, knobs or touch panel for heating and air conditioning. Single-, dual- or multi-zone versions are different parts.
- **Glove box (glove compartment):** the lockable storage box in front of the passenger seat. Matched by color, lock type and, on some cars, a cooled compartment. See [glove boxes](/parts?part=glove-box).
- **Knee bolster and lower dash panels:** the trim under the steering column and glove box. On many newer vehicles the driver's knee bolster holds a knee airbag.
- **Steering wheel:** matched by rim design and material, heated rim, shift paddles and driver-assistance buttons. Steering wheels are normally supplied without the airbag module. See [steering wheels](/parts?part=steering-wheel).
- **Steering column shroud:** the plastic covers around the steering column, behind the wheel.

### Center console and floor
- **Center console (console assembly):** the unit between the front seats, with the gear selector, cup holders, storage bin and armrest. Check the color, the controls it carries (rotary controller, gear selector, climate panel) and whether it has a cooled box or wireless charging pad. See [center consoles](/parts?part=centre-console).
- **Shifter bezel (gear selector trim):** the trim surround of the gear lever or selector. It changes with automatic or manual transmission (gearbox) and with the selector design.
- **Armrest lid:** the padded cover on top of the console storage bin. Matched by color and stitching.
- **Carpet (floor covering) and floor mats:** the molded carpet that covers the floor pan, and the removable mats on top. The molded carpet differs between left- and right-hand drive and between front-seat configurations. See [floor carpet sets](/parts?part=floor-carpet).

### Doors and pillars
- **Door panel (door card, door trim panel):** the interior cover of each door, with the armrest, door pull, window switches and speaker grilles. Check the color, inlay finish, speaker system and ambient lighting. See [door panel sets](/parts?part=door-panel-set).
- **Window switch panel (master switch):** the driver's door switch block for all windows and mirrors. Different on cars with power-folding mirrors or memory seats.
- **A-pillar trim:** the covers on the posts either side of the windshield. On many vehicles they contain a curtain airbag and a speaker or tweeter, so they must be the correct version. See [A-pillar trim panels](/parts?part=a-pillar-trim).
- **B-pillar trim:** the covers on the post between the front and rear doors, around the seat belt mounting.
- **C-pillar and D-pillar trim:** the rear pillar covers behind the rear doors, and in SUVs and vans the post at the back of the cargo area.
- **Sill plates (door sill trim, scuff plates):** the trim along the bottom of each door opening, sometimes illuminated or carrying the model name. See [door sill plates](/parts?part=door-sill-plate).

### Roof
- **Headliner (roof lining):** the fabric-covered panel under the roof. Check the color and roof type: standard, sunroof or panoramic roof. See [headliners](/parts?part=headliner).
- **Sun visors:** the flip-down shades above the windshield, with or without lighted vanity mirrors. See [sun visors](/parts?part=sun-visor).
- **Overhead console (dome light console):** the roof unit with interior lights, the sunroof switch and, on some vehicles, garage door or emergency call buttons.
- **Grab handles (assist handles):** the handles above each door, often with coat hooks.

### Seating
- **Front seats:** driver and passenger seats. Heating, ventilation, massage, memory, power adjustment and side airbags all change the seat and its wiring. See [front seat sets](/parts?part=front-seat-set).
- **Rear seats (rear bench, second and third row):** a bench, a split-folding seat or individual captain chairs. See [rear seats](/parts?part=rear-seat) and [complete seat sets](/parts?part=complete-seat-set).
- **Seat covers (seat upholstery, seat trim):** the leather or fabric skin over the seat foam. Matched by color, stitching and perforation.
- **Headrests (head restraints):** some contain active headrest mechanisms or screens for rear entertainment.
- **Seat belts and buckles:** safety parts that should be replaced by part number for the exact seating position.

### Cargo area
- **Trunk or cargo liner (load floor):** the floor panel and carpet in the trunk or cargo area, often covering the spare wheel.
- **Cargo side trim panels (quarter trim):** the side walls of the trunk or cargo area, with tie-downs, lights and power outlets.
- **Cargo cover (tonneau cover, parcel shelf):** the roll-out cover or rear shelf that hides luggage.
- **Rear deck and tailgate trim:** the trim behind the rear seats and the inside cover of the liftgate or tailgate.

### Decorative trim and upgrades
- **Interior trim set (inlays, trim strips):** the decorative strips on the dashboard, console and doors in wood, aluminum, piano black or carbon. See [interior trim sets](/parts?part=interior-trim-set).
- **Ambient lighting:** LED strips in the dashboard, doors and console. Often built into the trim pieces and door panels, so it is matched with them.
- **Interior upgrade packages and VIP conversions:** a refreshed or higher-specification cabin, or a complete passenger-cabin conversion for vans. See [interior upgrades](/parts?part=interior-upgrade-package) and [VIP interior conversions](/parts?part=vip-interior-conversion).

Not every part on this list is carried for every vehicle. If you cannot find a part in the catalog, [request it by name](/request-a-part) with the VIN and a photograph, and availability is confirmed in the quotation.

## The buying checklist: for every interior part
- **VIN.** It identifies the factory trim and equipment.
- **Part number.** Look for a label on the back of the part; see [how to find the OEM part number](/guides/how-to-find-your-oem-part-number).
- **Photographs.** Show the part you are replacing and the cabin around it.
- **Steering side.** Dashboards, consoles, carpets and some trims differ between left- and right-hand drive.
- **Color and material.** Name it if you know it, and photograph it in daylight.

## Seats
- Which functions the seat has: heating, ventilation, massage, memory, electric adjustment
- Whether side airbags are fitted in the seat
- Front pair only, or a [complete front and rear set](/parts?part=complete-seat-set)
- For used seats, ask for photographs of the actual seats before you confirm

## Steering wheels
- Rim design and material
- Heated rim, shift paddles and driver-assistance buttons
- Steering wheels are normally supplied without the airbag module

## Center consoles and door panels
- Trim color and inlay finish
- The controls in the console, such as the controller, gear selector and climate panel
- Speaker system and ambient lighting in the door panels

## Headliners, pillars and trim
- Roof type: standard, sunroof or panoramic roof
- Curtain airbags and speakers in the A-pillar trim
- Inlay finish: wood, aluminum, piano black or carbon

## Upgrades and conversions
Interior upgrade packages and VIP van conversions are specified to your layout. Describe the result you want and the equipment that must stay.

## Ordering for a shop, dealer or fleet
Repair shops, body shops, dealers and fleets often order the same interior part for several vehicles. Send one VIN per vehicle: two trucks that look identical can differ in seat equipment, screen size or color. Quotations are in USD, shipping is free to every US state, and orders, bulk orders included, are delivered in 1 to 3 business days by courier, freight or pallet. See how trade orders work on our [wholesale page for US buyers](/wholesale-auto-parts-usa).

## Common questions
**What are the main interior parts of a car?** The dashboard with its instrument cluster and screen, the steering wheel, the center console, the door panels, the pillar trims, the headliner, the seats, the carpet and the cargo area trim. The glossary above explains each one.

**What is the difference between a dashboard and an instrument panel?** Usually nothing: both names describe the whole panel across the front of the cabin. Some catalogs use "instrument panel" for the dashboard and "instrument cluster" for the gauges behind the steering wheel.

**Is a door card the same as a door panel?** Yes. Door card, door trim panel and door panel all mean the interior cover of the door.

**What is the trim on the posts beside the windshield called?** That is the A-pillar trim. On many vehicles it covers a curtain airbag, so order it by part number.

**Which interior parts need coding after fitting?** Instrument clusters, screens and some control panels store vehicle data and must be coded to the car by a technician. Seats with memory or airbags may also need setup.

## Next step
Browse [all car interior parts](/interior-parts) by brand and model, for example [Mercedes-Benz](/interior-parts/mercedes-benz), [BMW](/interior-parts/bmw) or [Cadillac](/interior-parts/cadillac) interiors, or [send a request](/request-a-part) with your VIN, the part name and photographs.`,
  },
  {
    slug: "mercedes-s-class-w222-dashboard-peeling-replacement",
    title: "Mercedes S-Class W222 Dashboard Peeling: Repair or Replace?",
    excerpt: "The leather-covered upper dashboard on some W222 S-Class cars lifts and curls after long spells of heat. Here are your options and what to check before buying a replacement.",
    description: "W222 S-Class dashboard lifting, curling or peeling? Compare re-bonding, a used dashboard and a new one, and see what to check before you order.",
    tags: ["Mercedes-Benz", "Dashboards"],
    published: "2026-11-17",
    body: `The Mercedes-Benz S-Class W222 was built from 2013 to 2020, with a facelift in 2017. Many cars have a leather-covered upper dashboard, and owners in hot climates regularly report the same fault: the leather starts to lift along the edges, curls back near the windshield and wrinkles across the top of the dashboard. There are usually no tears. The covering simply lets go of the panel underneath.

If that is happening to your car, you have three routes. Which one makes sense depends on how far the damage has gone, how long you plan to keep the car and how close the replacement needs to match.

## Why the dashboard lifts
The upper dashboard is a moulded panel with leather bonded over it. Long periods of strong sun and high cabin temperature soften the adhesive, and the leather shrinks slightly as it dries out. Once an edge lifts, heat gets under it and the problem spreads. Parking in shade and using a reflective windshield shade slows it down, but it does not reverse it.

## Option 1: re-bond the existing covering
An experienced trimmer can sometimes soften the leather and glue it back down. On the W222 this is not a quick job. The dashboard top sits under the windshield and around the display, so the panel normally has to come out to do it properly.

- **Best for:** early lifting along one edge, with the leather still in good condition.
- **Watch out for:** leather that has shrunk. If it no longer covers the panel, re-bonding will not look right.

## Option 2: a used dashboard in the original design
A good used dashboard from a donor car is usually the most economical way to get an undamaged surface. It keeps the cabin exactly as it was.

- Ask for **photographs of the actual unit**, especially the leather along the windshield edge and around the display.
- Check the **trim color and stitching** match the rest of your interior.
- Confirm whether the part is the **complete dashboard assembly** or only the upper section. Listings are not always clear.
- A used dashboard from a car that lived in the same climate may already be starting to lift. Look closely at the edges in the photos.

## Option 3: a new dashboard
A new dashboard suits a car you plan to keep for years, or when the existing one also has other damage. Availability and lead time depend on the exact version, so the quotation states both.

## Pre-facelift or facelift: does it matter?
Yes. The W222 changed in 2017, and the dashboard was updated with it. When ordering a replacement in the original design, match it to your car's model year and equipment. Some owners use the opportunity to fit the later style. That is a conversion rather than a straight swap: the instrument cluster, displays, wiring and coding all need to suit, and it should be planned with your installer.

## What to check before you order
1. **VIN.** It settles the version, trim and equipment.
2. **Steering side.** Left- and right-hand drive dashboards are different parts.
3. **Leather color and stitching.** Photograph the current dashboard in daylight.
4. **Head-up display.** Cars with a head-up display have a different dashboard opening.
5. **Speaker and sensor openings.** Premium sound systems and sun sensors change the cut-outs.
6. **Trim strips.** Wood, aluminum or piano black inlays may need to be ordered separately.

## Fitting
Replacing a W222 dashboard is a repair shop job. The windshield area, airbags, displays and wiring are all involved. Agree the labor and the timescale with your installer before you order, and ask whether they have done one on this model before.

## While the dashboard is out
If the dashboard is coming out anyway, it is a good moment to deal with anything else in that area: a failing display, a worn trim strip or a cracked vent. Our [W222 parts list](/parts?make=mercedes-benz&model=s-class&gen=w222) shows the interior and electrical parts we supply for this model.

## Common questions
**Will the new dashboard lift in the same way?** Any leather-covered dashboard can lift if the car is kept in strong heat for long periods. A new panel starts with fresh adhesive, and shade, a reflective windshield shade and leather care all slow the process down.

**Can I fit a dashboard from a different S-Class version?** Only within the same layout. The coupe and convertible (C217 and A217) are separate models and should be matched on their own, and Maybach and AMG versions can carry different trim. The VIN is the safest guide.

**Do I lose any settings when the dashboard is replaced?** The dashboard panel itself stores nothing. Displays, the instrument cluster and control units do, so keep the originals unless they are also being replaced, and ask your repair shop to check for fault codes after fitting.

**Is it worth replacing the dashboard on an older car?** If the rest of the interior is in good condition, a used dashboard in the original design usually restores the cabin for the lowest cost. If the car also needs seats, trim or displays, look at the interior as a whole before deciding. Our [interior parts for Mercedes-Benz](/interior-parts/mercedes-benz) page lists the options by model.

## How the parts are shipped
A dashboard is large and easy to damage. We ship dashboards crated or in reinforced cartons, with the leather surface protected and loose trims packed separately. Shipping is free within the US and takes 1 to 3 business days. The packing method is stated in the quotation.

## Getting a quotation
Send your VIN, the steering side, photographs of the current dashboard and the route you prefer: used, new or a later-style conversion. Browse [Mercedes-Benz dashboards](/dashboards/mercedes-benz) or all [dashboards and dashboard kits](/dashboards), and [request a quote](/request-a-part) when you are ready.`,
  },
  {
    slug: "mercedes-v-class-vip-interior-conversion-guide",
    title: "Mercedes V-Class VIP Interior Conversion: Planning Guide",
    excerpt: "Captain chairs, a partition, a new roof lining, lighting and screens. How to plan a V-Class or Vito VIP cabin so the parts arrive complete and fit your van.",
    description: "Planning a Mercedes V-Class or Vito W447 VIP interior conversion? Seat layout, partition, trim, lighting, electrics and what to send for a quotation.",
    tags: ["Mercedes-Benz", "Interior", "Upgrades"],
    published: "2026-11-17",
    body: `The Mercedes-Benz V-Class and Vito (W447) are the most common base for VIP and executive van interiors. A full conversion replaces most of the passenger cabin: seats, partition, roof and floor trim, lighting, tables and entertainment equipment. Done well, it turns a people carrier into a mobile office or a chauffeur vehicle. Done without a plan, it leads to parts that do not fit, wiring that has to be redesigned and weeks of delay.

This guide covers what to decide before you request a quotation.

## 1. Decide what the van is for
The use decides the layout.

- **Chauffeur and airport transfers:** two or four captain chairs facing forward, a partition with a screen, and easy entry through the sliding doors.
- **Mobile office or meetings:** face-to-face seating, a fold-out table, power outlets and a screen.
- **Family or private use:** more seats, more storage, and simpler trim that is easy to clean.

Write down how many passengers must travel and where the luggage goes. Every other choice follows from that.

## 2. Choose the seat layout
Captain chairs are the center of most VIP builds. Each chair adds weight and needs a secure mounting. Before you choose a layout, confirm:

- the wheelbase of your van (compact, long or extra long), because it decides how many rows fit
- whether the existing seat rails will be used or new mounting points are needed
- which functions the chairs need: electric recline, leg rest, heating, ventilation or massage
- whether the seats must face forward for the routes you drive. Rules on seating and seat belts vary by state, so check what applies where the van is registered.

## 3. Partition, roof and floor
- **Partition:** separates the driver's cab from the passengers. It can include a screen, a sliding window or a privacy glass panel, and it needs wiring for whatever it carries.
- **Roof lining:** a new headliner, often with a starlight or ambient lighting design, and the routing for lights and air vents.
- **Floor:** new flooring or a raised floor that hides wiring. Raising the floor changes the headroom, so measure it first.

## 4. Electrics and equipment
This is where most conversions run into trouble. Every screen, light, fridge, power outlet and seat motor draws power and needs a route back to the battery. Plan:

- the total electrical load and whether a second battery is needed
- where the wiring will run, and how it will be fused
- which controls the passengers use: a touch panel, switches or a phone app
- how the new equipment connects to the van's existing systems, if at all

Your installer should approve the electrical plan before the parts are ordered.

## 5. The dashboard
Many owners combine a VIP rear cabin with the later-style dashboard at the front. A [W447 dashboard upgrade](/guides/mercedes-w447-dashboard-upgrade-guide) is a separate conversion with its own wiring and coding, so tell us at the start if you want both.

## 6. Kit contents
Ask for a component list, not a description. A good quotation lists every seat, panel, light, screen, cable set and fixing in the package, so you and your installer can check it against the plan. We supply the parts. Fitting is carried out by your own repair shop.

## Common mistakes to avoid
- **Ordering seats before measuring.** Chair width, recline angle and leg rests all need space. Measure the cabin from the partition position to the tailgate first.
- **Forgetting access.** Wide chairs can block the path to the rear row or the luggage area. Check how passengers get in and out through the sliding doors.
- **Leaving the electrics to the end.** Wiring routes are much easier to plan before the roof lining and floor go in.
- **Mixing styles from different suppliers.** Leather color, stitching and wood or carbon finishes rarely match exactly between suppliers. Ordering the trim as one package keeps the cabin consistent.
- **Ignoring weight.** Captain chairs, a partition, a fridge and a second battery add a lot of weight. Check the van's payload with your installer.

## Timeline and shipping
A full conversion is specified, supplied and then installed, and each stage takes time. Seats and trim in a particular color may be made to order. Large items such as chairs and partitions ship crated by freight, so the quotation states the lead time for the whole package. Shipping within the US is free. If the van is needed by a fixed date, tell us at the start so we can plan around it.

## After the conversion
Keep the component list and the wiring plan with the van. They make later repairs and changes much easier, and they help when the van is sold.

## What to send us
- VIN, model (V-Class, Vito Tourer or Vito panel van) and wheelbase
- the seat layout you want, ideally as a simple sketch
- photographs of the current interior
- the equipment list: screens, fridge, tables, lighting, sound
- the US state where the van is registered

See [VIP interior conversions](/parts?part=vip-interior-conversion), the parts we list for the [V-Class W447](/parts?make=mercedes-benz&model=v-class&gen=w447) and examples on our [parts and upgrades page](/parts-upgrades). Browse all [interior parts](/interior-parts), then [request a quote](/request-a-part) with your plan.`,
  },
  {
    slug: "replacement-car-seats-wiring-airbags-fitment",
    title: "Replacement Car Seats: Wiring, Airbags & Fitment Checklist",
    excerpt: "Modern seats carry motors, heaters, sensors and airbags. Use this checklist before you buy replacement front seats or a complete set.",
    description: "Buying replacement car seats? Check airbags, occupant sensors, wiring plugs, functions, rails and trim before you order front seats or a full set.",
    tags: ["Interior", "Seats", "Buying"],
    published: "2026-11-17",
    body: `A front seat used to be a frame, foam and a cover. On a modern car it is also a piece of electrical equipment: motors, heating and ventilation, memory modules, seat-belt sensors and, in many cars, a side airbag. That is why a seat that looks right can still turn on a warning light or leave a function dead once it is fitted.

Use this checklist before you buy replacement seats, whether it is one damaged seat, a matching pair or a complete front and rear set.

## 1. Airbags and safety systems
- **Side airbags in the seat.** Many seats have a side airbag in the backrest. The replacement must have the same airbag arrangement as the original.
- **Occupant detection.** Many passenger seats have a sensor that tells the airbag system whether someone is sitting there. A seat without the right sensor can turn on the airbag warning light.
- **Seat-belt buckle sensors and pretensioners** may be part of the seat assembly.

Airbag components are safety equipment. Have them fitted and checked by a qualified repair shop, and make sure the warning light is off afterwards.

## 2. Functions and wiring
List every function your current seats have, then make sure the replacements match:

- electric adjustment, and how many directions
- memory positions
- lumbar support
- heating and ventilation
- massage
- adjustable side bolsters on sport seats

More functions usually mean more connectors under the seat. A seat with fewer functions than the car expects may need the car's settings changed. A seat with more functions than the car expects may not work without extra wiring and coding.

## 3. Rails and mounting
Seat rails and mounting points are usually shared within a model generation, but not always across generations or body styles. Coupe and convertible seats often differ from sedan seats, for example in how the backrest folds for rear access.

## 4. Trim, color and condition
- Leather color, stitching and perforation pattern
- Headrest design, and whether screens are built into the headrests
- Wear on the outer bolster of the driver's seat, which is the first place to show age

For used seats, always ask for photographs of the actual seats, taken in daylight, before you confirm.

## 5. One seat, a pair or a complete set?
Replacing a single seat is the cheapest option, but matching the color and wear of the other seats can be hard. A [front seat pair](/parts?part=front-seat-set) keeps the front of the cabin consistent. A [complete front and rear set](/parts?part=complete-seat-set) is the usual choice for a color change or an upgrade to sport or comfort seats.

## 6. Upgrading to a different seat design
Fitting seats from a higher trim level, such as sport or comfort seats, is a popular upgrade. Treat it as a conversion: confirm the wiring, the airbag arrangement and the coding with your installer first, and send us the VIN so we can check what the car was built with.

## Common mistakes
- **Buying by model name only.** The same model can be built with several seat designs and equipment levels. The VIN shows what your car has.
- **Ignoring the passenger seat sensor.** It is the most common cause of an airbag warning light after a seat swap.
- **Mixing colors.** Two shades of the same leather color look very different side by side, especially after years of sun. Compare photos in daylight.
- **Forgetting the rear seats.** If you change the front seats to a new color, the rear seats, door panels and center console may also need to match. See [door panels and other interior trim](/interior-parts).
- **Not checking the headrests.** Headrests with built-in screens or adjustable wings must match the seat they go on.

## How seats are shipped
Seats are heavy and bulky. We pack them on pallets or in strong cartons with the leather and the plugs protected. Shipping is free within the US and takes 1 to 3 business days, complete sets included. The packing method is stated in the quotation.

## After fitting
Ask your repair shop to clear and re-check the airbag system, test every function and, where needed, set up the memory positions. Keep the old seats until everything has been checked.

## What to send for a quotation
- VIN and steering side
- photographs of your current seats and the plugs underneath, if you can reach them
- the functions you want
- one seat, a pair or a full set, and the condition you prefer

Browse seats and other [car interior parts by brand](/interior-parts), read our [interior parts buying checklist](/guides/car-interior-parts-buying-checklist), and [request a quote](/request-a-part) when you have the details.`,
  },
  {
    slug: "zf-8hp-gearbox-identify-right-replacement",
    title: "ZF 8HP Gearbox: How to Identify the Right Replacement",
    excerpt: "The ZF eight-speed automatic is fitted to BMW, Audi, Jaguar, Land Rover, Rolls-Royce and more. Here is how to match the exact version before you buy.",
    description: "Replacing a ZF 8HP automatic gearbox? How to read the variant and type plate, why bellhousings differ, and what to send for an exact match.",
    tags: ["Gearboxes", "Buying"],
    published: "2026-11-17",
    body: `The ZF 8HP eight-speed automatic is one of the most widely used gearboxes in modern cars. It is fitted to BMW, Audi, Jaguar, Land Rover, Rolls-Royce, Maserati, Alfa Romeo, Stellantis models and others, behind gas, diesel and hybrid engines. That popularity makes used and remanufactured units easy to find. It also makes it easy to buy the wrong one.

## The family name is not enough
"8HP" is the family. The number that follows tells you the size and torque class:

- **8HP45 / 8HP50 / 8HP51 / 8HP55:** smaller and mid-torque applications
- **8HP70 / 8HP75 / 8HP76:** larger six-cylinder, V8 and diesel applications
- **8HP90 / 8HP95:** the highest-torque versions

The family has also been updated over the years in generations, and the later numbers within each class (for example 8HP50 after 8HP45, or 8HP75 after 8HP70) belong to later generations. A gearbox from a different generation can need a different control unit and different software, even when the size class is the same.

## Why two "identical" gearboxes do not interchange
Even within one variant, the gearbox is built for a specific vehicle and engine:

- **Bellhousing and case:** the bolt pattern, starter position and torque converter depth are specific to the engine. Two 8HP70 gearboxes from different BMW engines can have different bolt patterns.
- **Output flange:** the connection to the propshaft varies between manufacturers and models.
- **All-wheel drive versions** differ from rear-wheel drive versions, including how the transfer case attaches.
- **Mechatronic unit and software:** the control unit inside the gearbox is matched to the vehicle and usually needs coding or adaptation after fitting.

## How to identify your gearbox
1. **Read the type plate.** ZF gearboxes carry a plate or label on the case with the ZF part number and the vehicle manufacturer's number. Photograph it. It is the single most useful piece of information.
2. **Send the VIN.** It confirms the engine, drive type and build date.
3. **Note the engine code** if you have it.
4. **Note the drive type:** rear-wheel drive or all-wheel drive.

With the type plate and the VIN, we can match the replacement to your car rather than to the family name.

## Used, remanufactured or just the mechatronic unit?
- **Used and tested:** removed from a running vehicle. The most economical option.
- **Remanufactured:** rebuilt with new wear parts. Suits a car you plan to keep.
- **Mechatronic unit only:** some faults, such as harsh or erratic shifting, come from the control unit or valve body rather than the mechanical gearbox. A repair shop diagnosis tells you which you need. See [mechatronic units](/parts?part=mechatronic-unit).

## Torque converter and service parts
If the gearbox is being replaced because of contamination or overheating, the torque converter and the oil cooler should be considered at the same time. A new gearbox fitted to a contaminated cooler can fail early. Ask your repair shop, and add the parts to the same quotation if needed.

## Is it really the gearbox?
A gearbox is an expensive part, so it is worth confirming the fault before ordering one. Several problems can look like a failing gearbox:

- **Harsh or delayed shifts** can come from old or low fluid, or from the adaptation values in the control unit, and sometimes improve after a fluid service and a reset.
- **A shudder at low speed** can come from the torque converter rather than the gearbox itself.
- **A gear warning or limp mode** can be caused by a wiring fault, a sensor or the mechatronic unit.
- **Noises** can come from the propshaft, the center bearing, the differential or the engine mounts.

Ask your repair shop for the fault codes and a short description of the symptoms. Send them with your request, and we will tell you whether the complete gearbox, the mechatronic unit or a service kit is the right part to quote.

## The same gearbox under other names
Manufacturers give the 8HP their own names. Stellantis uses its own numbers for the versions it builds under license, and some manufacturers simply call it an eight-speed automatic. The ZF part number on the type plate is what links them, so a photograph of the plate is worth more than the name on a listing.

## Other gearboxes we supply
We also supply Mercedes-Benz 7G-Tronic and 9G-Tronic, Porsche PDK, Audi S tronic and DSG, Aisin and other automatic and dual-clutch gearboxes. The same advice applies: the type plate and the VIN decide the match.

## Fitting
Fitting a gearbox is a repair shop job. Allow for the fluid, the coding or adaptation of the mechatronic unit and a test drive with an adaptation run.

## Getting a quotation
Send photographs of the type plate, your VIN, the engine code and the drive type. Browse [automatic and dual-clutch gearboxes](/parts?part=gearbox), including the [ZF 8HP70](/part/zf-8hp70-automatic-gearbox), and [request a quote](/request-a-part).`,
  },
  {
    slug: "ford-f-150-dashboard-replacement-guide",
    title: "Ford F-150 Dashboard Replacement: What to Check by Generation",
    excerpt: "Cracked, sun-damaged or airbag-deployed F-150 dashboard? How to identify the right replacement for 2009–2014, 2015–2020 and 2021-on trucks before you order.",
    description: "Ford F-150 dashboard replacement for 2009–2014, 2015–2020 and 2021-on trucks: what changes by trim and screen, used vs new, and what to send for a quote.",
    tags: ["Ford", "Dashboards"],
    published: "2026-11-27",
    body: `The Ford F-150 works harder than most vehicles on the road, and its dashboard takes a beating: years of sun through a large windshield, tools and paperwork thrown on top, and airbag deployments after front-end collisions. For repair shops, body shops and fleet managers, a replacement dashboard is often the part that decides whether a truck goes back into service quickly.

The catch is that "F-150 dashboard" covers a lot of different parts. This guide explains what changes between generations and trims, when a used or a new dashboard makes sense, and what to send so the quotation matches the truck the first time.

## When the dashboard needs replacing
- **Airbag deployment.** When the passenger airbag deploys, the dashboard panel around it is usually torn or distorted, and the mounting area may be damaged. The panel is normally replaced along with the airbag components.
- **Sun damage.** Cracks across the top pad, warping near the windshield and faded, chalky surfaces are common on trucks that spend their days parked outside.
- **Broken mounts and clips.** Rattles that never go away often come from cracked mounting points behind the panel rather than the trim pieces you can see.
- **Interior refresh.** A fleet truck being prepared for resale, or a used truck being reconditioned by a dealer, can look years older than it is with a damaged dashboard.

If only a bezel, vent or small trim piece is damaged, replacing that piece is usually enough. A full dashboard assembly is worth it when the main panel itself is cracked, deformed or damaged around the airbag.

## Know your generation
The F-150 dashboard changed substantially with each generation, and parts do not cross between them. Start with the model year.

### 2009–2014 (P415)
The older layout, with a large center stack and many physical controls. Trims range from basic work trucks to well-equipped versions with navigation, and the center stack and trim panels differ to match. Used dashboards in good condition are the usual route here.

### 2015–2020 (P552)
The aluminum-body generation brought a new cabin. Depending on trim and options, trucks have different center screen sizes, a different instrument cluster display and different trim finishes. A dashboard from a work-truck trim will not simply match a higher trim, so the trim level matters as much as the year.

### 2021 on (P702)
The current generation uses a larger infotainment screen on many trims, an available fully digital instrument cluster and a redesigned center console area. Ford updated the truck again for 2024, so always give the exact model year. The screen size and the cluster type both change the dashboard cut-outs and the trim around them.

The F-150 Lightning has its own interior details and should be quoted separately from gas F-150s, even when the cabins look similar.

## What changes the part, even within one generation
The VIN settles most of these, but it helps to know what to look at:
1. **Center screen size.** Different screens use different openings and surrounds.
2. **Instrument cluster type.** Analog-style clusters with a small display and fully digital clusters sit in different housings.
3. **Head-up display.** Where fitted, it changes the top of the dashboard.
4. **Shifter position.** Trucks with a column shifter and a front bench seat use different lower dashboard and console trim from trucks with a console shifter and bucket seats.
5. **Color and finish.** Dashboard colors, stitching and accent trim follow the trim level. Photograph the current dashboard in daylight.
6. **Speaker and sensor openings.** Premium audio and sun or light sensors add cut-outs.

## Used, new or an upgrade kit?
**A used dashboard** from a donor truck in the same generation and trim is usually the most economical way to put a damaged truck back to original condition. Ask for photographs of the actual unit, including the top surface near the windshield, the airbag area and the mounting points.

**A new dashboard** suits a truck you plan to keep for a long time, or a job where the finish has to be perfect. Availability depends on the exact version, and the quotation states it.

**A dashboard and infotainment upgrade kit** changes the cabin to a later design or a larger screen. That is a conversion, not a straight swap: wiring, coding and trim all need planning with your installer. Our guide to [dashboard upgrade kits](/guides/dashboard-upgrade-kits-what-to-check-before-ordering) explains what to check before ordering one.

## Airbags and safety systems
The passenger airbag, knee airbags where fitted and the airbag control module are safety parts. After a deployment they must be replaced, and the work belongs with a qualified repair shop. Tell us whether the airbags deployed and which ones, and the quotation states clearly whether airbag components are included or quoted separately. After fitting, the repair shop should scan the truck and clear any stored faults.

## Fitting
Removing an F-150 dashboard means taking out the steering column covers, the center stack, the cluster, the screen and the wiring behind them, and on most trucks the steering column has to be lowered. It is a repair shop job. Agree the labor time with your installer before ordering, and keep the original cluster and head unit unless they are also being replaced, because they hold vehicle data.

## While the dashboard is out
If the dashboard is coming out anyway, look at anything else behind it: a failing screen or head unit, a cracked center console, or a worn steering wheel. Replacing those parts at the same time saves a second round of labor.

## Ordering for several trucks
Fleets and dealers often need the same dashboard for several trucks at once. Send one VIN per truck. Trucks that look the same can differ in screen, cluster or color, and checking each VIN avoids a wrong part arriving for one of them. Quotations are in USD, and the [wholesale page for US buyers](/wholesale-auto-parts-usa) explains how trade and bulk orders work.

## Common questions
**Will a dashboard from a 2018 F-150 fit a 2016?** Within the 2015–2020 generation, often yes, as long as the trim, screen, cluster and color match. The VIN confirms it.

**Can I fit a 2021-on dashboard in an older F-150?** Not as a direct swap. The mounting, wiring and electronics are different. That would be a full conversion and is rarely practical.

**Does the dashboard come with the screen and cluster?** Usually not. The quotation lists exactly what is included: bare panel, panel with vents and trims, or a complete assembly.

**How do you ship a dashboard?** Crated or in reinforced cartons, with the surface protected and loose trims packed separately. Shipping is free to every US state, bulk orders included, and takes 1 to 3 business days.

## Getting a quotation
Send the VIN, the model year and trim, photographs of the current dashboard and a note of any airbag deployment. See the [2021-on F-150 dashboard assembly](/part/ford-f-150-p702-dashboard-assembly), browse all [Ford dashboards](/dashboards/ford) or every [dashboard and dashboard kit](/dashboards) we list, and [request a quote](/request-a-part) when you are ready.`,
  },
  {
    slug: "chevy-tahoe-dashboard-replacement-guide",
    title: "Chevy Tahoe Dashboard Replacement: Tahoe & Suburban Guide",
    excerpt: "Cracked, warped or airbag-damaged Tahoe or Suburban dashboard? What changes between 2015–2020, 2021–2024 and 2025-on trucks, and what to send before you order.",
    description: "Chevy Tahoe dashboard replacement for 2015–2020, 2021–2024 and 2025-on Tahoe and Suburban: screens, clusters, shifters, used vs new, and quote details.",
    tags: ["Chevrolet", "Dashboards"],
    published: "2026-12-04",
    body: `The Chevrolet Tahoe and Suburban are some of the hardest-working SUVs in the country. Families keep them for years, fleets and police departments run them around the clock, and dealers recondition a steady stream of them for resale. That use shows on the dashboard: sun damage under the big windshield, cracked top pads, broken mounting clips and passenger airbag deployments after front-end collisions.

For repair shops, body shops, dealers and fleet managers, the challenge is not finding "a Tahoe dashboard". It is getting the one that matches the truck in the bay. This guide explains what changes between generations and trims, when a used, new or upgrade dashboard makes sense, and what to send so the quotation is right the first time.

## When the dashboard needs replacing
- **Airbag deployment.** A deployed passenger airbag usually tears or distorts the dashboard panel around it, and the mounting area behind it can be damaged too.
- **Sun damage.** Cracks across the top pad, warping near the windshield and faded, chalky surfaces are common on trucks parked outside every day.
- **Broken mounts and rattles.** Persistent rattles often come from cracked mounting points behind the panel rather than the trim you can see.
- **Reconditioning.** A dealer preparing a trade-in or a fleet retiring units for resale can lose a lot of value to a damaged dashboard.

If only a bezel, vent or small trim piece is damaged, replace that piece. A full dashboard assembly is worth it when the main panel is cracked, deformed or damaged around the airbag.

## Know your generation
Tahoe and Suburban dashboards change completely between generations, so start with the model year.

### 2015–2020 (K2UC Tahoe, K2YC Suburban)
This generation uses a column-mounted shifter and a center stack built around the infotainment screen and climate controls. Screen, audio and trim details vary by trim level, from fleet-spec LS trucks to Premier models, so the trim matters as much as the year.

### 2021–2024 (T1XX)
The redesigned cabin moved the transmission controls to push-button and pull-toggle shift controls on the dashboard, beside a 10.2-inch center screen. The instrument cluster also changed during this generation: 2021 trucks used analog gauges with a driver display (larger on Premier and High Country), and from 2022 a 12-inch digital driver information center became standard on most trims above the LS. A head-up display was available and changes the top of the dashboard. A 2021 dashboard and a 2023 dashboard can look alike and still differ in the cluster opening and wiring.

### 2025 on (T1XX refresh)
For 2025, Chevrolet redesigned the dashboard again: a 17.7-inch center screen, an 11-inch digital cluster, a new steering wheel and a column-mounted shifter in place of the push-button controls. Dashboards from 2021–2024 trucks do not fit as a direct swap, so always give the exact model year.

## Tahoe, Suburban, Yukon and Escalade
Within the same generation, the Tahoe and Suburban share their basic dashboard design, and the trim level and options decide the details. The GMC Yukon sits on the same platform but uses its own dashboard styling and trim, and the Cadillac Escalade has a completely different dashboard built around its large curved display. Treat each one as a separate part and confirm by VIN.

## What changes the part within one generation
The VIN settles most of these, but it helps to check:
1. **Center screen size and head unit.** Different screens use different openings and surrounds.
2. **Instrument cluster type.** Analog gauges with a small display and fully digital clusters sit in different housings.
3. **Head-up display.** Where fitted, it adds an opening in the top pad.
4. **Shifter type.** Column shifter or push-button shift controls on the dashboard.
5. **Color and finish.** Dashboard colors, stitching and accent trim follow the trim level. Photograph the dashboard in daylight.
6. **Fleet and police equipment.** Fleet and police-package trucks can have extra holes, brackets or wiring for added equipment. Mention any of it in your request.

## Used, new or an upgrade kit?
**A used dashboard** from a donor truck of the same generation and trim is usually the most economical way to bring a damaged truck back to original condition. Ask for photographs of the actual unit, including the top surface near the windshield, the airbag area and the mounting points.

**A new dashboard** suits a truck you plan to keep for a long time or a job where the finish has to be perfect. Availability depends on the exact version, and the quotation states it.

**A dashboard and infotainment upgrade kit** changes the cabin to a later design or a larger screen. That is a conversion, not a straight swap: wiring, coding and trim all need planning with your installer. Our guide to [dashboard upgrade kits](/guides/dashboard-upgrade-kits-what-to-check-before-ordering) explains what to check first.

## Airbags and safety systems
The passenger airbag, knee airbags where fitted and the airbag control module are safety parts. After a deployment they must be replaced, and the work belongs with a qualified repair shop. Tell us whether the airbags deployed and which ones; the quotation states whether airbag components are included or quoted separately. After fitting, the repair shop should scan the truck and clear any stored faults.

## Fitting
Removing a Tahoe or Suburban dashboard means taking out the steering column covers, center stack, cluster, screen and the wiring behind them, and the steering column usually has to be lowered. It is a repair shop job. Agree the labor time before ordering, and keep the original cluster and head unit unless they are being replaced, because they hold vehicle data.

While the dashboard is out, check the [instrument cluster](/part/chevrolet-tahoe-t1xx-instrument-cluster), the screen and the center console. Replacing a failing part at the same time saves a second round of labor.

## Ordering for several trucks
Fleets, rental operators and dealers often need the same dashboard for several trucks. Send one VIN per truck: trucks that look identical can differ in cluster, screen, head-up display or color, and checking each VIN avoids one wrong part in the order. Quotations are in USD, and our [wholesale page for US buyers](/wholesale-auto-parts-usa) explains how trade and bulk orders work.

## Common questions
**Will a Suburban dashboard fit a Tahoe?** Within the same generation they share the basic design, so often yes, as long as the trim, cluster, screen and color match. The VIN confirms it.

**Can I put a 2025 dashboard in a 2021–2024 Tahoe?** Not as a direct swap. The screens, cluster, shifter and wiring are different, so it would be a full conversion.

**Does the dashboard come with the screen and cluster?** Usually not. The quotation lists exactly what is included: bare panel, panel with vents and trim, or a complete assembly.

**How is a dashboard shipped?** Crated or in reinforced cartons with the surface protected and loose trim packed separately. Shipping is free to every US state, bulk orders included, and takes 1 to 3 business days.

## Getting a quotation
Send the VIN, model year and trim, photographs of the current dashboard and a note of any airbag deployment. See the [Tahoe T1XX dashboard assembly](/part/chevrolet-tahoe-t1xx-dashboard-assembly), the [Suburban T1XX dashboard assembly](/part/chevrolet-suburban-t1xx-dashboard-assembly) and, for 2015–2020 trucks, the [Tahoe K2UC dashboard assembly](/part/chevrolet-tahoe-k2uc-dashboard-assembly), browse all [Chevrolet dashboards](/dashboards/chevrolet) or every [dashboard and dashboard kit](/dashboards) we list, and [request a quote](/request-a-part) when you are ready.`,
  },
  {
    slug: "cadillac-escalade-steering-wheel-replacement",
    title: "Cadillac Escalade Steering Wheel Replacement Guide",
    excerpt: "Worn leather, a dead heated rim, broken switches or a Super Cruise light bar fault? How Escalade steering wheels differ by generation and what to send before you order.",
    description: "Cadillac Escalade steering wheel replacement for 2015–2020, 2021–2024 and 2025-on Escalade and ESV: heated rims, Super Cruise light bar, airbags and quotes.",
    tags: ["Cadillac", "Interior parts", "Steering wheels"],
    published: "2026-12-11",
    body: `The steering wheel is the part of an Escalade the driver touches most, and on a full-size luxury SUV it shows wear early. Leather goes shiny and cracks at the ten-and-two positions, wood trim chips, switch buttons stop responding, and heated rims fail. On newer trucks the wheel also carries the Super Cruise light bar, so a fault there is more than cosmetic.

For repair shops, body shops, dealers reconditioning trade-ins and fleet or livery operators, the difficult part is not finding "an Escalade steering wheel". It is getting the one that matches the truck in the bay. This guide explains what changes between generations, what decides the part within one generation, and what to send so the quotation is right the first time.

## When the steering wheel needs replacing
- **Worn or damaged rim.** Cracked, peeling or shiny leather, chipped or lifted wood trim, and cuts from rings or keys. Reconditioning dealers see this on high-mileage trucks.
- **Heated rim failure.** The rim stays cold, heats only in one area or sets a fault. The heating element sits inside the rim, so the fix is often a complete wheel.
- **Switches and controls.** Audio, cruise, voice and driver display buttons that stick or stop working. Sometimes the switch pack can be replaced on its own; when the wiring or housing is damaged, the wheel is the better repair.
- **Super Cruise light bar.** On trucks with Super Cruise, the light bar on the wheel shows system status and attention alerts. Damage to the rim or light bar area needs a wheel built for Super Cruise.
- **Collision repair.** After a frontal crash the wheel, airbag and clockspring are often replaced together.
- **Trim pieces.** Spoke covers and appliques can be ordered separately when the rest of the wheel is fine. GM ran a customer satisfaction program for some 2023 Escalade and ESV trucks built with the wrong steering wheel spoke applique, which shows how small trim differences can be.

## Know your generation
Escalade steering wheels change completely between generations, so start with the model year.

### 2015–2020 (K2XL)
This generation has a column-mounted shifter behind the wheel and a wheel with audio, cruise and driver display controls. Rim material and trim inserts follow the trim level, and a heated rim was fitted on many trucks. A wood-and-leather wheel and an all-leather wheel are different parts even on the same model year.

### 2021–2024 (T1XL)
The redesigned Escalade arrived with a new interior built around a curved display, and a new steering wheel to match. Super Cruise was available on this generation; trucks that have it use a wheel with the light bar along the top of the rim, and Super Cruise also relies on a driver attention camera on the steering column. A wheel from a truck without Super Cruise is not the right part for one that has it.

### 2025 on (T1XL refresh)
For 2025 Cadillac refreshed the interior with a 55-inch pillar-to-pillar display, a new steering wheel and a column-mounted shifter, and made Super Cruise standard on all trims. Wheels from 2021–2024 trucks do not carry over, so always give the exact model year.

## Escalade, Escalade ESV, Tahoe and Yukon
Within one generation, the Escalade and the long-wheelbase Escalade ESV share the same cabin design, and the trim and options decide the steering wheel. The Chevrolet Tahoe, Suburban and GMC Yukon sit on the same platform but use their own wheels, trims and badges, so treat them as separate parts. If you also need the dashboard on a Tahoe or Suburban, see our [Chevy Tahoe dashboard replacement guide](/guides/chevy-tahoe-dashboard-replacement-guide).

## What changes the part within one generation
The VIN settles most of these, but it helps to check:
1. **Heated rim.** Heated and non-heated wheels have different wiring and part numbers.
2. **Super Cruise.** Wheels for Super Cruise trucks carry the light bar and its connector.
3. **Rim material.** All leather, wood and leather, or the sport and V-Series versions.
4. **Color and stitching.** The rim color follows the interior color. Photograph the wheel in daylight.
5. **Switch layout.** Control buttons and their housings change with the year and equipment.

## New, used or a recovered wheel?
**A used wheel** from a donor truck of the same generation and equipment is usually the most economical repair for a worn rim or a failed heater. Ask for photographs of the actual wheel: the top and the grip areas, the switches, the back cover and the connectors.

**A new wheel** suits a truck you plan to keep or a reconditioning job where the finish has to be perfect. Availability depends on the exact version, and the quotation states it.

**Re-covering the rim** with new leather can work when only the surface is worn, but it does not fix a failed heater, a broken light bar or damaged switches.

## Airbags and safety systems
The driver airbag sits in the center of the wheel and is a safety part. Our steering wheel listings are supplied without the airbag module unless the quotation says otherwise. After a deployment the airbag, clockspring and any other parts the repair procedure lists must be replaced, and the work belongs with a qualified repair shop. Tell us whether the airbag deployed. After fitting, the shop should scan the truck, clear stored faults and confirm that the heated rim, switches and, where fitted, Super Cruise work as they should. Our guide to [replacement seats, wiring and airbags](/guides/replacement-car-seats-wiring-airbags-fitment) covers the same safety points for seats.

## Fitting
Replacing the wheel means disarming the airbag system, removing the airbag module, unplugging the switch, heater and light bar connectors and pulling the wheel from the column. It is a repair shop job. While the wheel is off, check the clockspring and the column switches, because replacing a failing part at the same time saves a second round of labor.

## Ordering for several trucks
Livery operators, fleets and dealers often need the same wheel for several trucks. Send one VIN per truck: Escalades that look identical can differ in heated rim, Super Cruise and color, and checking each VIN avoids one wrong part in the order. Quotations are in USD, and our [wholesale page for US buyers](/wholesale-auto-parts-usa) explains how trade and bulk orders work.

## Common questions
**Will an Escalade ESV steering wheel fit a standard Escalade?** Within the same generation they share the cabin design, so often yes, as long as the heated rim, Super Cruise, rim material and color match. The VIN confirms it.

**Can I fit a 2025 wheel to a 2021–2024 Escalade?** Not as a direct swap. The wheel design, controls and wiring changed with the refresh.

**Does the wheel come with the airbag?** Our steering wheel listings are supplied without the airbag module. The quotation lists exactly what is included.

**How is a steering wheel shipped?** Boxed and padded, with the rim protected. Shipping is free to every US state, bulk orders included, and takes 1 to 3 business days.

## Getting a quotation
Send the VIN, model year and trim, photographs of the current wheel from the front and back, and a note of any airbag deployment. See the [2021-on Escalade steering wheel](/part/cadillac-escalade-t1xl-steering-wheel), the [Escalade ESV steering wheel](/part/cadillac-escalade-esv-t1xl-steering-wheel) and the [2015–2020 Escalade steering wheel](/part/cadillac-escalade-k2xl-steering-wheel), browse all [Cadillac interior parts](/interior-parts/cadillac) or every [car interior part](/interior-parts) we list, and [request a quote](/request-a-part) when you are ready.`,
  },
  {
    slug: "mercedes-sprinter-dashboard-replacement-w906-w907",
    title: "Mercedes Sprinter Dashboard Replacement: W906 vs W907 Guide",
    excerpt: "Cracked dash, dead cluster or a screen that no longer works in a Sprinter? How the 2007–2018 W906 and 2019-on W907 dashboards differ and what to send before you order.",
    description: "Mercedes Sprinter dashboard replacement for W906 (2007–2018) and W907 (2019-on) vans: clusters, MBUX screens, upgrade kits, fleet orders and what to send.",
    tags: ["Mercedes-Benz", "Dashboards"],
    published: "2026-12-25",
    body: `The Mercedes-Benz Sprinter does more work than almost any other van in the United States. Parcel and delivery fleets, plumbers and electricians, shuttle and airport operators, camper-van builders and upfitters all run them hard, often with several drivers a day climbing in and out. That shows on the dashboard: cracked top pads under the windshield, broken storage lids and cup holders, worn switch panels, instrument clusters that go dark and screens that stop responding to touch.

For repair shops, body shops, dealers and fleet managers, the hard part is not finding "a Sprinter dashboard". It is getting the one that matches the van in the bay. This guide explains the difference between the two Sprinter generations sold in the US, what changes the part within each one, and what to send so the quotation is right the first time.

## When a Sprinter dashboard needs replacing
- **Sun and heat damage.** The large, steep windshield puts a lot of sun on the top pad. Cracks, warping and faded, chalky plastic are common on vans parked outside every day.
- **Passenger airbag deployment.** A deployed passenger airbag usually tears the panel around it and can damage the mounting area behind it.
- **Broken storage and mounts.** Sprinter dashboards are full of trays, bins and lids. Broken hinges, cracked trays and loose mounts cause rattles that drivers complain about.
- **Upfit damage.** Extra switches, radios, phone mounts and tracking units are often screwed straight into the dash. When a van is re-upfitted or sold, those holes stay.
- **Electrical faults.** A dead instrument cluster or a frozen screen is often a single-part repair, not a full dashboard. More on that below.

## W906 or W907? Start with the model year
The two generations look similar from the outside to many buyers, but the dashboards have nothing in common. A W906 dashboard will not fit a W907 van, and the reverse is also true.

### W906: US model years 2007–2018
The second-generation Sprinter (chassis code W906, often called NCV3) was sold in the US under the Dodge, Freightliner and Mercedes-Benz names. The badge on the grille does not change the dashboard design, but it can change the radio, cluster and part numbers fitted at the factory, so the VIN matters more than the badge. For the 2014 model year the Sprinter was updated: the front end was restyled and a 5.8-inch dashboard screen became standard, along with more safety equipment. Early and late W906 vans therefore differ in the center of the dashboard, and a radio or screen surround from a 2010 van may not suit a 2016 one.

### W907: US model years 2019 on
The third-generation Sprinter (W907) arrived in the US as a 2019 model with an all-new cabin. The dashboard and controls were redesigned to match current Mercedes-Benz cars, and the van gained the MBUX multimedia system with a touchscreen (10.25 inches on many vans), USB-C ports in the dashboard and steering wheel touch controls. For the 2025 model year Mercedes-Benz USA lists the latest-generation MBUX with a 10.25-inch touchscreen, and a heated steering wheel became available in a new package. Screen size, cluster type and steering wheel all vary by year and package, so give the exact model year and, if you can, a photo of the cluster and screen.

## What changes the part within one generation
The VIN settles most of these, but it helps to check them before you ask for a quote:
1. **Cargo, crew or passenger van.** Trim, storage and switch panels can differ between body types.
2. **Screen and head unit.** A basic radio, a smaller screen and a large MBUX touchscreen use different openings, surrounds and wiring.
3. **Instrument cluster type.** Clusters with a small monochrome display and clusters with a color display sit in the same place but are not the same part.
4. **Driver assistance equipment.** Camera, parking and lane or distance systems add buttons and wiring.
5. **Color and finish.** Photograph the dashboard in daylight so the color and grain can be matched.
6. **Upfitter changes.** Mention any extra switch panels, holes or brackets so the replacement is quoted with or without them.

## Dashboard, cluster, screen or upgrade kit?
Replace only what has failed. A full dashboard is worth it when the main panel is cracked, deformed or damaged around the airbag; see the [Sprinter W906 dashboard assembly](/part/mercedes-benz-sprinter-w906-dashboard-assembly) and the [Sprinter W907 dashboard assembly](/part/mercedes-benz-sprinter-w907-dashboard-assembly).

If the gauges are dead or flickering, the cluster alone is usually the fix: the [W906 instrument cluster](/part/mercedes-benz-sprinter-w906-instrument-cluster) or the [W907 instrument cluster](/part/mercedes-benz-sprinter-w907-instrument-cluster). A cluster stores mileage and vehicle data, so it has to be coded to the van by a qualified repair shop after fitting.

If the screen is cracked or no longer responds but the system still plays audio, the [W907 infotainment display](/part/mercedes-benz-sprinter-w907-infotainment-display) may be enough. If the system will not start at all, the fault is often in the unit behind it, such as the [W906 infotainment head unit](/part/mercedes-benz-sprinter-w906-infotainment-head-unit).

Some owners and builders want a newer look or a bigger screen rather than a like-for-like part. The [Sprinter W907 dashboard and infotainment upgrade kit](/part/mercedes-benz-sprinter-w907-dashboard-and-infotainment-upgrade-kit) and the [W906 dashboard and infotainment upgrade kit](/part/mercedes-benz-sprinter-w906-dashboard-and-infotainment-upgrade-kit) are conversions, not plug-and-play parts: wiring adaptation and coding are normally needed, and the quotation lists every component. Read [what to check before ordering a dashboard upgrade kit](/guides/dashboard-upgrade-kits-what-to-check-before-ordering) first. The [V-Class W447 dashboard guide](/guides/mercedes-w447-dashboard-upgrade-guide) covers the smaller Mercedes van.

## Airbags and fitting
The passenger airbag, its module and the airbag control unit are safety parts. After a deployment they must be replaced and the work belongs with a qualified repair shop. Tell us which airbags deployed; the quotation states whether airbag parts are included or quoted separately.

Removing a Sprinter dashboard means taking out the cluster, screen, center stack, switch panels and the wiring behind them. Agree the labor time with your shop before ordering, and keep the original cluster and head unit unless they are being replaced, because they hold vehicle data. While the dash is out, check the [W907 steering wheel](/part/mercedes-benz-sprinter-w907-steering-wheel) and the center console; replacing a worn part at the same time saves a second round of labor.

## Orders for fleets and upfitters
Fleets, rental operators, dealers and upfitters often need the same part for several vans. Send one VIN per van: vans that look identical can differ in screen, cluster, driver assistance equipment or color, and checking each VIN avoids one wrong part in a bulk order. Quotations are in USD, and shipping is free to every US state, bulk orders included, delivered in 1–3 business days by courier, freight or pallet. Trade terms are explained on our [US wholesale auto parts page](/wholesale-auto-parts-usa) and on [trade accounts](/trade).

## Common questions
**Will a W906 dashboard fit a W907 Sprinter?** No. The two generations use completely different dashboards, wiring and screens.

**Is a Freightliner Sprinter dashboard the same as a Mercedes-Benz one?** Within the same generation the basic design is shared, but the factory radio, cluster and part numbers can differ. The VIN confirms it.

**Does the dashboard come with the cluster and screen?** Usually not. The quotation lists exactly what is included: bare panel, panel with vents and trim, or a complete assembly.

**How do I find the right part number?** The VIN is the starting point. Our guide on [finding an OEM part number by VIN](/guides/how-to-find-your-oem-part-number) explains how.

## Getting a quotation
Send the VIN, model year, body type (cargo, crew or passenger), photographs of the current dashboard, cluster and screen, and a note of any airbag deployment or upfitter changes. Browse every Sprinter dashboard, cluster and screen listing on [Mercedes-Benz dashboards](/dashboards/mercedes-benz), seats and trim on [Mercedes-Benz interior parts](/interior-parts/mercedes-benz), then [request a quote](/request-a-part). We check the VIN, confirm availability and send a written quotation in USD.`,
  },
  ...REGION_GUIDES,
];

export const guideBy = new Map(GUIDES.map((g) => [g.slug, g]));