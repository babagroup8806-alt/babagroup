import constructionStage from '../assets/portfolio/house-construction-stage.jpeg'
import residentialBuildStage from '../assets/portfolio/residential-build-stage.jpeg'
import orangeHomeHandover from '../assets/portfolio/orange-home-key-handover.jpeg'
import masonryConstruction from '../assets/portfolio/masonry-construction.jpeg'
import homeTeamVisit from '../assets/portfolio/home-team-visit.jpeg'
import familyHandover from '../assets/portfolio/family-home-handover.jpeg'
import siteGroundbreaking from '../assets/portfolio/site-groundbreaking.jpeg'
import homeDesignPresentation from '../assets/portfolio/home-design-presentation.jpeg'
import clientKeyPresentation from '../assets/portfolio/client-key-presentation.jpeg'
import finishedHomeHandover from '../assets/portfolio/finished-home-handover.jpeg'
import modernHomeHandover from '../assets/portfolio/modern-home-key-handover.jpeg'
import modernHomeFamily from '../assets/portfolio/modern-home-family.jpeg'

export const portfolioPhotos = [
  { src: constructionStage, alt: 'Residential home under construction with scaffolding', caption: 'Construction in progress' },
  { src: residentialBuildStage, alt: 'Masonry and structural work on a residential building', caption: 'Structural and masonry work' },
  { src: orangeHomeHandover, alt: 'Completed orange-accented home at handover', caption: 'Completed home', projectStatus: 'Completed' },
  { src: masonryConstruction, alt: 'Multi-storey building during masonry construction', caption: 'Building work in progress' },
  { src: homeTeamVisit, alt: 'Baba Group team at a completed home', caption: 'At the home site' },
  { src: familyHandover, alt: 'Family at the entrance of a completed home', caption: 'Home handover', projectStatus: 'Completed' },
  { src: siteGroundbreaking, alt: 'Baba Group team and residents at a site ceremony', caption: 'Site ceremony' },
  { src: homeDesignPresentation, alt: 'Home design presentation with a client', caption: 'Design discussion' },
  { src: clientKeyPresentation, alt: 'Baba Group team presenting a house key to a client', caption: 'Client handover', projectStatus: 'Completed' },
  { src: finishedHomeHandover, alt: 'Finished residential home with its new owners', caption: 'Residential project', projectStatus: 'Completed' },
  { src: modernHomeHandover, alt: 'Baba Group team presenting a home key', caption: 'Key presentation', projectStatus: 'Completed' },
  { src: modernHomeFamily, alt: 'Completed modern home with family and Baba Group team', caption: 'Completed home', projectStatus: 'Completed' },
]

export const completedProjectPhotos = portfolioPhotos.filter(
  (photo) => photo.projectStatus === 'Completed',
)
