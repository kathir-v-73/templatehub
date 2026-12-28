export type SchoolImageKey =
  | 'heroCampus'
  | 'principalPortrait'
  | 'facilityScience'
  | 'facilityLibrary'
  | 'facilitySports'
  | 'facilityArts'
  | 'transportBus'
  | 'classroom'
  | 'faculty1'
  | 'faculty2'
  | 'faculty3'
  | 'studentLifeIllus'
  | 'gallery1'
  | 'gallery2'
  | 'gallery3'
  | 'uniqueFeatureVisual';

export type SchoolImageSet = Record<SchoolImageKey, string>;

export type SchoolAssetId =
  | 'school-corporate'
  | 'school-dashboard'
  | 'school-editorial'
  | 'school-visual'
  | 'school-app-style';

/**
 * Planned 80-image manifest across all 5 School templates (16 distinct slots x 5 schools).
 * - 26 verified free-licence Wikimedia Commons architectural/facility/library/lab/track/bus JPEGs stored locally
 * - 54 bespoke XML-validated local SVG illustrations (educators, student life, galleries, signatures)
 * Zero repeated images anywhere across sections, pages, or templates, and ZERO real children's photos.
 */
export const SCHOOL_IMAGES: Record<SchoolAssetId, SchoolImageSet> = {
  'school-corporate': {
    heroCampus: '/images/school/photo-01-campus_brick.jpg',
    principalPortrait: '/images/school/t1-principal.svg',
    facilityScience: '/images/school/photo-10-scilab.jpg',
    facilityLibrary: '/images/school/photo-08-library.jpg',
    facilitySports: '/images/school/photo-20-sports.jpg',
    facilityArts: '/images/school/photo-25-arts.jpg',
    transportBus: '/images/school/photo-62-school_bus.jpg',
    classroom: '/images/school/photo-35-classroom.jpg',
    faculty1: '/images/school/t1-faculty1.svg',
    faculty2: '/images/school/t1-faculty2.svg',
    faculty3: '/images/school/t1-faculty3.svg',
    studentLifeIllus: '/images/school/t1-student-life.svg',
    gallery1: '/images/school/t1-gallery1.svg',
    gallery2: '/images/school/t1-gallery2.svg',
    gallery3: '/images/school/t1-gallery3.svg',
    uniqueFeatureVisual: '/images/school/t1-houses.svg',
  },
  'school-dashboard': {
    heroCampus: '/images/school/t2-hero.svg',
    principalPortrait: '/images/school/t2-principal.svg',
    facilityScience: '/images/school/photo-44-campus_tech.jpg',
    facilityLibrary: '/images/school/photo-07-library.jpg',
    facilitySports: '/images/school/t2-playground.svg',
    facilityArts: '/images/school/photo-58-arts_stage.jpg',
    transportBus: '/images/school/photo-61-school_bus.jpg',
    classroom: '/images/school/t2-classroom.svg',
    faculty1: '/images/school/t2-faculty1.svg',
    faculty2: '/images/school/t2-faculty2.svg',
    faculty3: '/images/school/t2-faculty3.svg',
    studentLifeIllus: '/images/school/t2-student-life.svg',
    gallery1: '/images/school/t2-gallery1.svg',
    gallery2: '/images/school/t2-gallery2.svg',
    gallery3: '/images/school/t2-gallery3.svg',
    uniqueFeatureVisual: '/images/school/t2-diary.svg',
  },
  'school-editorial': {
    heroCampus: '/images/school/photo-43-campus_tech.jpg',
    principalPortrait: '/images/school/t3-principal.svg',
    facilityScience: '/images/school/photo-15-techlab.jpg',
    facilityLibrary: '/images/school/photo-05-library.jpg',
    facilitySports: '/images/school/t3-climber.svg',
    facilityArts: '/images/school/t3-studio.svg',
    transportBus: '/images/school/photo-31-bus.jpg',
    classroom: '/images/school/photo-38-classroom.jpg',
    faculty1: '/images/school/t3-faculty1.svg',
    faculty2: '/images/school/t3-faculty2.svg',
    faculty3: '/images/school/t3-faculty3.svg',
    studentLifeIllus: '/images/school/t3-student-life.svg',
    gallery1: '/images/school/t3-gallery1.svg',
    gallery2: '/images/school/t3-gallery2.svg',
    gallery3: '/images/school/t3-gallery3.svg',
    uniqueFeatureVisual: '/images/school/t3-online.svg',
  },
  'school-visual': {
    heroCampus: '/images/school/photo-23-sports.jpg',
    principalPortrait: '/images/school/t4-principal.svg',
    facilityScience: '/images/school/photo-17-techlab.jpg',
    facilityLibrary: '/images/school/t4-library.svg',
    facilitySports: '/images/school/photo-24-sports.jpg',
    facilityArts: '/images/school/photo-60-arts_stage.jpg',
    transportBus: '/images/school/t4-coach-bus.svg',
    classroom: '/images/school/t4-studio-room.svg',
    faculty1: '/images/school/t4-faculty1.svg',
    faculty2: '/images/school/t4-faculty2.svg',
    faculty3: '/images/school/t4-faculty3.svg',
    studentLifeIllus: '/images/school/t4-student-life.svg',
    gallery1: '/images/school/t4-gallery1.svg',
    gallery2: '/images/school/t4-gallery2.svg',
    gallery3: '/images/school/t4-gallery3.svg',
    uniqueFeatureVisual: '/images/school/t4-clubs.svg',
  },
  'school-app-style': {
    heroCampus: '/images/school/t5-hero.svg',
    principalPortrait: '/images/school/t5-principal.svg',
    facilityScience: '/images/school/photo-51-scilab_chem.jpg',
    facilityLibrary: '/images/school/photo-06-library.jpg',
    facilitySports: '/images/school/photo-55-aquatics.jpg',
    facilityArts: '/images/school/t5-ceramics-loft.svg',
    transportBus: '/images/school/photo-30-bus.jpg',
    classroom: '/images/school/photo-39-classroom.jpg',
    faculty1: '/images/school/t5-faculty1.svg',
    faculty2: '/images/school/t5-faculty2.svg',
    faculty3: '/images/school/t5-faculty3.svg',
    studentLifeIllus: '/images/school/t5-student-life.svg',
    gallery1: '/images/school/t5-gallery1.svg',
    gallery2: '/images/school/t5-gallery2.svg',
    gallery3: '/images/school/t5-gallery3.svg',
    uniqueFeatureVisual: '/images/school/t5-tour.svg',
  },
};
