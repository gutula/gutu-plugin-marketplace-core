/** Host-plugin contribution for marketplace-core.
 *
 *  Multi-seller marketplace: onboarding, listings, commission, settlement, dispute.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { marketplaceCoreRoutes } from "./routes/marketplace-core";

export const hostPlugin: HostPlugin = {
  id: "marketplace-core",
  version: "1.0.0",
  manifest: {
    label: "Marketplace",
    description: "Multi-seller marketplace: onboarding, listings, commission, settlement, dispute.",
    icon: "Store",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core","workflow-core"],
  resources: [
      "marketplace.sellers",
      "marketplace.seller-stores",
      "marketplace.listings",
      "marketplace.offers",
      "marketplace.order-splits",
      "marketplace.commission-rules",
      "marketplace.settlements",
      "marketplace.disputes",
      "marketplace.sla-scorecards"
  ],
  migrate,
  routes: [
    { mountPath: "/marketplace", router: marketplaceCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";
