// Single source of truth for the trip site. Edit here, not in components.

export const trip = {
  title: "Goa, 19–29 Sept",
  subtitle: "Four of us, eleven days, chartered cars north to south — nobody drives.",
  start: "2026-09-19T19:00:00+05:30", // landing at Dabolim
  end: "2026-09-29T08:10:00+05:30", // 08:10 AM departure ex-GOI, ticketed
};

export type Block = { time: string; text: string };
export type DayPlan = {
  day: number;
  date: string;
  weekday: string;
  tag: string;
  title: string;
  blocks: Block[];
};

export const days: DayPlan[] = [
  {
    day: 1,
    date: "19 Sep",
    weekday: "Sat",
    tag: "Arrival",
    title: "Land, cab north, dinner",
    blocks: [
      { time: "19:00", text: "Land Dabolim (GOI). Immigration + baggage." },
      { time: "19:40", text: "Prepaid taxi counter to Calangute (₹1,500–2,000) — not a scooter, first night is for resting, not for learning the roads." },
      { time: "21:00", text: "Check in, dump bags." },
      { time: "21:20", text: "Dinner at Souza Lobo, Calangute beach." },
      { time: "22:45", text: "Short walk on Calangute beach. No night swimming, no lifeguards after dark." },
      { time: "23:30", text: "Sleep. Chartered car booked for 8:30 tomorrow." },
    ],
  },
  {
    day: 2,
    date: "20 Sep",
    weekday: "Sun",
    tag: "North Goa",
    title: "Forts, beaches, Tito's Lane",
    blocks: [
      { time: "08:30", text: "Chartered car arrives (SUV, ₹3,000–3,500/day) — driver briefed on the full stop list up front, so no detours to \"his cousin's shack.\"" },
      { time: "09:00", text: "Fort Aguada + lighthouse." },
      { time: "10:15", text: "Candolim — coffee at Café Chocolatti." },
      { time: "12:00", text: "Lunch at Britto's, Baga." },
      { time: "13:00", text: "Baga beach, walk Tito's Lane by day." },
      { time: "14:00", text: "Anjuna beach + cliff, quick look at the flea market grounds (off-peak in Sep, don't linger)." },
      { time: "16:00", text: "Chapora Fort — sunset point, the Dil Chahta Hai fort." },
      { time: "17:45", text: "Ozran / Little Vagator beach, afterglow." },
      { time: "18:15", text: "Dinner: Thalassa, Vagator (book ahead) or Burger Factory, Anjuna." },
      { time: "20:30", text: "Tito's Lane, Baga — or swap for a casino night in Panjim (Deltin/Big Daddy, ₹1,500–4,000pp, shoes + trousers required). Optional either way; others head back." },
    ],
  },
  {
    day: 3,
    date: "21 Sep",
    weekday: "Mon",
    tag: "North Goa",
    title: "Far north loop + kayaking",
    blocks: [
      { time: "08:30", text: "Chartered car to Siolim." },
      { time: "09:00", text: "Mangrove kayaking, Chapora river — book the morning slot for calm water and birdlife." },
      { time: "10:15", text: "Morjim beach (\"Little Russia\"), quiet walk." },
      { time: "11:30", text: "Ashwem beach, café coffee." },
      { time: "13:15", text: "Lunch, Mandrem beach cafe." },
      { time: "14:45", text: "Arambol — sweet water lake, cliff walk, hippie market stalls. Too crowded? Querim Beach, ~1h further north, is the quiet alternate — its sea cave is shut till November regardless." },
      { time: "16:15", text: "Arambol cliff sunset + the famous drum circle." },
      { time: "18:00", text: "Drive back to Calangute (~32 km)." },
      { time: "19:15", text: "Dinner near Calangute, easy on the alcohol — travel day tomorrow." },
      { time: "20:45", text: "Pack. Confirm tomorrow's full-day charter (Panaji + Old Goa + airport drop + south) before bed." },
    ],
  },
  {
    day: 4,
    date: "22 Sep",
    weekday: "Tue",
    tag: "Travel south",
    title: "Panaji, Old Goa, airport drop, relocate",
    blocks: [
      { time: "07:00", text: "Check out, load the chartered car — one SUV for the whole day, ₹4,000–5,500 incl. the airport drop." },
      { time: "08:00", text: "Fontainhas heritage walk, Panaji — coffee (and a stop at Confeitaria 31 de Janeiro for bakery) at a heritage café." },
      { time: "09:30", text: "Old Goa — Basilica of Bom Jesus + Sé Cathedral." },
      { time: "11:15", text: "Drive to Dabolim (~25 km), build in traffic buffer." },
      { time: "12:00", text: "Lunch near the airport with the person flying out." },
      { time: "13:00", text: "Drop-off at Dabolim — shift this block once the exact flight time is confirmed, keep a 2–2.5h buffer." },
      { time: "13:30", text: "Remaining 3 continue south to Palolem/Patnem, same car (~65 km)." },
      { time: "15:00", text: "Check in." },
      { time: "16:30", text: "Sunset walk, Agonda beach." },
      { time: "18:00", text: "Dinner, Agonda or Palolem — easy night." },
    ],
  },
  {
    day: 5,
    date: "23 Sep",
    weekday: "Wed",
    tag: "South Goa",
    title: "Cabo de Rama, Cola, Butterfly Beach",
    blocks: [
      { time: "07:30", text: "Butterfly Beach boat trip + dolphin spotting, Palolem jetty. Confirm the evening before — sea-condition dependent this time of year." },
      { time: "09:30", text: "Breakfast, Palolem." },
      { time: "10:15", text: "Cabo de Rama fort + cliff viewpoint + Pebble Beach." },
      { time: "11:45", text: "Cola Beach lagoon — swim, kayak/SUP rental on site. Car parks and walks ~20–30 min, or pay the local jeep union ₹100–200pp for the last stretch." },
      { time: "14:00", text: "Lunch + relax, Agonda beach, via the coastal road." },
      { time: "16:30", text: "Pool/beach downtime, Palolem." },
      { time: "18:30", text: "Sunset, full curve of Palolem beach." },
      { time: "19:30", text: "Dinner, Palolem." },
    ],
  },
  {
    day: 6,
    date: "24 Sep",
    weekday: "Thu",
    tag: "WFH",
    title: "Work day one",
    blocks: [
      { time: "06:45", text: "Sunrise walk + a swim at Patnem, before it gets busy." },
      { time: "07:30", text: "Breakfast at Nada Brahma, Patnem." },
      { time: "08:15", text: "Free — admin, laundry, or a second coffee." },
      { time: "10:00", text: "Work — Jungle by Sturmfrei's coworking room or Kanvas Palolem." },
      { time: "13:00", text: "Lunch break." },
      { time: "14:00", text: "Work." },
      { time: "18:30", text: "Sunset, Patnem." },
      { time: "19:30", text: "Dinner — easy night." },
    ],
  },
  {
    day: 7,
    date: "25 Sep",
    weekday: "Fri",
    tag: "WFH",
    title: "Work day two",
    blocks: [
      { time: "06:45", text: "Beach yoga drop-in if a shack's running one (ask your stay the night before), otherwise a beach walk." },
      { time: "07:30", text: "Breakfast at German Bakery." },
      { time: "08:15", text: "Free — pack, relax, or linger over coffee." },
      { time: "10:00", text: "Work block, same as yesterday." },
      { time: "18:30", text: "Sunset." },
      { time: "19:30", text: "Dinner + a beach bar with live music — it's Friday, ask around locally for what's on." },
    ],
  },
  {
    day: 8,
    date: "26 Sep",
    weekday: "Sat",
    tag: "South Goa",
    title: "Deep south + kayaking",
    blocks: [
      { time: "08:30", text: "Galgibaga (Turtle Beach) — no turtles this month (season is Nov–Feb), but the quietest, most pristine beach on the route." },
      { time: "10:15", text: "Talpona Beach — even quieter alternative, 3 km on." },
      { time: "12:00", text: "Lunch, Patnem." },
      { time: "13:00", text: "Rest, souvenir shopping — Palolem market street: cashew feni, spices, bebinca." },
      { time: "14:30", text: "Second kayak session — Sal river backwaters near Cavelossim/Betul, otters and birdlife." },
      { time: "17:00", text: "Sunset — Colomb Bay, the quieter viewpoint between Palolem and Patnem." },
      { time: "18:30", text: "Dinner — Goan thali + a proper feni tasting." },
    ],
  },
  {
    day: 9,
    date: "27 Sep",
    weekday: "Sun",
    tag: "South Goa",
    title: "Colva belt + a slow day",
    blocks: [
      { time: "08:00", text: "Late breakfast — sleep in a bit, day 8 was a lot." },
      { time: "09:30", text: "Chartered car (sedan, ₹2,500–3,000/day) to the Colva/Benaulim belt, ~35–40 min north." },
      { time: "10:15", text: "Colva Beach — swim; more shacks and facilities than most South Goa beaches you've hit so far." },
      { time: "11:30", text: "Betalbatim or Majorda — quiet, near-empty beach for a contrast walk." },
      { time: "12:15", text: "Lunch, Colva/Benaulim area." },
      { time: "13:15", text: "Optional: Naval Aviation Museum, Bogmalo — skip without guilt otherwise." },
      { time: "15:30", text: "Massage / fish spa, Palolem — genuinely earned after 8 straight active days." },
      { time: "18:30", text: "Sunset, Palolem." },
      { time: "19:30", text: "Dinner — Ourem 88, if you're up for the splurge night." },
    ],
  },
  {
    day: 10,
    date: "28 Sep",
    weekday: "Mon",
    tag: "WFH",
    title: "Work day three",
    blocks: [
      { time: "06:45", text: "Kayak or SUP session at Palolem if there's energy left — last chance before flying out." },
      { time: "07:45", text: "Breakfast — Kanvas Palolem." },
      { time: "08:30", text: "Free — good window to pack non-essentials early." },
      { time: "10:00", text: "Work." },
      { time: "13:00", text: "Lunch break." },
      { time: "14:00", text: "Work." },
      { time: "18:30", text: "Last sunset, Palolem or Patnem." },
      { time: "19:30", text: "Last dinner — Goan thali + feni tasting, if you didn't already on day 8." },
      { time: "21:00", text: "Finish packing. Reconfirm the 5:00–5:15 AM airport cab (booked the night before)." },
    ],
  },
  {
    day: 11,
    date: "29 Sep",
    weekday: "Tue",
    tag: "Departure",
    title: "Fly home",
    blocks: [
      { time: "05:00", text: "Check out, cab to Dabolim (~65 km, ~1.5h at that hour)." },
      { time: "06:45", text: "Arrive Dabolim, 2–2.5h buffer before check-in." },
      { time: "08:10", text: "Flight departs GOI." },
    ],
  },
];

export const flags = [
  "No self-drive this trip — every ride is a chartered car with driver, or a Goa Miles / prepaid taxi. Costs more than self-drive scooters would have; see the Transport section for prices.",
  "GOI = Dabolim, South Goa — not near Calangute (~39 km/1h15), used for both the 19th landing and the 29th departure.",
  "Return flight is 08:10 AM on the 29th — leave the south stay by ~5:00–5:15 AM, prebook the cab the night before, don't try to hail one at 4:45 AM.",
  "The 22nd drop-off assumes a night flight (~9–10 PM) for the 4th traveler. If it's actually evening, days 2–4 need compressing — say so and the plan shifts. Unrelated to the 29th return-date change.",
  "This trip lands in the shoulder season, not peak. Goa's \"season\" officially starts October.",
  "Dudhsagar jeep safari: closed till mid-Oct, river crossings unsafe. Dropped entirely.",
  "101 Wake Park (Arambol) and the Grand Island full-day trip (Coco Jetty): both closed for the same reason as jet ski/parasailing below — dropped.",
  "Arpora Night Market and Silent Noise Palolem: both run Nov–Mar/May only. Not happening on these dates.",
  "Beach shacks are rebuilding through Sep–Oct, not uniformly. The plan leans on permanent restaurants.",
  "Jet ski / parasailing / banana boat: shut June–Sep by the Maritime Board. Swapped for kayaking, which runs year-round on sheltered water.",
  "Butterfly Beach boat trip is sea-condition dependent this time of year — confirm the evening before.",
  "Querim Beach's sea cave (far north, past Arambol) is also shut till November — the beach itself is fine as a quiet Arambol alternate.",
  "Turtle nesting at Galgibaga is Nov–Feb — an empty pristine beach, not turtles.",
];

export const stays = [
  {
    area: "North — Calangute/Baga",
    nights: "19–22 Sep · 3 nights",
    name: "goStops Baga",
    why: "Pool, breakfast included, walk to Tito's Lane. Central to every north-Goa run.",
    alt: "The Hosteller BAM, Calangute — quieter, still central. Also worth a look: Zostel Goa Morjim, GoStop Plus Goa, Arjuna Cabanas (all budget).",
  },
  {
    area: "South — Palolem/Patnem",
    nights: "22–29 Sep · 7 nights",
    name: "Jungle by Sturmfrei, Palolem",
    why: "AC coworking room with backup power, on-beach — matters for three full WFH days now.",
    alt: "Kanvas Palolem (more social) or Nada Brahma, Patnem (quieter beachfront). Also worth a look: Jeet Hostel & Stay Rooms, Mitra Palolem (both budget).",
  },
];

export const transport = {
  legs: [
    {
      route: "Airport → North Goa (19 Sep, arrival)",
      options: [
        { mode: "Prepaid taxi counter", price: "₹1,500–2,000", note: "Fixed price, no haggling, easiest with luggage at night — book this one." },
        { mode: "Goa Miles app", price: "₹1,200–1,700", note: "Cheaper, but needs signal/app setup on arrival — fine for daytime, riskier for the first night." },
        { mode: "AC airport shuttle bus", price: "~₹200", note: "Fixed schedule, drops at a hub not your door — skip for a 7 PM arrival with 4 people's bags." },
      ],
    },
    {
      route: "North → South transfer (22 Sep)",
      options: [
        { mode: "Full-day charter, incl. sightseeing + airport drop", price: "₹4,000–5,500", note: "One booking covers Fontainhas + Old Goa, the airport drop, and the run south. Agree the stop list upfront." },
        { mode: "Point-to-point taxi, no stops", price: "₹2,000–2,500", note: "Fallback if the combined-day quote runs high or you'd rather skip the sightseeing that day." },
        { mode: "Kadamba public bus + local connection", price: "₹150–300", note: "Cheapest by far, but 2–3 changes and ~3.5–4h — not practical with luggage and a same-day airport drop." },
      ],
    },
    {
      route: "South Goa → Airport (29 Sep, 08:10 AM flight)",
      options: [
        { mode: "Prebooked prepaid taxi", price: "₹1,800–2,500", note: "Book the evening of the 28th. Leave the stay by 5:00–5:15 AM." },
        { mode: "Goa Miles, pre-scheduled", price: "₹1,500–2,000", note: "Cheaper if the app allows advance scheduling that early — the prepaid taxi is the safer bet for a flight this early." },
      ],
    },
  ],
  daily: [
    { mode: "Full-day chartered car (8h/80km)", price: "₹2,500–3,500/day", note: "Sedan on the low end, SUV for comfort on the high end. Best for days with multiple spread-out stops. Extra km ~₹12–18, extra hour ~₹150–250 — agree a fixed price and full stop list with the driver before you set off." },
    { mode: "Goa Miles on-demand", price: "₹150–350/ride", note: "Best for single point-to-point hops — a dinner run, a nightlife return. Adds up fast if used for a whole touring day; use the charter for those instead." },
  ],
};

export const food = {
  north: [
    { meal: "Breakfast", spot: "Infantaria, Calangute", note: "Goan bread basket, mosambi juice, egg on poi" },
    { meal: "Breakfast", spot: "Café Chocolatti, Candolim", note: "Bebinca pancakes, real coffee" },
    { meal: "Lunch", spot: "Britto's, Baga", note: "Fish thali, prawn balchão" },
    { meal: "Lunch/Dinner", spot: "Gunpowder, Assagao", note: "Kerala-Goan crossover, mutton stew" },
    { meal: "Dinner", spot: "Thalassa, Vagator", note: "Cliffside sunset dinner, mezze + grilled seafood" },
    { meal: "Dinner", spot: "Souza Lobo, Calangute", note: "Classic beachfront seafood" },
    { meal: "Burgers", spot: "Burger Factory, Anjuna", note: "The Big Kahuna, craft beer" },
    { meal: "Bakery", spot: "Confeitaria 31 de Janeiro, Fontainhas", note: "Old-school Goan-Portuguese bakery, pairs well with the heritage walk" },
  ],
  south: [
    { meal: "Breakfast", spot: "German Bakery, Agonda/Palolem", note: "Banana pancakes, fresh bread" },
    { meal: "Work cafe", spot: "Kanvas Palolem", note: "Solid wifi, all-day menu" },
    { meal: "Work cafe", spot: "Nada Brahma, Patnem", note: "Quieter, beachfront work sessions" },
    { meal: "Lunch", spot: "Dropadi, Agonda", note: "Goan fish curry rice" },
    { meal: "Dinner", spot: "Ourem 88, Palolem", note: "Contemporary Goan, good for the splurge night" },
    { meal: "Local", spot: "Whatever shack is actually open", note: "Ask what's fresh that day — better than the menu" },
    { meal: "Casual", spot: "Food trucks (widespread now)", note: "Chicken kaifel, crispy prawn kaifel — worth flagging one down" },
  ],
  dishes: [
    "Fish curry rice", "Xacuti (chicken/mutton)", "Prawn balchão", "Recheado stuffed pomfret",
    "Vindaloo", "Sorpotel", "Cafreal chicken", "Choris pao", "Solkadi (kokum drink)",
    "Bebinca", "Feni — cashew or coconut, do a proper tasting flight one night",
  ],
};

export const activities = [
  { title: "Mangrove kayaking", note: "Chapora river near Siolim (day 3) and Sal backwaters near Cavelossim (day 8)" },
  { title: "Butterfly Beach boat trip", note: "+ dolphin spotting, day 5, weather-permitting" },
  { title: "Fort circuit", note: "Aguada, Chapora, Cabo de Rama" },
  { title: "Heritage walks", note: "Fontainhas, Old Goa churches" },
  { title: "Arambol sunset", note: "The drum circle, cliffside" },
  { title: "Cola Beach lagoon", note: "SUP/kayak rental on site" },
  { title: "Tito's Lane", note: "The one nightlife institution actually open in Sep" },
  { title: "Casino night, Panjim", note: "Alt to Tito's Lane on day 2 — floating casinos on the Mandovi, ₹1,500–4,000pp, dress code enforced" },
  { title: "Massage / fish spa, Palolem", note: "Day 9 — worth it after 8 straight active days" },
];

export const skipped = [
  { title: "Dudhsagar Falls", reason: "Jeep safari shut till mid-Oct" },
  { title: "Jet ski / parasailing / banana boat", reason: "Maritime Board keeps these closed till Oct" },
  { title: "101 Wake Park & Grand Island trip", reason: "Same seasonal closure as above" },
  { title: "Arpora Night Market & Silent Noise", reason: "Season is Nov–Mar/May" },
  { title: "Scuba diving", reason: "Consistently rated mediocre in Goa — Andaman & Nicobar is the real India scuba trip" },
];

export const packing: { category: string; items: string[] }[] = [
  {
    category: "Wear",
    items: [
      "Light cotton/linen clothes, quick-dry",
      "2 swimwear sets — won't dry fast at 85% humidity",
      "Water-friendly sandals",
      "One pair sturdy shoes — for forts/walks, and for the casino if you go (shoes required at the door)",
      "Light jacket, for AC transit and breezy evenings",
    ],
  },
  {
    category: "Weather",
    items: [
      "Compact umbrella",
      "Light rain poncho",
      "Reef-safe sunscreen SPF50",
      "Sunglasses, cap",
    ],
  },
  {
    category: "Gear",
    items: [
      "Dry bag / ziplock pouches — kayak and boat days",
      "Power bank",
      "Multiport charger for shared outlets",
      "Earplugs — hostel dorms, nightlife noise",
    ],
  },
  {
    category: "Documents & money",
    items: [
      "Original ID (Aadhaar/passport) — useful for casino entry and any local bookings",
      "Cash — many shacks and vendors don't take cards",
      "UPI apps set up",
    ],
  },
  {
    category: "Health",
    items: [
      "ORS",
      "Motion sickness tablets — boat day",
      "Mosquito repellent — dengue-prone right after monsoon",
      "Personal medication",
    ],
  },
  {
    category: "WFH days",
    items: ["Laptop + charger", "Mouse", "Headset"],
  },
];

export const dosDonts = {
  dos: [
    "Agree a fixed price and full stop list with any chartered-car driver before setting off — otherwise expect steering toward commission shacks and cafés",
    "Use Goa Miles or the airport prepaid taxi counter over a street-hailed cab — consistently cheaper, no haggling",
    "Check lifeguard flags before swimming, especially at unmanned beaches",
    "Confirm boat/kayak bookings the evening before — shoulder season means schedules move",
    "Carry cash for shacks and small vendors",
    "Stay hydrated — full days out in this humidity add up fast",
  ],
  donts: [
    "Swim at night or at unmanned beaches with no one else around",
    "Assume a shack, market, or party is running this week — verify locally, season starts October",
    "Leave valuables unattended on the beach",
    "Get talked into a beachside \"ear cleaning\" — a common scam that runs a ₹20 quote up to ₹500–600, and the shared equipment is a genuine infection risk",
    "Book a bundled water-sport \"package\" if you can help it — operators are known to cut the advertised ride time short. Pay per-ride instead.",
  ],
};

export const weather = {
  stats: [
    { label: "Day temp", value: "30–32°C" },
    { label: "Night temp", value: "24–25°C" },
    { label: "Humidity", value: "80–85%" },
    { label: "Sea", value: "Can be choppy" },
  ],
  rain: "Tail-end monsoon — short, intense showers, decreasing through the trip. Expect a handful of wet hours, not washed-out days, especially by the last week.",
};
