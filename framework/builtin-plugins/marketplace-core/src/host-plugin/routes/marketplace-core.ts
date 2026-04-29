/** marketplace-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const marketplaceCoreRoutes = new Hono();
marketplaceCoreRoutes.use("*", requireAuth);

marketplaceCoreRoutes.get("/", (c) => c.json({
  plugin: "marketplace-core",
  status: "scaffold",
  resources: ["marketplace.sellers","marketplace.seller-stores","marketplace.listings","marketplace.offers","marketplace.order-splits","marketplace.commission-rules","marketplace.settlements","marketplace.disputes","marketplace.sla-scorecards"],
}));
