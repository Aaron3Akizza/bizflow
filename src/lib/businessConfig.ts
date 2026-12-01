/**
 * BizRise Business Type Configuration
 * ─────────────────────────────────────
 * Defines every supported business type, its feature flags,
 * and the terminology overrides used throughout the UI.
 *
 * Adding a new business type: add one entry to BUSINESS_TYPES.
 * The rest of the system reads from here — nothing else needs to change.
 */

// ─── Feature flags ────────────────────────────────────────────────────────────

export type BusinessFeatures = {
  /** Has physical products with stock quantities */
  hasInventory: boolean;
  /** Tracks IMEI / serial numbers per device */
  hasIMEI: boolean;
  /** Sells services (appointments, labour, treatments) */
  hasServices: boolean;
  /** Has a supplier / restocking workflow */
  hasSuppliers: boolean;
  /** Shows the Customers module */
  hasCustomers: boolean;
  /** Shows the Expenses module */
  hasExpenses: boolean;
  /** Shows the Staff module */
  hasStaff: boolean;
  /** Shows the Reports module */
  hasReports: boolean;
};

// ─── Terminology overrides ────────────────────────────────────────────────────

export type BusinessTerminology = {
  /** Sidebar label for the Products module */
  productsLabel: string;
  /** Singular noun for a product/item/service */
  productSingular: string;
  /** Plural noun for products/items/services */
  productPlural: string;
  /** What a "sale" is called in this business */
  saleLabel: string;
  /** Sidebar label for the Sales module */
  salesLabel: string;
  /** Label for inventory/stock */
  stockLabel: string;
  /** Label used for "supplier" */
  supplierLabel: string;
  /** Short descriptor shown under the business type badge */
  businessDescription: string;
};

// ─── Business type definition ─────────────────────────────────────────────────

export type BusinessTypeKey =
  | "phone_shop"
  | "boutique"
  | "salon"
  | "hardware"
  | "restaurant"
  | "pharmacy"
  | "retail"
  | "wholesale"
  | "service"
  | "other";

export type BusinessTypeConfig = {
  key: BusinessTypeKey;
  label: string;
  emoji: string;
  features: BusinessFeatures;
  terminology: BusinessTerminology;
};

// ─── Default features (all ON) ────────────────────────────────────────────────

const DEFAULT_FEATURES: BusinessFeatures = {
  hasInventory: true,
  hasIMEI: false,
  hasServices: false,
  hasSuppliers: true,
  hasCustomers: true,
  hasExpenses: true,
  hasStaff: true,
  hasReports: true,
};

const DEFAULT_TERMINOLOGY: BusinessTerminology = {
  productsLabel: "Products",
  productSingular: "product",
  productPlural: "products",
  saleLabel: "Sale",
  salesLabel: "Sales",
  stockLabel: "Stock",
  supplierLabel: "Supplier",
  businessDescription: "General retail business",
};

// ─── Registry ─────────────────────────────────────────────────────────────────

export const BUSINESS_TYPES: Record<BusinessTypeKey, BusinessTypeConfig> = {

  phone_shop: {
    key: "phone_shop",
    label: "Phone & Electronics Shop",
    emoji: "📱",
    features: { ...DEFAULT_FEATURES, hasIMEI: true, hasServices: false },
    terminology: {
      ...DEFAULT_TERMINOLOGY,
      productsLabel: "Products",
      productSingular: "device",
      productPlural: "devices",
      businessDescription: "Phone & electronics retail",
    },
  },

  boutique: {
    key: "boutique",
    label: "Boutique / Clothing Shop",
    emoji: "👗",
    features: { ...DEFAULT_FEATURES, hasIMEI: false },
    terminology: {
      ...DEFAULT_TERMINOLOGY,
      productsLabel: "Items",
      productSingular: "item",
      productPlural: "items",
      businessDescription: "Clothing & fashion retail",
    },
  },

  salon: {
    key: "salon",
    label: "Salon / Barbershop",
    emoji: "✂️",
    features: {
      ...DEFAULT_FEATURES,
      hasInventory: true,   // they do stock products (shampoos, etc)
      hasIMEI: false,
      hasServices: true,
    },
    terminology: {
      ...DEFAULT_TERMINOLOGY,
      productsLabel: "Services & Products",
      productSingular: "service",
      productPlural: "services",
      saleLabel: "Appointment",
      salesLabel: "Appointments",
      stockLabel: "Supplies",
      supplierLabel: "Supplier",
      businessDescription: "Salon & beauty services",
    },
  },

  hardware: {
    key: "hardware",
    label: "Hardware Shop",
    emoji: "🔧",
    features: { ...DEFAULT_FEATURES, hasIMEI: false },
    terminology: {
      ...DEFAULT_TERMINOLOGY,
      productsLabel: "Items",
      productSingular: "item",
      productPlural: "items",
      businessDescription: "Hardware & construction materials",
    },
  },

  restaurant: {
    key: "restaurant",
    label: "Restaurant / Food Business",
    emoji: "🍽️",
    features: {
      ...DEFAULT_FEATURES,
      hasIMEI: false,
      hasServices: true,
      hasSuppliers: true,
    },
    terminology: {
      ...DEFAULT_TERMINOLOGY,
      productsLabel: "Menu",
      productSingular: "menu item",
      productPlural: "menu items",
      saleLabel: "Order",
      salesLabel: "Orders",
      stockLabel: "Ingredients",
      supplierLabel: "Vendor",
      businessDescription: "Restaurant & food service",
    },
  },

  pharmacy: {
    key: "pharmacy",
    label: "Pharmacy / Chemist",
    emoji: "💊",
    features: { ...DEFAULT_FEATURES, hasIMEI: false },
    terminology: {
      ...DEFAULT_TERMINOLOGY,
      productsLabel: "Medications",
      productSingular: "medication",
      productPlural: "medications",
      stockLabel: "Stock",
      supplierLabel: "Distributor",
      businessDescription: "Pharmacy & healthcare products",
    },
  },

  retail: {
    key: "retail",
    label: "General Retail Shop",
    emoji: "🛍️",
    features: { ...DEFAULT_FEATURES, hasIMEI: false },
    terminology: { ...DEFAULT_TERMINOLOGY, businessDescription: "General retail shop" },
  },

  wholesale: {
    key: "wholesale",
    label: "Wholesale / Distributor",
    emoji: "📦",
    features: { ...DEFAULT_FEATURES, hasIMEI: false },
    terminology: {
      ...DEFAULT_TERMINOLOGY,
      productsLabel: "Products",
      productSingular: "product",
      productPlural: "products",
      saleLabel: "Order",
      salesLabel: "Orders",
      supplierLabel: "Manufacturer",
      businessDescription: "Wholesale & distribution",
    },
  },

  service: {
    key: "service",
    label: "Service Business",
    emoji: "🛠️",
    features: {
      ...DEFAULT_FEATURES,
      hasInventory: false,   // pure service — no physical stock
      hasIMEI: false,
      hasServices: true,
      hasSuppliers: false,
    },
    terminology: {
      ...DEFAULT_TERMINOLOGY,
      productsLabel: "Services",
      productSingular: "service",
      productPlural: "services",
      saleLabel: "Job",
      salesLabel: "Jobs",
      stockLabel: "N/A",
      supplierLabel: "Contractor",
      businessDescription: "Service-based business",
    },
  },

  other: {
    key: "other",
    label: "Other Business",
    emoji: "🏪",
    features: { ...DEFAULT_FEATURES, hasIMEI: false },
    terminology: { ...DEFAULT_TERMINOLOGY, businessDescription: "Small business" },
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns the config for a given key, falling back to 'retail' for unknown values. */
export function getBusinessConfig(key: string | null | undefined): BusinessTypeConfig {
  if (key && key in BUSINESS_TYPES) {
    return BUSINESS_TYPES[key as BusinessTypeKey];
  }
  return BUSINESS_TYPES.retail;
}

/** Flat list for selects / dropdowns */
export const BUSINESS_TYPE_OPTIONS = Object.values(BUSINESS_TYPES).map(({ key, label, emoji }) => ({
  value: key,
  label: `${emoji}  ${label}`,
}));
