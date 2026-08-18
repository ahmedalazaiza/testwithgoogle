export type PricingTier = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  price: string;
  priceNote: string;
  accent: string;
  image: string;
  tags: string[];
  components: string;
  componentLabel: string;
  includes: { label: string; detail: string }[];
  features: string[];
  specs: { label: string; value: string }[];
  pricingTiers: PricingTier[];
};

export const products: Product[] = [
  {
    id: "01",
    slug: "mobile-ui-kit",
    name: "Mobile UI Kit",
    tagline: "80+ screens. Every state. Production-ready.",
    category: "Mobile",
    description:
      "A complete mobile design system built for modern iOS and Android products. Every screen, every component, every micro-interaction — designed to ship without redesign.",
    price: "$299",
    priceNote: "One-time purchase · Lifetime updates",
    accent: "#CAFF47",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1600&h=900&fit=crop&auto=format",
    tags: ["iOS", "Android", "Figma", "React Native"],
    components: "80+",
    componentLabel: "Screens",
    includes: [
      { label: "80+ fully designed screens", detail: "Onboarding, dashboard, profile, settings, checkout, and more" },
      { label: "300+ component variants", detail: "Buttons, inputs, cards, modals, navigation — every state covered" },
      { label: "Dark & light mode", detail: "Full dual-mode support with proper color tokens and variables" },
      { label: "Design token system", detail: "Color, typography, spacing — all tokenized for easy theming" },
      { label: "Figma auto-layout", detail: "Every component built with modern auto-layout and variables" },
      { label: "Developer handoff notes", detail: "Annotations, specs, and code references on every screen" },
      { label: "Prototyping flows", detail: "Connected screens with Figma interactions and smooth transitions" },
      { label: "Lifetime updates", detail: "Free updates forever as we add new screens and patterns" },
    ],
    features: [
      "iOS & Android design guidelines compliant",
      "Gesture-friendly interaction patterns",
      "Accessibility labels on every component",
      "Native navigation (tab bar, stack, drawer)",
      "Custom icon set — 200+ icons",
      "Onboarding & empty state templates",
      "Form patterns & validation states",
      "Push notification & modal templates",
    ],
    specs: [
      { label: "Format", value: "Figma (.fig)" },
      { label: "Screens", value: "80+ Screens" },
      { label: "Components", value: "300+ Variants" },
      { label: "Modes", value: "Dark + Light" },
      { label: "Platforms", value: "iOS & Android" },
      { label: "Updates", value: "Lifetime" },
    ],
    pricingTiers: [
      {
        name: "Starter",
        price: "$299",
        description: "Perfect for solo designers and small teams",
        features: ["Full Figma file", "All 80+ screens", "Dark + light mode", "Single license", "3 months support"],
      },
      {
        name: "Team",
        price: "$799",
        description: "For design teams working at scale",
        features: ["Full Figma file", "All 80+ screens", "Dark + light mode", "Unlimited team licenses", "12 months support", "Priority updates", "30-min onboarding call"],
        highlighted: true,
      },
    ],
  },
  {
    id: "02",
    slug: "web-dashboard",
    name: "Web Dashboard",
    tagline: "40+ templates. Enterprise data. Dark-first.",
    category: "Web App",
    description:
      "Enterprise-grade dashboard templates engineered for complex data products. Analytics, admin panels, SaaS tools — everything your engineering team needs to build confidently.",
    price: "$399",
    priceNote: "One-time purchase · Lifetime updates",
    accent: "#4A90E2",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=900&fit=crop&auto=format",
    tags: ["React", "Figma", "Dark Mode", "SaaS"],
    components: "40+",
    componentLabel: "Templates",
    includes: [
      { label: "40+ dashboard templates", detail: "Analytics, CRM, admin, finance, ops, and more" },
      { label: "50+ data visualization components", detail: "Charts, graphs, tables, KPI cards — all in Recharts-ready spec" },
      { label: "Dark & light mode", detail: "Dark-first design with full light mode equivalents" },
      { label: "Responsive grid system", detail: "12-column grid, works from 768px to 2560px" },
      { label: "Data table components", detail: "Sortable, filterable, paginated tables with all states" },
      { label: "Sidebar & navigation patterns", detail: "Collapsible sidebar, breadcrumbs, command palette" },
      { label: "Form & filter system", detail: "Complex filters, multi-select, date range pickers" },
      { label: "Status & notification system", detail: "Toasts, banners, badges, progress indicators" },
    ],
    features: [
      "WCAG 2.1 AA accessibility ready",
      "Figma components with React prop parity",
      "Responsive from tablet to ultrawide",
      "Complex data table patterns",
      "Multi-tenant architecture support",
      "Role-based view variants",
      "Real data placeholder copy",
      "Storybook documentation specs",
    ],
    specs: [
      { label: "Format", value: "Figma (.fig)" },
      { label: "Templates", value: "40+ Templates" },
      { label: "Components", value: "200+ Variants" },
      { label: "Modes", value: "Dark + Light" },
      { label: "Grid", value: "12-column responsive" },
      { label: "Updates", value: "Lifetime" },
    ],
    pricingTiers: [
      {
        name: "Startup",
        price: "$399",
        description: "For startups building their first data product",
        features: ["Full Figma file", "All 40+ templates", "Dark + light mode", "Single license", "3 months support"],
      },
      {
        name: "Scale",
        price: "$999",
        description: "For product teams shipping enterprise SaaS",
        features: ["Full Figma file", "All 40+ templates", "Dark + light mode", "Unlimited team licenses", "12 months support", "Priority updates", "React component specs"],
        highlighted: true,
      },
    ],
  },
  {
    id: "03",
    slug: "design-system",
    name: "Design System",
    tagline: "Tokens. Components. Patterns. Documentation.",
    category: "System",
    description:
      "A full atomic design system built for cross-functional teams. Token architecture, component governance, contribution guidelines, and Figma + code parity — everything a mature product needs.",
    price: "$699",
    priceNote: "One-time purchase · Lifetime updates",
    accent: "#7B68EE",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1600&h=900&fit=crop&auto=format",
    tags: ["Tokens", "Figma", "Storybook", "Atomic"],
    components: "Full",
    componentLabel: "Atomic DS",
    includes: [
      { label: "Design token architecture", detail: "Primitive, semantic, and component tokens — all three tiers" },
      { label: "500+ component variants", detail: "Atoms, molecules, organisms — every level of the system" },
      { label: "Figma variables system", detail: "Full variable library with mode switching support" },
      { label: "Pattern library", detail: "30+ UI patterns with usage guidelines and do/don't rules" },
      { label: "Icon library", detail: "300+ icons in a consistent, organized Figma library" },
      { label: "Typography scale", detail: "Modular scale, fluid type, responsive sizing system" },
      { label: "Color system documentation", detail: "Semantic color usage, accessible combinations, dark mode strategy" },
      { label: "Contribution guide", detail: "How to add, modify, and deprecate components in your team" },
    ],
    features: [
      "Three-tier token architecture (primitive → semantic → component)",
      "Figma variables with multi-mode support",
      "Brand token override system",
      "Component API documentation per component",
      "Motion and animation tokens",
      "Layout and spacing grid system",
      "Icon grid and naming convention",
      "Design review checklist templates",
    ],
    specs: [
      { label: "Format", value: "Figma (.fig)" },
      { label: "Components", value: "500+ Variants" },
      { label: "Tokens", value: "3-tier architecture" },
      { label: "Icons", value: "300+ icons" },
      { label: "Patterns", value: "30+ UI patterns" },
      { label: "Updates", value: "Lifetime" },
    ],
    pricingTiers: [
      {
        name: "Foundation",
        price: "$699",
        description: "Bootstrap your design system from day one",
        features: ["Full Figma file", "All tokens + components", "Pattern library", "Single license", "6 months support"],
      },
      {
        name: "Enterprise",
        price: "$1,999",
        description: "For large teams scaling a production design system",
        features: ["Full Figma file", "All tokens + components", "Pattern library", "Unlimited licenses", "12 months support", "Custom token workshop", "2 × review sessions"],
        highlighted: true,
      },
    ],
  },
  {
    id: "04",
    slug: "component-library",
    name: "Component Library",
    tagline: "200+ components. A11y baked in. Ship faster.",
    category: "Library",
    description:
      "200+ production-ready UI components with variants, states, and accessibility built in. The plug-and-play library that makes engineering teams fall in love with design files.",
    price: "$249",
    priceNote: "One-time purchase · Lifetime updates",
    accent: "#50C878",
    image:
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1600&h=900&fit=crop&auto=format",
    tags: ["200+ Comps", "A11y", "Figma", "React"],
    components: "200+",
    componentLabel: "Components",
    includes: [
      { label: "200+ UI components", detail: "From atoms (buttons, inputs) to complex organisms (data tables, calendars)" },
      { label: "All interaction states", detail: "Default, hover, focus, active, disabled, error — every state mapped" },
      { label: "Accessibility annotations", detail: "ARIA labels, roles, keyboard navigation documented on every component" },
      { label: "Responsive variants", detail: "Mobile, tablet, and desktop versions of complex components" },
      { label: "Component API specs", detail: "Props, options, and variants mapped to Figma properties" },
      { label: "Copy + paste usage examples", detail: "Ready-to-go component compositions and page patterns" },
      { label: "Dark & light mode", detail: "All components support both modes via Figma variables" },
      { label: "RTL support", detail: "Right-to-left layout support for global product teams" },
    ],
    features: [
      "WCAG 2.1 AA compliant components",
      "Figma properties mapped to code props",
      "Focus ring and keyboard navigation support",
      "Form components with all validation states",
      "Data display components (tables, lists, trees)",
      "Feedback components (alerts, toasts, modals)",
      "Navigation components (tabs, menus, breadcrumbs)",
      "Layout primitives (grid, stack, divider)",
    ],
    specs: [
      { label: "Format", value: "Figma (.fig)" },
      { label: "Components", value: "200+ variants" },
      { label: "States", value: "All interaction states" },
      { label: "A11y", value: "WCAG 2.1 AA" },
      { label: "RTL", value: "Supported" },
      { label: "Updates", value: "Lifetime" },
    ],
    pricingTiers: [
      {
        name: "Solo",
        price: "$249",
        description: "For individual designers and freelancers",
        features: ["Full 200+ component Figma file", "All states + dark/light", "A11y annotations", "Single license", "3 months support"],
      },
      {
        name: "Studio",
        price: "$699",
        description: "For agencies and product teams",
        features: ["Full 200+ component Figma file", "All states + dark/light", "A11y annotations", "Unlimited licenses", "12 months support", "Priority updates", "Code spec references"],
        highlighted: true,
      },
    ],
  },
  {
    id: "05",
    slug: "ui-flows",
    name: "UI Flows",
    tagline: "50+ flows. Every journey mapped. Ready to annotate.",
    category: "Flows",
    description:
      "Complete user journey maps, flow diagrams, and UX blueprints for the most common product journeys. Stop starting from scratch — own the foundation.",
    price: "$199",
    priceNote: "One-time purchase · Lifetime updates",
    accent: "#F5A623",
    image:
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=1600&h=900&fit=crop&auto=format",
    tags: ["Flows", "Wireframes", "UX", "Annotation"],
    components: "50+",
    componentLabel: "User Flows",
    includes: [
      { label: "50+ user flow diagrams", detail: "Onboarding, auth, checkout, settings, account, and more" },
      { label: "Wireframe-level screens", detail: "Low-fidelity wireframes aligned with each flow" },
      { label: "Decision tree templates", detail: "If/else logic maps for complex conditional journeys" },
      { label: "Annotation templates", detail: "Sticky note system, callout styles, and legend components" },
      { label: "Flow connector library", detail: "Arrows, swimlanes, gates, and flow nodes — all in Figma" },
      { label: "Handoff documentation frames", detail: "Ready-to-share frames for stakeholder presentations" },
      { label: "Mobile & web variants", detail: "Same flows mapped for both mobile and web contexts" },
      { label: "Editable FigJam templates", detail: "FigJam-compatible flow starters for collaborative sessions" },
    ],
    features: [
      "50+ pre-mapped product journeys",
      "FigJam + Figma file formats",
      "Decision tree logic diagrams",
      "Swimlane layouts for system diagrams",
      "Screen-linked flow connections",
      "Stakeholder presentation frames",
      "Common error and edge case paths",
      "Annotation and spec layer system",
    ],
    specs: [
      { label: "Format", value: "Figma + FigJam" },
      { label: "Flows", value: "50+ Flows" },
      { label: "Wireframes", value: "Included" },
      { label: "Platforms", value: "Mobile + Web" },
      { label: "FigJam", value: "Templates included" },
      { label: "Updates", value: "Lifetime" },
    ],
    pricingTiers: [
      {
        name: "Standard",
        price: "$199",
        description: "For product designers and UX researchers",
        features: ["All 50+ flows", "Figma + FigJam files", "Mobile + web", "Single license", "3 months support"],
      },
      {
        name: "Agency",
        price: "$499",
        description: "For agencies doing UX work at scale",
        features: ["All 50+ flows", "Figma + FigJam files", "Mobile + web", "Unlimited licenses", "12 months support", "Priority updates", "Client-ready templates"],
        highlighted: true,
      },
    ],
  },
  {
    id: "06",
    slug: "prototype-kit",
    name: "Prototype Kit",
    tagline: "Fully wired. High-fidelity. Demo in minutes.",
    category: "Prototype",
    description:
      "High-fidelity interactive prototypes built for demo, testing, and stakeholder sign-off. Every interaction wired, every transition polished. Present with confidence.",
    price: "$349",
    priceNote: "One-time purchase · Lifetime updates",
    accent: "#FF6B6B",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=1600&h=900&fit=crop&auto=format",
    tags: ["Interactive", "Figma", "Demo-ready", "Testing"],
    components: "Fully",
    componentLabel: "Wired",
    includes: [
      { label: "20+ fully wired prototypes", detail: "Mobile and web prototypes with all interactions connected" },
      { label: "Smart animation presets", detail: "Easing curves, transition durations, scroll behaviors — all tuned" },
      { label: "Overlay & modal prototyping", detail: "Drawers, modals, tooltips, dropdowns — all fully interactive" },
      { label: "Scroll & fixed element demos", detail: "Sticky headers, parallax, infinite scroll simulations" },
      { label: "Form interaction flows", detail: "Multi-step forms with validation states and success paths" },
      { label: "Micro-interaction library", detail: "Button feedback, loading states, progress animations" },
      { label: "Presentation mode templates", detail: "Clean frames for sharing links with stakeholders" },
      { label: "User testing scripts", detail: "Task-based testing prompts matched to each prototype" },
    ],
    features: [
      "Figma Smart Animate used throughout",
      "Mobile and web prototype variants",
      "Gesture interactions (swipe, pinch, tap)",
      "Scroll group and fixed layer prototypes",
      "Multi-step form with validation",
      "Full navigation flow connections",
      "Shareable prototype links ready",
      "Device frame overlays included",
    ],
    specs: [
      { label: "Format", value: "Figma (.fig)" },
      { label: "Prototypes", value: "20+ Wired flows" },
      { label: "Interaction", value: "Smart Animate" },
      { label: "Platforms", value: "Mobile + Web" },
      { label: "Testing", value: "Scripts included" },
      { label: "Updates", value: "Lifetime" },
    ],
    pricingTiers: [
      {
        name: "Pro",
        price: "$349",
        description: "For designers who live in prototype mode",
        features: ["All 20+ prototypes", "Micro-interaction library", "Mobile + web", "Single license", "3 months support"],
      },
      {
        name: "Studio",
        price: "$899",
        description: "For product studios running frequent user tests",
        features: ["All 20+ prototypes", "Micro-interaction library", "Mobile + web", "Unlimited licenses", "12 months support", "Priority updates", "User testing scripts"],
        highlighted: true,
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
