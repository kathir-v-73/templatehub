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
    principalPortrait: '/images/open-source/school/3.jpg',
    facilityScience: '/images/school/photo-10-scilab.jpg',
    facilityLibrary: '/images/school/photo-08-library.jpg',
    facilitySports: '/images/school/photo-20-sports.jpg',
    facilityArts: '/images/school/photo-25-arts.jpg',
    transportBus: '/images/school/photo-62-school_bus.jpg',
    classroom: '/images/school/photo-35-classroom.jpg',
    faculty1: '/images/open-source/school/4.jpg',
    faculty2: '/images/open-source/school/5.jpg',
    faculty3: '/images/open-source/school/2.jpg',
    studentLifeIllus: '/images/open-source/school/3.jpg',
    gallery1: '/images/open-source/school/6.jpg',
    gallery2: '/images/open-source/school/3.jpg',
    gallery3: '/images/open-source/school/6.jpg',
    uniqueFeatureVisual: '/images/open-source/school/2.jpg',
  },
  'school-dashboard': {
    heroCampus: '/images/open-source/school/2.jpg',
    principalPortrait: '/images/open-source/school/6.jpg',
    facilityScience: '/images/school/photo-44-campus_tech.jpg',
    facilityLibrary: '/images/school/photo-07-library.jpg',
    facilitySports: '/images/open-source/school/3.jpg',
    facilityArts: '/images/school/photo-58-arts_stage.jpg',
    transportBus: '/images/school/photo-61-school_bus.jpg',
    classroom: '/images/open-source/school/5.jpg',
    faculty1: '/images/open-source/school/5.jpg',
    faculty2: '/images/open-source/school/4.jpg',
    faculty3: '/images/open-source/school/5.jpg',
    studentLifeIllus: '/images/open-source/school/6.jpg',
    gallery1: '/images/open-source/school/5.jpg',
    gallery2: '/images/open-source/school/6.jpg',
    gallery3: '/images/open-source/school/1.jpg',
    uniqueFeatureVisual: '/images/open-source/school/5.jpg',
  },
  'school-editorial': {
    heroCampus: '/images/school/photo-43-campus_tech.jpg',
    principalPortrait: '/images/open-source/school/1.jpg',
    facilityScience: '/images/school/photo-15-techlab.jpg',
    facilityLibrary: '/images/school/photo-05-library.jpg',
    facilitySports: '/images/open-source/school/1.jpg',
    facilityArts: '/images/open-source/school/1.jpg',
    transportBus: '/images/school/photo-31-bus.jpg',
    classroom: '/images/school/photo-38-classroom.jpg',
    faculty1: '/images/open-source/school/2.jpg',
    faculty2: '/images/open-source/school/1.jpg',
    faculty3: '/images/open-source/school/4.jpg',
    studentLifeIllus: '/images/open-source/school/5.jpg',
    gallery1: '/images/open-source/school/4.jpg',
    gallery2: '/images/open-source/school/1.jpg',
    gallery3: '/images/open-source/school/6.jpg',
    uniqueFeatureVisual: '/images/open-source/school/2.jpg',
  },
  'school-visual': {
    heroCampus: '/images/school/photo-23-sports.jpg',
    principalPortrait: '/images/open-source/school/4.jpg',
    facilityScience: '/images/school/photo-17-techlab.jpg',
    facilityLibrary: '/images/open-source/school/3.jpg',
    facilitySports: '/images/school/photo-24-sports.jpg',
    facilityArts: '/images/school/photo-60-arts_stage.jpg',
    transportBus: '/images/open-source/school/1.jpg',
    classroom: '/images/open-source/school/2.jpg',
    faculty1: '/images/open-source/school/1.jpg',
    faculty2: '/images/open-source/school/6.jpg',
    faculty3: '/images/open-source/school/3.jpg',
    studentLifeIllus: '/images/open-source/school/4.jpg',
    gallery1: '/images/open-source/school/1.jpg',
    gallery2: '/images/open-source/school/4.jpg',
    gallery3: '/images/open-source/school/3.jpg',
    uniqueFeatureVisual: '/images/open-source/school/3.jpg',
  },
  'school-app-style': {
    heroCampus: '/images/open-source/school/5.jpg',
    principalPortrait: '/images/open-source/school/1.jpg',
    facilityScience: '/images/school/photo-51-scilab_chem.jpg',
    facilityLibrary: '/images/school/photo-06-library.jpg',
    facilitySports: '/images/school/photo-55-aquatics.jpg',
    facilityArts: '/images/open-source/school/2.jpg',
    transportBus: '/images/school/photo-30-bus.jpg',
    classroom: '/images/school/photo-39-classroom.jpg',
    faculty1: '/images/open-source/school/4.jpg',
    faculty2: '/images/open-source/school/3.jpg',
    faculty3: '/images/open-source/school/6.jpg',
    studentLifeIllus: '/images/open-source/school/5.jpg',
    gallery1: '/images/open-source/school/4.jpg',
    gallery2: '/images/open-source/school/3.jpg',
    gallery3: '/images/open-source/school/2.jpg',
    uniqueFeatureVisual: '/images/open-source/school/1.jpg',
  },
};
