// English question bank. Keep the same themes and question order as questions.js.
BANQUES.en = {
  "Architecture": [
    ["What does FTTH stand for?", ["Fiber To The Home", "Fiber To The Hub", "Fast Transfer To Home", "Fiber Terminal To Host"], 0, "FTTH: the fiber reaches the subscriber's home."],
    ["In a PON, which device sits in the central office?", ["OLT", "ONT", "Wall outlet", "Distribution terminal"], 0, "The OLT (Optical Line Terminal) controls the PON tree."],
    ["Which device is installed at the subscriber's premises?", ["ONT / ONU", "OLT", "Street cabinet", "ODF"], 0, "The ONT converts the optical signal to Ethernet, telephone, etc."],
    ["Why is the network called passive (PON)?", ["No powered equipment between OLT and ONT", "It only carries voice", "The ONT needs no electricity", "It works without fiber"], 0, "Distribution uses optical splitters that need no power."],
    ["What is the correct order from central office to subscriber?", ["NRO → SRO → PBO → PTO", "NRO → PBO → SRO → PTO", "SRO → NRO → PTO → PBO", "PTO → PBO → NRO → SRO"], 0, "French terms: central office (NRO), cabinet (SRO), terminal (PBO), wall outlet (PTO)."],
    ["What is the PBO?", ["Optical distribution terminal near the subscriber", "Optical base station", "Optical noise power", "OLT patch panel"], 0, "It is the last distribution point before the drop cable."],
    ["Which element splits one fiber's signal to several subscribers?", ["Optical splitter", "Ethernet switch", "Amplifier", "Cleaver"], 0, "The splitter divides optical power between its outputs."],
    ["What is a point-to-point (P2P) architecture?", ["A dedicated fiber per subscriber from the central office", "One fiber shared by 64 subscribers", "A radio link", "A copper network"], 0, "In P2P each subscriber has their own fiber."]
  ],
  "GPON / XGS-PON": [
    ["What is the nominal GPON downstream rate?", ["2.5 Gbit/s", "1 Gbit/s", "10 Gbit/s", "100 Mbit/s"], 0, "ITU-T G.984: about 2.488 Gbit/s downstream, shared."],
    ["What is the nominal GPON upstream rate?", ["1.25 Gbit/s", "2.5 Gbit/s", "10 Gbit/s", "155 Mbit/s"], 0, "About 1.244 Gbit/s upstream."],
    ["GPON downstream wavelength?", ["1490 nm", "1310 nm", "850 nm", "1625 nm"], 0, "1490 nm downstream, 1310 nm upstream."],
    ["GPON upstream wavelength?", ["1310 nm", "1490 nm", "1550 nm", "850 nm"], 0, "The ONT transmits at 1310 nm."],
    ["Which rates does XGS-PON offer?", ["10 Gbit/s symmetric", "10 down / 2.5 up", "2.5 symmetric", "40 symmetric"], 0, "XGS-PON (ITU-T G.9807.1): S means symmetric."],
    ["How do ONTs share the upstream channel?", ["TDMA (time sharing)", "CSMA/CD", "One fiber per ONT", "Radio FDMA"], 0, "The OLT assigns time slots to each ONT."],
    ["What is ranging used for?", ["Compensating for different ONT distances", "Measuring fiber colors", "Cleaning connectors", "Raising laser power"], 0, "It avoids upstream collisions by adjusting each ONT's delay."],
    ["How is downstream traffic delivered in GPON?", ["All ONTs receive it and each filters its own", "Sent only down the destination fiber", "By radio", "One wavelength per subscriber"], 0, "It is broadcast; AES encryption protects the data."]
  ],
  "Fibers and connectors": [
    ["Most common single-mode fiber standard for transport?", ["ITU-T G.652.D", "OM3", "OM1", "Cat 6A"], 0, "G.652.D is the standard single-mode fiber."],
    ["Which fiber best tolerates bends indoors?", ["G.657.A", "G.652.B", "OM4", "OM2"], 0, "G.657 is designed for small bend radii."],
    ["Cladding diameter of an optical fiber?", ["125 µm", "9 µm", "250 µm", "900 µm"], 0, "Single-mode core ≈ 9 µm, cladding 125 µm, coating 250 µm."],
    ["Usual color of an SC/APC connector?", ["Green", "Blue", "Beige", "Red"], 0, "APC = green, single-mode UPC = blue."],
    ["What is special about an APC connector?", ["Ferrule polished at about 8°", "Metal contact", "Two fibers required", "No ferrule"], 0, "The angle sends reflections into the cladding."],
    ["Can an APC connector mate with a UPC one?", ["No, high loss and risk of damage", "Yes, with no effect", "Yes, loss decreases", "Yes, if colors differ"], 0, "The ferrule geometries are incompatible."],
    ["TIA-598 color code: what is fiber no. 1?", ["Blue", "Red", "Green", "White"], 0, "Blue, orange, green, brown... Some operators use another code."],
    ["TIA-598 color code: what is fiber no. 2?", ["Orange", "Green", "Brown", "Yellow"], 0, "The order starts blue, orange, green, brown."]
  ],
  "Installation and splicing": [
    ["Which tool cuts the fiber cleanly before splicing?", ["Cleaver", "Stripper", "Utility knife", "Kevlar scissors"], 0, "The cleaver produces a flat, perpendicular end face."],
    ["Correct order to prepare a splice?", ["Strip, clean, cleave, splice", "Cleave, strip, splice, clean", "Splice, cleave, clean, strip", "Clean, splice, strip, cleave"], 0, "After cleaving, do not wipe or touch the fiber."],
    ["When must the splice protection sleeve be slid on?", ["Before splicing", "After placing in the tray", "Never", "After the OTDR test"], 0, "It cannot be added after the splice."],
    ["Typical target loss for a good fusion splice?", ["0.1 dB or less", "About 1 dB", "About 3 dB", "10 dB"], 0, "The acceptance value depends on the specifications."],
    ["What is used to clean bare fiber?", ["Lint-free wipe and isopropyl alcohol", "Water and cloth", "Sandpaper", "Blowing on it"], 0, "Dust degrades the splice."],
    ["What to do with fiber offcuts?", ["Put them in a dedicated closed container", "Leave them on the floor", "Put them in your pocket", "Blow them off the table"], 0, "Glass shards can penetrate the skin."],
    ["Why respect the minimum bend radius?", ["To avoid loss and breakage", "To change wavelength", "To increase bit rate", "To shorten the cable"], 0, "A tight bend leaks light and weakens the fiber."],
    ["Laser safety rule in the field?", ["Never look into a fiber or connector", "Glance briefly to check", "Use a magnifier on a live fiber", "Risk exists only if light is visible"], 0, "Infrared light is invisible but can be harmful."]
  ],
  "Testing and troubleshooting": [
    ["Which instrument locates a break from a distance?", ["OTDR", "Multimeter", "Cleaver", "Fusion splicer"], 0, "The OTDR analyzes backscattered and reflected light against distance."],
    ["What does a power meter measure?", ["Optical power in dBm", "Voltage", "Cable length only", "Temperature"], 0, "It checks the received signal level."],
    ["What is a VFL (red light source) for?", ["Finding nearby breaks and identifying a fiber", "Precisely measuring 20 km", "Splicing", "Configuring the ONT"], 0, "Visible light escapes at faults."],
    ["A reflective spike on an OTDR trace often indicates:", ["A connector or a break", "A perfect splice", "A healthy continuous fiber", "A power failure"], 0, "A sudden change of refractive index causes a reflection."],
    ["Why use a launch cable with an OTDR?", ["To see the first connector beyond the dead zone", "To raise the bit rate", "To power the device", "To protect the cable from rain"], 0, "It allows the first event to be measured properly."],
    ["Which wavelength tests a live fiber without disturbing traffic?", ["1625 or 1650 nm", "1490 nm", "1310 nm", "850 nm"], 0, "These are outside traffic bands; suitable filtering is required."],
    ["Red LOS light on an ONT: what to check first?", ["Optical continuity and connection", "Wi-Fi password", "HDMI cable", "PC DNS"], 0, "LOS = Loss Of Signal."],
    ["First reflex before plugging in a ferrule?", ["Inspect it with a microscope and clean if needed", "Touch it", "Sand it", "Heat it"], 0, "Dirty connectors are a common cause of faults."]
  ],
  "Power budget": [
    ["Typical loss of a 1:2 splitter?", ["About 3.5 dB", "About 0.1 dB", "About 10 dB", "About 17 dB"], 0, "Halving the power costs 3 dB, plus internal losses."],
    ["Typical loss of a 1:8 splitter?", ["About 10.5 dB", "About 3.5 dB", "About 17 dB", "About 25 dB"], 0, "9 dB in theory, plus real losses."],
    ["Typical loss of a 1:32 splitter?", ["About 17 dB", "About 7 dB", "About 10 dB", "About 32 dB"], 0, "15 dB in theory, plus real losses."],
    ["Maximum optical budget of GPON class B+?", ["28 dB", "15 dB", "40 dB", "5 dB"], 0, "Class B+: 28 dB. Class C+: 32 dB."],
    ["Typical single-mode attenuation at 1310 nm?", ["About 0.35 dB/km", "About 3 dB/km", "About 10 dB/km", "About 0.001 dB/km"], 0, "At 1550 nm it is lower: about 0.2 dB/km."],
    ["-3 dB means the power is:", ["Roughly halved", "Divided by 3", "Divided by 10", "Doubled"], 0, "10·log10(0.5) ≈ -3 dB."],
    ["+3 dBm launched with 25 dB loss: received power?", ["-22 dBm", "+28 dBm", "-28 dBm", "-25 dBm"], 0, "3 - 25 = -22 dBm."],
    ["Why keep a margin in the power budget?", ["Aging and future repairs", "To change fiber colors", "To lower voltage", "It is useless"], 0, "About 3 dB is often reserved."]
  ]
};
