/**
 * BusinessConfigContext
 * ─────────────────────
 * Derives the active business type config from the current business membership.
 * Provides feature flags and terminology to any component that needs them.
 *
 * Usage:
 *   const { features, terminology, businessType } = useBusinessConfig();
 */
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useBusiness } from "./AuthContext";
import {
  getBusinessConfig,
  type BusinessFeatures,
  type BusinessTerminology,
  type BusinessTypeKey,
  type BusinessTypeConfig,
} from "../lib/businessConfig";

type BusinessConfigContextValue = {
  businessType: BusinessTypeKey;
  config: BusinessTypeConfig;
  features: BusinessFeatures;
  terminology: BusinessTerminology;
};

const BusinessConfigContext = createContext<BusinessConfigContextValue | undefined>(undefined);

export function BusinessConfigProvider({ children }: { children: ReactNode }) {
  const { business } = useBusiness();

  const value = useMemo<BusinessConfigContextValue>(() => {
    // business_type comes from the DB; cast through unknown since the type
    // in AuthContext is a plain Business object without this new column yet —
    // we access it safely at runtime.
    const rawType = (business as any)?.business_type as string | null | undefined;
    const config = getBusinessConfig(rawType);
    return {
      businessType: config.key,
      config,
      features: config.features,
      terminology: config.terminology,
    };
  }, [business]);

  return (
    <BusinessConfigContext.Provider value={value}>
      {children}
    </BusinessConfigContext.Provider>
  );
}

export function useBusinessConfig(): BusinessConfigContextValue {
  const ctx = useContext(BusinessConfigContext);
  if (!ctx) throw new Error("useBusinessConfig must be used inside BusinessConfigProvider");
  return ctx;
}
