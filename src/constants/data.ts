import { Entity, Factor, GRISection, IntensityMetric } from "../types";

export const ENTITIES: Record<string, Entity> = {
  wacot: {
    name: "WACOT Rice Limited",
    location: "Argungu, Kebbi State",
    s1: 4820, s2: 1240, s3: 18600,
    s1pct: 20, s2pct: 5, s3pct: 75,
    completed: 4, total: 11,
    driver: "Flooded paddy CH₄ / boiler diesel",
    tracker: [
      { cat: "Scope 1", point: "Diesel — generators", unit: "Litres/month", status: "submitted" },
      { cat: "Scope 1", point: "Diesel — boilers", unit: "Litres/month", status: "submitted" },
      { cat: "Scope 1", point: "Rice husk combustion", unit: "kg/month", status: "pending" },
      { cat: "Scope 1", point: "Refrigerant top-ups", unit: "kg/year", status: "pending" },
      { cat: "Scope 2", point: "Grid electricity (KEDS)", unit: "kWh/month", status: "submitted" },
      { cat: "Scope 3", point: "Fertiliser to outgrowers", unit: "kg/season", status: "pending" },
      { cat: "Scope 3", point: "Flooded paddy hectares", unit: "ha/season", status: "overdue" },
      { cat: "Scope 3", point: "Farm transport distances", unit: "km/trips", status: "pending" },
    ],
  },
  wasil: {
    name: "West African Soy Industries",
    location: "Sagamu & Ota, Ogun State",
    s1: 6100, s2: 2300, s3: 9400,
    s1pct: 34, s2pct: 13, s3pct: 53,
    completed: 3, total: 9,
    driver: "Hexane fugitive emissions / boiler diesel",
    tracker: [
      { cat: "Scope 1", point: "Boiler diesel — Sagamu", unit: "Litres/month", status: "submitted" },
      { cat: "Scope 1", point: "Boiler diesel — Ota", unit: "Litres/month", status: "pending" },
      { cat: "Scope 1", point: "Hexane solvent losses", unit: "kg/month", status: "overdue" },
      { cat: "Scope 1", point: "Refrigerant top-ups", unit: "kg/year", status: "pending" },
      { cat: "Scope 2", point: "Grid electricity — Sagamu", unit: "kWh/month", status: "submitted" },
      { cat: "Scope 2", point: "Grid electricity — Ota", unit: "kWh/month", status: "submitted" },
      { cat: "Scope 3", point: "Soybean sourcing volumes", unit: "MT/month", status: "pending" },
      { cat: "Scope 3", point: "Inbound transport data", unit: "km + MT/trip", status: "pending" },
    ],
  },
  chi: {
    name: "Chi Farms Limited",
    location: "Ajanla, Oyo & Ogun States",
    s1: 5300, s2: 1800, s3: 22100,
    s1pct: 18, s2pct: 6, s3pct: 76,
    completed: 2, total: 9,
    driver: "Animal feed upstream / manure N₂O & CH₄",
    tracker: [
      { cat: "Scope 1", point: "Generator diesel — all sites", unit: "Litres/month", status: "submitted" },
      { cat: "Scope 1", point: "LPG — brooder house heating", unit: "kg/month", status: "pending" },
      { cat: "Scope 1", point: "Average live bird count", unit: "head count/month", status: "overdue" },
      { cat: "Scope 1", point: "Manure management method", unit: "MT/month + method", status: "pending" },
      { cat: "Scope 1", point: "Refrigerant top-ups (R-22)", unit: "kg/year", status: "pending" },
      { cat: "Scope 2", point: "Grid electricity — all sites", unit: "kWh/month", status: "submitted" },
      { cat: "Scope 3", point: "Animal feed by ingredient", unit: "MT/month", status: "pending" },
      { cat: "Scope 3", point: "Slaughterhouse wastewater", unit: "m³/month", status: "pending" },
    ],
  },
  group: {
    name: "TGI Group — Consolidated",
    location: "All manufacturing entities",
    s1: 16220, s2: 5340, s3: 50100,
    s1pct: 23, s2pct: 7, s3pct: 70,
    completed: 9, total: 32,
    driver: "Outgrower farming / feed procurement",
    tracker: [
      { cat: "Scope 3", point: "Business air travel", unit: "trips/year", status: "pending" },
      { cat: "Scope 3", point: "Employee commuting data", unit: "head + km", status: "pending" },
      { cat: "Scope 1", point: "TGI Distri fleet diesel", unit: "Litres/month", status: "submitted" },
      { cat: "Scope 3", point: "Solid waste + disposal method", unit: "MT/month", status: "pending" },
      { cat: "Scope 1", point: "Operational control confirmation", unit: "Categorical", status: "submitted" },
      { cat: "Scope 1", point: "Base year selection (2023/24)", unit: "Year", status: "submitted" },
    ],
  },
};

export const FACTORS: Factor[] = [
  { id: "f1", scope: "S1", desc: "Diesel combustion (stationary boilers & generators)", factor: "2.68 kg CO₂e / litre", unit: "litres", mult: 0.00268, std: "DEFRA 2023 / IPCC AR6", entities: ["W", "WA", "C"], tags: ["s1", "wacot", "wasil", "chi"] },
  { id: "f2", scope: "S1", desc: "LPG combustion (brooder heating)", factor: "1.56 kg CO₂e / litre", unit: "litres", mult: 0.00156, std: "DEFRA 2023", entities: ["W", "C"], tags: ["s1", "wacot", "chi"] },
  { id: "f3", scope: "S1", desc: "Natural gas combustion", factor: "2.04 kg CO₂e / m³", unit: "m³", mult: 0.00204, std: "IPCC AR6 (100-yr GWP)", entities: ["WA", "W"], tags: ["s1", "wasil", "wacot"] },
  { id: "f4", scope: "S1", desc: "Hexane solvent losses (fugitive)", factor: "GWP 1 — VOC disclosure", unit: "kg", mult: 0.001, std: "IPCC AR6 / DEFRA", entities: ["WA"], tags: ["s1", "wasil"] },
  { id: "f5", scope: "S1", desc: "Flooded rice paddy CH₄ (outgrower farms)", factor: "1.3 kg CH₄/ha/day", unit: "ha-days", mult: 0.0364, std: "IPCC 2006 Vol.4 Ch.5", entities: ["W"], tags: ["s1", "s3", "wacot"] },
  { id: "f6", scope: "S1", desc: "Synthetic fertiliser N₂O (outgrower fields)", factor: "1% of N applied → N₂O-N", unit: "kg N applied", mult: 0.0298, std: "IPCC 2006 Vol.4 Ch.11", entities: ["W", "WA"], tags: ["s1", "s3", "wacot", "wasil"] },
  { id: "f7", scope: "S1", desc: "Poultry manure CH₄ (broiler litter)", factor: "0.001 kg CH₄/head/day", unit: "head-days", mult: 0.000028, std: "IPCC 2006 Vol.4 Ch.10", entities: ["C"], tags: ["s1", "chi"] },
  { id: "f8", scope: "S1", desc: "Poultry manure N₂O (litter management)", factor: "0.001 kg N₂O/head/yr", unit: "head-years", mult: 0.000298, std: "IPCC 2006 Vol.4 Ch.10", entities: ["C"], tags: ["s1", "chi"] },
  { id: "f9", scope: "S1", desc: "Refrigerant R-22 (cold storage & A/C)", factor: "GWP 1,810 → 1.81 tCO₂e/kg", unit: "kg", mult: 1.81, std: "IPCC AR6 Table 7.SM.7", entities: ["W", "C"], tags: ["s1", "wacot", "chi"] },
  { id: "f10", scope: "S1", desc: "Refrigerant R-404A (processing cold chain)", factor: "GWP 3,922 → 3.92 tCO₂e/kg", unit: "kg", mult: 3.922, std: "IPCC AR6 Table 7.SM.7", entities: ["C"], tags: ["s1", "chi"] },
  { id: "f11", scope: "S2", desc: "Nigerian grid electricity (national grid)", factor: "0.431 kg CO₂e / kWh", unit: "kWh", mult: 0.000431, std: "ECOWAS/ECREEE 2022", entities: ["W", "WA", "C"], tags: ["s2", "wacot", "wasil", "chi"] },
  { id: "f12", scope: "S3", desc: "Road freight diesel HGV (logistics)", factor: "0.11 kg CO₂e / tonne-km", unit: "tonne-km", mult: 0.00011, std: "DEFRA 2023 / GHG Protocol", entities: ["A"], tags: ["s3", "wacot", "wasil", "chi"] },
];

export const GRI_SECTIONS: GRISection[] = [
  {
    code: "305-1", title: "Direct (Scope 1) GHG emissions",
    rows: [
      { entity: "WACOT Rice", sources: "Diesel (gen/boilers), rice husk, vehicle fleet, R-22", tco2e: 4820, pct: "29.7%", std: "DEFRA 23 / AR6" },
      { entity: "WASIL", sources: "Diesel (boilers Sagamu/Ota), hexane fugitive, gen fuel", tco2e: 6100, pct: "37.6%", std: "DEFRA 23 / AR6" },
      { entity: "Chi Farms", sources: "Gen diesel, LPG brooders, manure N₂O/CH₄, R-22/R-404A", tco2e: 5300, pct: "32.7%", std: "IPCC 06 / AR6" },
      { entity: "Group total", sources: "Manufacturing sector", tco2e: 16220, pct: "100%", std: "", total: true },
    ],
    narrative: "Scope 1 emissions use the GHG Protocol Corporate Standard. Stationary combustion: DEFRA 2023 (diesel: 2.68 kg CO₂e/L; LPG: 1.56; natural gas: 2.04 kg CO₂e/m³). Refrigerants: IPCC AR6 GWP100 (R-22: 1,810; R-404A: 3,922). Poultry manure: IPCC 2006 Vol.4 Ch.10.",
  },
  {
    code: "305-2", title: "Energy indirect (Scope 2) GHG emissions",
    rows: [
      { entity: "WACOT Rice", sources: "KEDS (Kebbi DisCo)", tco2e: 1240, pct: "23.2%", std: "0.431 kg/kWh · ECREEE 22" },
      { entity: "WASIL", sources: "IBEDC (Sagamu + Ota)", tco2e: 2300, pct: "43.1%", std: "0.431 kg/kWh · ECREEE 22" },
      { entity: "Chi Farms", sources: "IBEDC (all farm sites)", tco2e: 1800, pct: "33.7%", std: "0.431 kg/kWh · ECREEE 22" },
      { entity: "Group total", sources: "Location-based method", tco2e: 5340, pct: "100%", std: "Nigeria-specific", total: true },
    ],
    narrative: "Scope 2 reported using location-based method. Nigerian grid EF: 0.431 kg CO₂e/kWh (ECREEE 2022). Market-based reporting pending renewable energy certificate procurement. WACOT generator electricity captured under Scope 1.",
  },
  {
    code: "305-3", title: "Other indirect (Scope 3) GHG emissions",
    rows: [
      { entity: "WACOT Rice", sources: "Cat.1: Fertiliser N₂O — outgrower farms", tco2e: 7200, pct: "12.6%", std: "IPCC 2006 Vol.4 Ch.11" },
      { entity: "WACOT Rice", sources: "Agri: Flooded paddy CH₄ — 5,143 ha", tco2e: 8200, pct: "14.3%", std: "IPCC 2006 Vol.4 Ch.5" },
      { entity: "Chi Farms", sources: "Cat.1: Purchased animal feed upstream", tco2e: 18500, pct: "32.3%", std: "GHG Protocol Agri." },
      { entity: "WASIL", sources: "Cat.1: Soybean/oilseed upstream", tco2e: 6800, pct: "11.9%", std: "GHG Protocol Agri." },
      { entity: "All entities", sources: "Cat.4 + 9: Transport (upstream + TGI Distri)", tco2e: 9600, pct: "16.8%", std: "DEFRA 23 · 0.11 kg/t-km" },
      { entity: "All entities", sources: "Cat.5: Waste — all entities", tco2e: 7000, pct: "12.2%", std: "IPCC 2006 / DEFRA 23" },
      { entity: "Group total", sources: "7 of 15 GHG Protocol categories", tco2e: 57300, pct: "100%", std: "", total: true },
    ],
    narrative: "Scope 3 covers highest-materiality categories. Flooded paddy CH₄ is the single largest individual source. Categories 6 & 7 (travel/commuting) data collection in progress. All values in tCO₂e using IPCC AR6 GWP100.",
  },
];

export const INTENSITY_METRICS: IntensityMetric[] = [
  { label: "WACOT Rice — milling", val: "0.094", unit: "tCO₂e / tonne paddy milled (S1+S2)" },
  { label: "WASIL — refining", val: "0.117", unit: "tCO₂e / tonne oil refined (S1+S2)" },
  { label: "Chi Farms — processing", val: "2.43", unit: "tCO₂e / 1,000 birds processed (S1+S2)" },
];

export const ENTITY_LIST = [
  { key: "wacot", label: "WACOT Rice", sub: "Tier 1 · Kebbi State" },
  { key: "wasil", label: "WASIL", sub: "Tier 1 · Sagamu/Ota" },
  { key: "chi", label: "Chi Farms", sub: "Tier 1 · Oyo/Ogun" },
  { key: "group", label: "TGI Group", sub: "Consolidated" },
];
