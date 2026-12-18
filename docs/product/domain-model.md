# Domain Model Glossary

Short definitions for PropertyOps concepts. Detailed models live under [architecture/domain-models](architecture/domain-models/README.md).

| Concept | Owning context | Definition |
|---------|----------------|------------|
| Property | Property | A managed real-estate site |
| Area | Property | Named subdivision of a property |
| Zone | Property | Irrigation controller channel / coverage |
| Plant | Property | Managed landscape plant or bed planting |
| Tree | Property | Managed tree instance |
| Lawn | Property | Turf managed as a living system |
| Recipe | Maintenance (procedure ref) | Mix or procedure used when executing work |
| Ingredient | Products / Recipes | Component of a recipe or product formulation |
| Product | Products | Catalog good that can be purchased and used |
| Task | Maintenance | Unit of work that can be planned or executed |
| Schedule | Scheduling | Rules that produce planned occurrence times |
| Application | Maintenance | Product application occurrence |
| Observation | Property | Dated note or measurement about a place |
| Photo | Documents / Property | Visual evidence linked to an entity |
| Journal | Maintenance / Property | Chronological log of what happened |
| Project | Maintenance | Larger body of work with backlog status |
| Vendor | Shared / Vendors | Supplier or service provider |
| Equipment | Equipment | Tool or device used to maintain the property |
| Reminder | Scheduling / Notifications | User-facing prompt derived from policy + occurrence |

Binder seed data for many of these concepts already exists under `docs/binder/` and `docs/projects/`.
