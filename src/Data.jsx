// Business details used across the whole site. Change them here only.
export const contact = {
  businessName: "Syed Construction and Maintenance",
  phoneDisplay: "0304-5979066",
  phoneTel: "+923045979066",
  whatsapp: "923045979066",
  email: "tanveershaaah1990@gmail.com",
  address: "Shop 3, Raimal Chamber, Plaza 43 West, Blue Area, Islamabad",
  city: "Islamabad",
};

export const whatsappLink = (text) =>
  `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  contact.address,
)}`;

// Main services (ids are used in URLs: /service-details?ID and /book-professional?ID)
export const services = [
  {
    id: "1",
    title: "Carpenter",
    img: "/assets/images/carpenters.jpg",
    blurb:
      "Furniture put together, repaired and fitted properly. Doors, hinges and woodwork too.",
    subIds: ["1", "2"],
  },
  {
    id: "2",
    title: "Electrician",
    img: "/assets/images/SocketReplacement.jpeg",
    blurb:
      "Safe, neat electrical work, from a single switch to wiring a whole room.",
    subIds: ["3", "4", "5", "6", "7"],
  },
  {
    id: "3",
    title: "Handyman",
    img: "/assets/images/handyman.jpg",
    blurb: "All the small jobs on your list, done in one visit.",
    subIds: ["8", "9", "10", "11"],
  },
  {
    id: "4",
    title: "Plumbing",
    img: "/assets/images/Plumbing.jpg",
    blurb: "Leaks, blocked drains and new fittings sorted quickly and cleanly.",
    subIds: ["12", "13", "14"],
  },
];

export const getService = (id) => services.find((item) => item.id === id);

// Individual jobs (ids are used in URLs: /deep-service-details?ID)
export const deepServices = [
  {
    id: "1",
    serviceId: "1",
    title: "Furniture assembly",
    img: "/assets/images/furnitureassembly.jpg",
    intro:
      "Bought new furniture and don't have the time or tools to put it together? We assemble beds, wardrobes, tables, office desks and flat-pack furniture quickly, safely and exactly as the maker intended.",
    points: [
      {
        title: "Any type of furniture",
        text: "Bedroom sets, sofas, dining tables, office desks, shelves and outdoor furniture, from flat-pack to custom pieces.",
      },
      {
        title: "Strong and level",
        text: "Every joint is tightened and every piece is checked so nothing wobbles or squeaks after we leave.",
      },
      {
        title: "Fixed to the wall when needed",
        text: "Tall wardrobes and shelves can be anchored to the wall so they stay safe around children.",
      },
      {
        title: "Moving house?",
        text: "We can take furniture apart before a move and put it back together in your new home.",
      },
    ],
  },
  {
    id: "2",
    serviceId: "1",
    title: "Furniture repair",
    img: "/assets/images/FurnitureRepai.jpeg",
    intro:
      "Don't throw away furniture you love. We fix broken legs, loose joints, damaged doors and drawers, and bring tired wood back to life.",
    points: [
      {
        title: "Loose and broken parts",
        text: "Wobbly chairs, broken legs, sagging shelves and loose joints repaired so they are solid again.",
      },
      {
        title: "Doors, drawers and hinges",
        text: "Cupboard doors that don't close, sticking drawers and worn hinges fixed or replaced.",
      },
      {
        title: "Wood finishing",
        text: "Scratches and worn surfaces sanded, filled and polished for a fresh look.",
      },
      {
        title: "Matching materials",
        text: "We use wood, fittings and finishes that match your furniture so the repair blends in.",
      },
    ],
  },
  {
    id: "3",
    serviceId: "2",
    title: "Wiring",
    img: "/assets/images/electrucalTrapping.jpeg",
    intro:
      "Old, loose or overloaded wiring is a fire risk. Our electricians install new wiring, fix faults and tidy up messy connections so your home is safe.",
    points: [
      {
        title: "New wiring and rewiring",
        text: "Wiring for new rooms, extensions or a full rewire of an older home.",
      },
      {
        title: "Fault finding",
        text: "We trace tripping breakers, sparking points and dead sockets back to the cause and fix it.",
      },
      {
        title: "Neat and safe",
        text: "Proper cables, correct load for each circuit and clean, covered connections.",
      },
      {
        title: "Homes and offices",
        text: "We work in houses, flats, shops and small offices across Islamabad.",
      },
    ],
  },
  {
    id: "4",
    serviceId: "2",
    title: "Light fitting",
    img: "/assets/images/LightInstallation.jpeg",
    intro:
      "From replacing a bulb holder to fitting new ceiling lights, we install lighting neatly and safely, and help you choose energy-saving LED options.",
    points: [
      {
        title: "Ceiling and wall lights",
        text: "Downlights, panel lights, tube lights, wall lamps and outdoor lights installed.",
      },
      {
        title: "LED upgrades",
        text: "Swap old bulbs and fittings for LED lights that use less electricity and last longer.",
      },
      {
        title: "Faulty lights fixed",
        text: "Flickering, buzzing or dead lights checked and repaired.",
      },
      {
        title: "Honest advice",
        text: "We tell you which lights suit each room so you get good light without wasting money.",
      },
    ],
  },
  {
    id: "5",
    serviceId: "2",
    title: "Switch change",
    img: "/assets/images/SocketReplacement.jpeg",
    intro:
      "Broken, loose or burnt switches and sockets are dangerous. We replace them quickly and can upgrade you to modern or smart switches.",
    points: [
      {
        title: "Switch and socket replacement",
        text: "Old, cracked or loose switch boards and sockets replaced with new ones.",
      },
      {
        title: "Repairs",
        text: "Switches that spark, feel hot or don't work properly checked and fixed.",
      },
      {
        title: "Smart switches",
        text: "Upgrade to smart switches you can control from your phone.",
      },
      {
        title: "Safety check",
        text: "While we are there, we check nearby wiring for signs of damage.",
      },
    ],
  },
  {
    id: "6",
    serviceId: "2",
    title: "Chandelier installation",
    img: "/assets/images/DoorLockChandelierShelvesHangingRepair.jpeg",
    intro:
      "Chandeliers are heavy and need to be hung properly. We mount them securely, wire them safely and make sure they hang straight and at the right height.",
    points: [
      {
        title: "Secure mounting",
        text: "We check the ceiling and use the right hooks and brackets for the weight of your chandelier.",
      },
      {
        title: "Safe wiring",
        text: "Correct connections and a proper ceiling box so the light works safely for years.",
      },
      {
        title: "Assembly included",
        text: "We put together the arms, crystals and shades before hanging.",
      },
      {
        title: "Removal of old fittings",
        text: "We take down the old light and leave the ceiling neat.",
      },
    ],
  },
  {
    id: "7",
    serviceId: "2",
    title: "Power issues",
    img: "/assets/images/GeneratorMaintenance.jpeg",
    intro:
      "Power keeps tripping? Half the house dark? Voltage going up and down? We find the cause of power problems and fix it properly.",
    points: [
      {
        title: "Tripping and outages",
        text: "We find out why breakers trip or power goes off in part of the house, and fix it.",
      },
      {
        title: "Voltage problems",
        text: "Low or unstable voltage checked, with advice on stabilisers and protection for appliances.",
      },
      {
        title: "Overloaded circuits",
        text: "Load spread across circuits so heavy appliances like ACs and geysers run safely.",
      },
      {
        title: "Distribution board work",
        text: "Breakers and distribution boards repaired, replaced or upgraded.",
      },
    ],
  },
  {
    id: "8",
    serviceId: "3",
    title: "Curtains",
    img: "/assets/images/PaintingCurtainHanging.jpeg",
    intro:
      "We fit curtain rods and rails straight, level and strong, so your curtains hang beautifully and open and close smoothly.",
    points: [
      {
        title: "Rods and rails",
        text: "Curtain rods, tracks and rails fitted on walls or ceilings.",
      },
      {
        title: "Measured properly",
        text: "We measure each window so the curtains sit at the right height and width.",
      },
      {
        title: "Strong fixings",
        text: "The right wall plugs and brackets for heavy or double curtains.",
      },
      {
        title: "Old rods removed",
        text: "We take down old fittings and fill the holes.",
      },
    ],
  },
  {
    id: "9",
    serviceId: "3",
    title: "Blinds installation",
    img: "/assets/images/home-decor-4.jpeg",
    intro:
      "Roller, vertical or Venetian blinds, we install them neatly inside or outside the window frame so they work smoothly.",
    points: [
      {
        title: "Measuring",
        text: "We measure your windows accurately before you order, so the blinds fit perfectly.",
      },
      {
        title: "All blind types",
        text: "Roller, vertical, Venetian, roman and wooden blinds installed.",
      },
      {
        title: "Inside or outside the frame",
        text: "We fit blinds the way that looks best and blocks the most light.",
      },
      {
        title: "Checked before we leave",
        text: "Every blind is tested so it goes up, down and tilts smoothly.",
      },
    ],
  },
  {
    id: "10",
    serviceId: "3",
    title: "Drilling",
    img: "/assets/images/FixtureInstallationRepair.jpeg",
    intro:
      "Need a few holes drilled for frames, shelves or hooks? We drill cleanly into brick, concrete, tiles and wood without cracking walls or hitting pipes.",
    points: [
      {
        title: "Walls of every kind",
        text: "Brick, concrete, plaster, tiles and wood, with the right drill bit for each.",
      },
      {
        title: "Shelves and frames",
        text: "Floating shelves, mirrors, photo frames, clocks and hooks hung level.",
      },
      {
        title: "Careful around pipes and wires",
        text: "We check the wall first so we don't drill into hidden pipes or cables.",
      },
      {
        title: "Clean work",
        text: "We control the dust and clean up when we're done.",
      },
    ],
  },
  {
    id: "11",
    serviceId: "3",
    title: "TV mounting",
    img: "/assets/images/RoutineMaintenance.jpg",
    intro:
      "Get your TV on the wall at the perfect height, firmly fixed, with the cables hidden away for a clean look.",
    points: [
      {
        title: "All TV sizes",
        text: "Fixed, tilting and swivel wall brackets for small and large TVs.",
      },
      {
        title: "Right height and level",
        text: "We help you choose the best viewing height and make sure the TV is perfectly straight.",
      },
      {
        title: "Hidden cables",
        text: "Cables tidied with covers or run neatly so there is no mess of wires.",
      },
      {
        title: "Strong fixing",
        text: "Wall plugs and bolts matched to your wall so the TV stays safely in place.",
      },
    ],
  },
  {
    id: "12",
    serviceId: "4",
    title: "Leakage fixing",
    img: "/assets/images/LeakageInspectionRepair.jpeg",
    intro:
      "A small leak can waste a lot of water and damage walls and ceilings. We find leaks fast and fix them before they get worse.",
    points: [
      {
        title: "Taps and pipes",
        text: "Dripping taps, leaking pipes, joints and mixers repaired or replaced.",
      },
      {
        title: "Bathroom and kitchen leaks",
        text: "Leaks under sinks, around toilets, showers and washing machine connections fixed.",
      },
      {
        title: "Roof and wall seepage",
        text: "We find where water is coming in and stop it at the source.",
      },
      {
        title: "Water tank leaks",
        text: "Leaking tanks, valves and connections repaired.",
      },
    ],
  },
  {
    id: "13",
    serviceId: "4",
    title: "Drainage works",
    img: "/assets/images/DrainageCleaning.jpeg",
    intro:
      "Blocked or slow drains? Bad smells? We clear blockages, clean drain lines and repair damaged drain pipes.",
    points: [
      {
        title: "Blocked drains cleared",
        text: "Sinks, basins, floor drains, toilets and gutters unblocked.",
      },
      {
        title: "Drain line cleaning",
        text: "Grease, hair and dirt cleared from drain pipes so water flows freely.",
      },
      {
        title: "Sewer line problems",
        text: "Backflow and blocked main lines inspected and repaired.",
      },
      {
        title: "Pipe replacement",
        text: "Cracked or broken drain pipes replaced with new ones.",
      },
    ],
  },
  {
    id: "14",
    serviceId: "4",
    title: "General plumbing",
    img: "/assets/images/Plumbing.jpg",
    intro:
      "From fitting a new tap to installing a geyser or water pump, our plumbers handle all kinds of plumbing work in your home.",
    points: [
      {
        title: "New fittings",
        text: "Taps, mixers, showers, sinks, commodes and bathroom accessories installed.",
      },
      {
        title: "Geysers and pumps",
        text: "Water heaters and water pumps installed, repaired and connected.",
      },
      {
        title: "Pipe work",
        text: "New water lines, re-piping and repairs for kitchens and bathrooms.",
      },
      {
        title: "Urgent problems",
        text: "Burst pipes and serious leaks? Call us and we will get to you as soon as we can.",
      },
    ],
  },
];

export const getDeepService = (id) => deepServices.find((item) => item.id === id);

export const getSubServices = (service) =>
  service ? service.subIds.map((id) => getDeepService(id)) : [];

// Service pages (/service-details?ID). Id 5 has no booking option of its own,
// so it books as Electrician (bookId).
export const serviceDetails = [
  {
    id: "1",
    bookId: "1",
    title: "Carpenter services in Islamabad",
    img: "/assets/images/blogDetailsImage2.jpg",
    video: "https://www.youtube.com/watch?v=wuLm8kMDZOk",
    intro:
      "Skilled carpenters for furniture assembly, repairs, doors, hinges, cabinets and custom woodwork. Small fix or bigger project, we do it properly the first time.",
    points: [
      {
        title: "Furniture assembly",
        text: "New beds, wardrobes, desks and flat-pack furniture put together strong and level.",
      },
      {
        title: "Furniture repair",
        text: "Wobbly chairs, broken drawers, loose joints and damaged wood fixed.",
      },
      {
        title: "Doors and hinges",
        text: "Doors that stick, sag or don't close, kitchen cabinet hinges and locks repaired or replaced.",
      },
      {
        title: "Custom woodwork",
        text: "Shelves, cabinets and wooden fittings made and fitted to your space.",
      },
      {
        title: "Finishing",
        text: "Sanding, polishing and touch-ups so the wood looks good and lasts longer.",
      },
      {
        title: "Clean and careful",
        text: "We protect your floors, work tidily and clean up before we leave.",
      },
    ],
  },
  {
    id: "2",
    bookId: "2",
    title: "Electrician services in Islamabad",
    img: "/assets/images/Electrician.jpeg",
    video: "https://www.youtube.com/watch?v=qn8htnR6XtY",
    intro:
      "Electrical problems are never something to guess at. Our electricians handle wiring, lights, switches, chandeliers and power faults safely and neatly.",
    points: [
      {
        title: "Wiring",
        text: "New wiring, rewiring and fault repairs for homes and offices.",
      },
      {
        title: "Lights and fittings",
        text: "Ceiling lights, LED upgrades, outdoor and security lights installed.",
      },
      {
        title: "Switches and sockets",
        text: "Broken, loose or burnt switches and sockets replaced.",
      },
      {
        title: "Chandeliers and fans",
        text: "Heavy lights and ceiling fans mounted securely and wired safely.",
      },
      {
        title: "Power problems",
        text: "Tripping breakers, outages and voltage problems found and fixed.",
      },
      {
        title: "Safety first",
        text: "Correct cables, correct loads and covered connections every time.",
      },
    ],
  },
  {
    id: "3",
    bookId: "3",
    title: "Handyman services in Islamabad",
    img: "/assets/images/RoutineMaintenance.jpg",
    video: "https://www.youtube.com/watch?v=Hh3MjLaDNG8",
    intro:
      "Got a list of small jobs that never get done? Our handymen fit curtains and blinds, mount TVs, drill and hang shelves, and take care of all the little fixes in one visit.",
    points: [
      {
        title: "Curtains and blinds",
        text: "Rods, rails and blinds fitted straight, level and strong.",
      },
      {
        title: "TV mounting",
        text: "TVs fixed firmly on the wall with cables hidden away.",
      },
      {
        title: "Drilling and hanging",
        text: "Shelves, mirrors, frames and hooks hung safely on any wall.",
      },
      {
        title: "Small repairs",
        text: "Door handles, locks, hooks, fittings and other small fixes around the house.",
      },
      {
        title: "Several jobs, one visit",
        text: "Make a list and we'll get through it in a single visit where possible.",
      },
      {
        title: "Tidy work",
        text: "We bring our own tools and clean up after the job.",
      },
    ],
  },
  {
    id: "4",
    bookId: "4",
    title: "Plumbing services in Islamabad",
    img: "/assets/images/Plumbing.jpg",
    video: "https://www.youtube.com/watch?v=3UywnY3lGhI",
    intro:
      "Leaking taps, blocked drains, burst pipes or new fittings, our plumbers fix water problems quickly and cleanly so your home runs smoothly again.",
    points: [
      {
        title: "Leak repairs",
        text: "Taps, pipes, joints, tanks and bathroom leaks found and fixed.",
      },
      {
        title: "Blocked drains",
        text: "Sinks, toilets, floor drains and main lines cleared.",
      },
      {
        title: "New fittings",
        text: "Taps, mixers, showers, sinks and commodes installed.",
      },
      {
        title: "Geysers and pumps",
        text: "Water heaters and pumps installed and repaired.",
      },
      {
        title: "Pipe work",
        text: "New water lines and old pipes replaced.",
      },
      {
        title: "Urgent help",
        text: "Burst pipe or serious leak? Call us right away and we'll get to you as soon as we can.",
      },
    ],
  },
  {
    id: "5",
    bookId: "2",
    title: "Electrical maintenance in Islamabad",
    img: "/assets/images/ElectricalMaintenance.jpeg",
    video: "https://www.youtube.com/watch?v=lYlBcy_y7U8",
    intro:
      "Regular electrical maintenance keeps your home or business safe, prevents breakdowns and saves money on big repairs later.",
    points: [
      {
        title: "Inspection and testing",
        text: "We check wiring, breakers, sockets and boards for wear and hidden faults.",
      },
      {
        title: "Early repairs",
        text: "Small problems fixed before they turn into expensive breakdowns.",
      },
      {
        title: "Worn parts replaced",
        text: "Old breakers, switches, cables and fittings replaced with new ones.",
      },
      {
        title: "Better efficiency",
        text: "A well-kept system wastes less electricity and protects your appliances.",
      },
      {
        title: "Homes and businesses",
        text: "Maintenance for houses, offices, shops and buildings.",
      },
      {
        title: "Safety",
        text: "Fewer fire and shock risks for your family, staff and customers.",
      },
    ],
  },
];

export const getServiceDetails = (id) => serviceDetails.find((item) => item.id === id);

// Other services shown on the home page.
export const extraServices = [
  "AC installation & repair",
  "Deep & sofa cleaning",
  "Water tank cleaning",
  "House & office moving",
  "Building & flooring",
  "Annual maintenance",
];

// Real customer reviews go here: { name, area, service, text }.
// The reviews section on the home page stays hidden while this list is empty.
export const reviews = [];

// Blog posts (/blog-details?ID)
export const blogPosts = [
  {
    id: "1",
    category: "Carpenter",
    title: "How to make your wooden furniture last for years",
    img: "/assets/images/blogDetailImage.jpg",
    excerpt:
      "Simple habits that keep tables, beds and cupboards strong and good-looking, and the signs that it's time to call a carpenter.",
    sections: [
      {
        paragraphs: [
          "Good wooden furniture can last a lifetime, but heat, damp, dust and daily use slowly wear it down. A little care goes a long way.",
        ],
      },
      {
        heading: "Everyday care",
        list: [
          "Dust with a soft, dry cloth. Avoid soaking wood with water.",
          "Keep furniture away from direct sunlight, heaters and AC vents, which dry and crack the wood.",
          "Use coasters and mats under hot dishes and cold glasses.",
          "Polish a few times a year with a furniture polish suited to the finish.",
        ],
      },
      {
        heading: "Fix small problems early",
        paragraphs: [
          "A loose screw or a wobbly leg is easy to fix today, but if you leave it, the joint wears out and the repair becomes bigger. Tighten loose screws and hinges as soon as you notice them.",
        ],
      },
      {
        heading: "When to call a carpenter",
        list: [
          "Joints that stay loose even after tightening.",
          "Cracked or broken legs, frames or drawer runners.",
          "Doors that sag, stick or won't close properly.",
          "Termite holes or soft, crumbling wood.",
        ],
      },
      {
        paragraphs: [
          "Our carpenters can repair, strengthen and refinish your furniture so it looks good and stays solid.",
        ],
      },
    ],
  },
  {
    id: "2",
    category: "Electrician",
    title: "6 warning signs your home wiring needs an electrician",
    img: "/assets/images/SafetyInspections.jpg",
    excerpt:
      "Flickering lights, warm switches or a burning smell are not things to ignore. Here's what to look out for.",
    sections: [
      {
        paragraphs: [
          "Electrical faults often give small warnings before they become dangerous. If you notice any of these signs, stop using the affected point and get it checked.",
        ],
      },
      {
        heading: "Signs to watch for",
        list: [
          "Lights that flicker or dim when an appliance turns on.",
          "Switches or sockets that feel warm, buzz or spark.",
          "A burning or melting plastic smell near sockets or the board.",
          "Breakers that trip again and again.",
          "Scorch marks or discolouring around sockets.",
          "Very old wiring, or extension boards used everywhere because there aren't enough sockets.",
        ],
      },
      {
        heading: "What you should do",
        paragraphs: [
          "Switch off the power to that area at the breaker if it is safe to do so, and don't try to open or repair the wiring yourself. Electrical work needs the right tools, training and safety checks.",
        ],
      },
      {
        paragraphs: [
          "Our electricians can find the fault, explain what's wrong and fix it safely.",
        ],
      },
    ],
  },
  {
    id: "3",
    category: "Handyman",
    title: "The small home jobs worth doing before summer",
    img: "/assets/images/RoutineMaintenance.jpg",
    excerpt:
      "A short checklist of quick fixes that make your home more comfortable and save trouble later.",
    sections: [
      {
        paragraphs: [
          "Small jobs pile up quickly. Getting them done in one go before the hot months makes the house more comfortable and stops little problems from growing.",
        ],
      },
      {
        heading: "Your checklist",
        list: [
          "Fit or fix curtains and blinds to keep rooms cooler.",
          "Check door and window handles, locks and hinges.",
          "Hang the shelves, mirrors and frames that are still waiting on the floor.",
          "Mount the TV and tidy the loose cables.",
          "Tighten loose fittings in the kitchen and bathroom.",
        ],
      },
      {
        heading: "Save time with one visit",
        paragraphs: [
          "Write down everything that needs doing and send it to us on WhatsApp. One handyman can often finish the whole list in a single visit.",
        ],
      },
    ],
  },
  {
    id: "4",
    category: "Plumbing",
    title: "Why a small leak should never be ignored",
    img: "/assets/images/LeakageInspectionRepair.jpeg",
    excerpt:
      "A dripping tap or a damp patch may look harmless, but it can lead to bigger bills and damaged walls.",
    sections: [
      {
        paragraphs: [
          "Leaks rarely fix themselves. Even a slow drip wastes a lot of water over a month, and hidden leaks can soak into walls, floors and ceilings.",
        ],
      },
      {
        heading: "Common signs of a leak",
        list: [
          "Damp patches, peeling paint or bubbling plaster.",
          "A musty smell or mould in corners.",
          "The water tank emptying faster than usual.",
          "Dripping taps or water around the base of the toilet.",
          "Low water pressure in one part of the house.",
        ],
      },
      {
        heading: "What to do",
        paragraphs: [
          "If water is leaking heavily, turn off the main valve and call a plumber straight away. For smaller leaks, don't wait too long, because the repair is usually simpler and cheaper when it's caught early.",
        ],
      },
      {
        paragraphs: [
          "Our plumbers can find the source of the leak and fix it cleanly.",
        ],
      },
    ],
  },
];

export const getBlogPost = (id) => blogPosts.find((item) => item.id === id);

export const readTime = (post) => {
  const words = post.sections
    .flatMap((section) => [section.heading || "", ...(section.paragraphs || []), ...(section.list || [])])
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};
