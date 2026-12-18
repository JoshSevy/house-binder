# Vendors (Shared)

## Purpose

Vendors are organizations or people from whom products, materials, or services are obtained. Shared so Products, Purchasing, Equipment, and Projects use one vendor identity.

Binder seed: [Vendors](../../../../binder/house/vendors.md).

## Ubiquitous Language

| Term | Definition |
|------|------------|
| Vendor | A supplier or service provider |
| VendorType | Garden center, irrigation supply, nursery, contractor, online retailer |
| Purchase Channel | In-store, online, service call |
| VendorStatus | Active, Needed (identified but not selected), Inactive |

## Business Rules

- A purchase references at most one primary vendor.
- Retailer SKUs are scoped to a vendor/retailer ([Product Catalog](../products/product-catalog.md)).
- “Needed” vendors are first-class so projects can proceed without inventing a store.
- Affiliate/commerce offers must not redefine vendor identity ([Commerce](../products/commerce.md)).

## Conceptual Model

```mermaid
classDiagram
    class Vendor {
        +VendorId id
        +string name
        +VendorType type
        +VendorStatus status
        +string location
        +string contact
    }
    class PurchaseRef {
        +PurchaseId id
        +VendorId vendorId
    }

    Vendor "1" --> "*" PurchaseRef
```

## Domain Events

- `VendorRecorded`
- `VendorStatusChanged`

## Open Questions

- Contractor vs materials supplier as separate subtypes
- Multi-location chains as one vendor vs many
- Linking online order IDs to vendor records

## Related Binder

- [Vendors](../../../../binder/house/vendors.md)
- [Product Log](../../../../binder/house/product-log.md)
- [Project Backlog](../../../../projects/backlog.md)
