import type { Buyer } from "@/components/BuyerCard";

export const mockBuyers: Buyer[] = [
  {
    id: "b1",
    name: "Ava Johnson",
    firm: "Northbridge Capital",
    interests: ["SaaS", "Marketplace", "Fintech"],
    dealSize: "$1M — $10M",
    timeline: "3-6 months",
    location: "US & SEA",
    experience: "Some experience",
    summary: "Operator-investor seeking product-led SaaS with strong retention, light capex."
  },
  {
    id: "b2",
    name: "Daniel Wu",
    firm: "Azure Ridge Partners",
    interests: ["E-commerce", "F&B", "Logistics"],
    dealSize: "$500k — $5M",
    timeline: "6-12 months",
    location: "APAC",
    experience: "First-time buyer",
    summary: "Looking for stable cashflow businesses with strong supplier relationships."
  },
  {
    id: "b3",
    name: "Sofia Mendes",
    firm: "Lighthouse Equity",
    interests: ["Healthcare", "Manufacturing"],
    dealSize: "$5M — $25M",
    timeline: "< 3 months",
    location: "Global",
    experience: "Experienced (3+ deals)",
    summary: "Roll-up strategy in device manufacturing; prefer ISO-certified operations."
  }
];
