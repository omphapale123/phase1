export const companyData = [
  {
    id: 1,
    name: "COMET POLYPLAST PVT LTD",
    score: 6,
    industry: "Finished Products",
    profile:
      "We are the Leading Manufacturer of uPVC,cPVC,SWR,Agree Pipe and Fittings & Column,HDPE,MDPE,Garden Pipes, P.T.M.T. Taps.",
    state: "Gujarat",
  },
  {
    id: 2,
    name: "RISHABH TRIEXIM LLP",
    score: 9,
    industry: "Raw Materials",
    profile:
      "We are importer & trader of all Kind of polymers. Specializes in PVC, HDPE, LDPE, LLDPE, PP, PET, Melamine & various other allied products",
    state: "Tamil Nadu",
  },
  {
    id: 3,
    name: "GEM ORION MACHINERY PRIVATE LIMITED",
    score: 9,
    industry: "Medical, Moulding and Thermoforming Machinery",
    profile:
      "Indo-Japanese Joint Venture Manufacturing Company Inverter Chillers(Accuracy+/-0.5DegC) Precision Chillers(Accuracy+/-1DegC)",
    state: "Tamil Nadu",
  },
  {
    id: 4,
    name: "JAY INSTRUMENTS AND SYSTEMS PRIVATE LIMITED",
    score: 3,
    industry: "Testing Equipments",
    profile:
      "We provide glossmeter, spectrophotometer, chromameter, weighing machine, continuous inkjet printer, laboratory sprat dryer",
    state: "Maharashtra",
  },
  {
    id: 5,
    name: "QUALERO TECHNOLOGIES",
    score: 1,
    industry: "Printing Machinery",
    profile:
      "MANUFACTRURER OF FLXIBLE PACKAGING MACHINERY AND ITS SPARE LIKE SLITTER MACHINE, ROTO GRAVURE PRININTING MACHINE, SOLVENTLESS MACHINE",
    state: "Gujarat",
  },
  {
    id: 6,
    name: "AAV MINERAL & CHEMICALS INDUSTRIES PVT. LTD.",
    score: 7,
    industry: "Raw Materials",
    profile:
      "We manufacture specialized minerals for specific industries and are now creating very high quality of desiccant powder and desiccant master batches",
    state: "Delhi",
  },
  {
    id: 7,
    name: "PARSHWANATH INDUSTRIES",
    score: 10,
    industry: "Moulding and Thermoforming Machinery",
    profile:
      "Leading manufacturer and trader of Paper & Biodegradable Disposable making Machines, Raw Material of Paper & Biodegradable Disposable Cutlery Products",
    state: "Rajasthan",
  },
  {
    id: 8,
    name: "LORANDI SILOS INDIA PRIVATE LIMITED",
    score: 7,
    industry: "Extrusion Machinery",
    profile:
      "We specialize in Material Conveying, Automation and Storage, including Silos, Textile silos, Mixers, Pallet Debagging",
    state: "Tamil Nadu",
  },
  {
    id: 9,
    name: "TEXZIUM INTERNATIONAL PRIVATE LIMITED",
    score: 9,
    industry: "Machinery and Spares",
    profile:
      "We are FIBC Webbing Sling Needle Looms Manufacturers. We also deal in High Speed Needle Looms, Braiding Machines, Warping Machines",
    state: "Delhi",
  },
  {
    id: 10,
    name: "PLASTOFLEX INDIA PVT LTD",
    score: 8,
    industry: "Finished Products",
    profile: "Leading manufacturer of flexible hoses and tubing solutions for various industrial applications",
    state: "Karnataka",
  },
  {
    id: 11,
    name: "POLYMER INNOVATIONS LTD",
    score: 6,
    industry: "Raw Materials",
    profile: "Supplier of premium polymer compounds and additives for automotive and packaging industries",
    state: "Andhra Pradesh",
  },
  {
    id: 12,
    name: "APEX MOULDING SOLUTIONS",
    score: 8,
    industry: "Moulding Machinery",
    profile: "Provides advanced injection moulding equipment and technical support for plastic manufacturers",
    state: "Gujarat",
  },
  {
    id: 13,
    name: "PRECISION DIES & TOOLS",
    score: 5,
    industry: "Dies and Moulds",
    profile: "Specialized in manufacturing precision molds and dies for plastic and rubber industries",
    state: "Maharashtra",
  },
  {
    id: 14,
    name: "GLOBAL PLASTICS TRADING",
    score: 7,
    industry: "Raw Materials",
    profile: "International importer and distributor of virgin and recycled plastic materials",
    state: "Tamil Nadu",
  },
  {
    id: 15,
    name: "TECH PACKAGING SYSTEMS",
    score: 9,
    industry: "Printing Machinery",
    profile: "Advanced packaging machinery solutions including printing, sealing, and labeling equipment",
    state: "Kerala",
  },
  {
    id: 16,
    name: "INDUSTRIAL AUTOMATION SOLUTIONS",
    score: 8,
    industry: "Machinery and Spares",
    profile: "Robotic automation systems and conveyor solutions for manufacturing plants",
    state: "Telangana",
  },
  {
    id: 17,
    name: "QUALITY TESTING LABS",
    score: 6,
    industry: "Testing Equipments",
    profile: "Comprehensive testing and quality assurance services for plastic manufacturers",
    state: "Uttar Pradesh",
  },
  {
    id: 18,
    name: "SUSTAINABLE MATERIALS CO",
    score: 9,
    industry: "Raw Materials",
    profile: "Eco-friendly and sustainable polymer solutions for environmentally conscious manufacturers",
    state: "Karnataka",
  },
  {
    id: 19,
    name: "ADVANCED EXTRUSION TECH",
    score: 7,
    industry: "Extrusion Machinery",
    profile: "Cutting-edge extrusion equipment for pipes, films, and specialized plastic products",
    state: "Gujarat",
  },
  {
    id: 20,
    name: "MASTER CRAFTS MOULDING",
    score: 8,
    industry: "Finished Products",
    profile: "Custom plastic moulding services with expertise in medical and automotive sectors",
    state: "Tamil Nadu",
  },
]

export function getRandomCompanies(count = 15) {
  const shuffled = [...companyData].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
