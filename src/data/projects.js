import babaHolding from '../assets/brand/baba-holding.jpeg'
import { completedProjectPhotos, portfolioPhotos } from './portfolioPhotos'

export const projects = [
  {
    id: 'baba-group-premium-row-houses',
    name: 'Baba Group Premium Row Houses',
    type: 'Residential',
    status: 'New Launch',
    location: "Behind St. Paul's School, Nisarg Colony, Mudhalwadi, Paithan MIDC",
    area: 'Premium row houses',
    duration: 'Launch project',
    description:
      'A premium row-house development featuring modern elevation, practical layouts, parking, drainage, street lighting and landscaped surroundings.',
    images: [{
      src: babaHolding,
      alt: 'Baba Group Premium Row Houses launch banner',
      caption: 'Premium row-house development launch',
      fit: 'contain',
    }],
    beforeAfter: null,
  },
  {
    id: 'completed-residential-homes',
    name: 'Completed Homes & Client Handovers',
    type: 'Residential',
    status: 'Completed',
    location: 'Selected Baba Group work',
    area: 'Residential homes',
    duration: 'Completed projects',
    description:
      'Photos of completed residential homes and client handovers shared by Baba Group.',
    images: completedProjectPhotos,
    beforeAfter: null,
  },
  {
    id: 'residential-construction-and-handover',
    name: 'Residential Construction & Handover',
    type: 'Residential',
    status: 'Portfolio',
    location: 'Selected Baba Group work',
    area: 'Homes at different stages',
    duration: 'Construction through handover',
    description:
      'A photo collection of residential construction progress, completed homes, design discussions and client handovers shared by Baba Group.',
    images: portfolioPhotos,
    beforeAfter: null,
  },
]

export function findProject(id) {
  return projects.find((p) => p.id === id)
}

export const projectTypes = [
  'All',
  'Residential',
  'Commercial',
  'Interiors',
  'Renovation',
]

export const projectStatuses = ['All', 'Ongoing', 'Completed', 'New Launch', 'Portfolio']
