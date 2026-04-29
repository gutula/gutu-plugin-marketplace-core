# Marketplace

Multi-seller marketplace: onboarding, listings, commission, settlement, dispute.

**Status**: scaffold-only. Resources are declared and the plugin loads
into HOST_PLUGINS, but actions/events/jobs/workflows are TODOs. See
[docs/internet-products/01-todo.md](../../docs/internet-products/01-todo.md)
for per-plugin acceptance criteria.

## Resources

- `marketplace.sellers`
- `marketplace.seller-stores`
- `marketplace.listings`
- `marketplace.offers`
- `marketplace.order-splits`
- `marketplace.commission-rules`
- `marketplace.settlements`
- `marketplace.disputes`
- `marketplace.sla-scorecards`

## Hard dependencies

- `auth-core`
- `workflow-core`

## Author guide

Use `gutu-plugin-entitlements-core` as the canonical reference. Mirror
its structure: actions/, events/, jobs/, services/, tests/. Every action
returns `CommandResult<T>`; every state change emits a domain event via
`recordAudit`.
