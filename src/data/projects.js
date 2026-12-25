/* ------------------------------------------------------------------
   Project gallery content.
------------------------------------------------------------------ */

import babaHolding from '../assets/brand/baba-holding.jpeg'

export const projects = [
  {
    id: "baba-group-premium-row-houses",
    name: "Baba Group Premium Row Houses",
    type: "Residential",
    status: "New Launch",
    location: "Behind St. Paul's School, Nisarg Colony, Mudhalwadi, Paithan MIDC",
    area: "Premium row houses",
    duration: "Launch project",
    description:
      "A premium row-house development featuring modern elevation, practical layouts, parking, drainage, street lighting and landscaped surroundings.",
    images: [babaHolding],
    beforeAfter: null,
  },
]

export function findProject(id) {
  return projects.find((p) => p.id === id)
}

export const projectTypes = [
  "All",
  "Residential",
  "Commercial",
  "Interiors",
  "Renovation",
]

export const projectStatuses = ["All", "Ongoing", "Completed", "New Launch"]
