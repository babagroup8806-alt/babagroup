/* ------------------------------------------------------------------
   Services offered by Baba Constructions and Developers.
   Each service has a scope and a typical process used on the
   Services page and the per-service detail pages.
------------------------------------------------------------------ */

import constructionStage from '../assets/portfolio/house-construction-stage.jpeg'
import homeDesignPresentation from '../assets/portfolio/home-design-presentation.jpeg'
import familyHandover from '../assets/portfolio/family-home-handover.jpeg'

export const services = [
  {
    id: "new-construction",
    name: "New Construction",
    summary:
      "Ground-up residential and commercial buildings, from foundation to handover.",
    image: constructionStage,
    imageAlt: 'Residential home under construction with scaffolding',
    scope: [
      "Site evaluation and soil testing",
      "Plan approval and permitting support",
      "Foundation, structure and masonry",
      "Roofing, plastering and flooring",
      "Electrical, plumbing and sanitation",
      "Final finishing and handover",
    ],
    typicalProcess: [
      "Consultation and site visit",
      "Design and estimate",
      "Approval and agreement",
      "Construction execution",
      "Quality checks at each stage",
      "Handover",
    ],
    bestFor:
      "Homeowners and developers planning a new house, villa, or commercial building.",
  },
  {
    id: "renovation",
    name: "Renovation",
    summary:
      "Remodelling, repairs and upgrades for existing homes and commercial spaces.",
    scope: [
      "Room remodelling (kitchen, bathroom, bedroom)",
      "Repair of cracks, seepage and structural damage",
      "Repainting and re-plastering",
      "Flooring replacement and upgrades",
      "Electrical and plumbing retrofits",
      "Facade and exterior upgrades",
    ],
    typicalProcess: [
      "Condition survey of existing space",
      "Scope and budget discussion",
      "Design proposals",
      "Execution with minimal disruption",
      "Finishing and handover",
    ],
    bestFor:
      "Property owners refreshing or repairing an existing building.",
  },
  {
    id: "interiors",
    name: "Interiors",
    summary:
      "Interior design and execution for homes, offices and commercial interiors.",
    image: homeDesignPresentation,
    imageAlt: 'Baba Group team presenting a home design to a client',
    scope: [
      "Space planning and layout",
      "Modular kitchens and wardrobes",
      "False ceilings and lighting design",
      "Furniture and joinery",
      "Flooring and wall finishes",
      "Décor and styling",
    ],
    typicalProcess: [
      "Requirement and style discussion",
      "Concept design and 3D layout",
      "Material selection",
      "Fabrication and installation",
      "Final styling and handover",
    ],
    bestFor:
      "Homeowners and businesses wanting designed, functional interiors.",
  },
  {
    id: "turnkey",
    name: "Turnkey Projects",
    summary:
      "End-to-end project delivery — design, approvals, construction and handover, ready to occupy.",
    image: familyHandover,
    imageAlt: 'Family at the entrance of a completed home',
    scope: [
      "Architectural design and drawings",
      "Statutory approvals and NOCs",
      "Complete construction",
      "Interiors and finishes",
      "Electrical, plumbing and HVAC",
      "Final handover with documentation",
    ],
    typicalProcess: [
      "Brief and budget formulation",
      "Design and approvals",
      "Construction and interiors",
      "Utilities and connections",
      "Snagging and defect fixes",
      "Turnkey handover",
    ],
    bestFor:
      "Clients who want a single point of responsibility for the whole project.",
  },
]

export function findService(id) {
  return services.find((s) => s.id === id)
}
