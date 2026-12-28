import { TelemedImageSlots, TelemedTemplateId } from './telemedData';

/**
 * Unique verified HTTP-200 free-licence Wikimedia Commons image registry across the 5 Telemedicine templates.
 * Zero URLs are repeated across templates, sections, or pages, and zero lesion close-ups or 19th-century photos are included.
 * Slots lacking a dedicated unique free-licence photo stay `null` and are listed transparently in the missing-images report.
 */
export const TELEMED_IMAGES: Record<TelemedTemplateId, TelemedImageSlots> = {
  'telemedicine-corporate': {
    heroVideoCall: null,
    clinic:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Akron_Childrens_main_campus_TJS0817.jpg/960px-Akron_Childrens_main_campus_TJS0817.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    villageHealth: null,
    device:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Apple_for_Health_-_Apple_with_Stethoscope_%2816348686815%29.jpg/960px-Apple_for_Health_-_Apple_with_Stethoscope_%2816348686815%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    doc1: null,
    doc2: null,
    doc3: null,
    patientYoung: null,
    patientSenior: null,
    specGeneral:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/2023_Stetoskop.jpg/960px-2023_Stetoskop.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    specDerm: null,
    specPediatrics:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/13_Pediatric_Unit.jpg/960px-13_Pediatric_Unit.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  },

  'telemedicine-dashboard': {
    heroVideoCall: null,
    clinic:
      'https://upload.wikimedia.org/wikipedia/commons/5/50/AEP_Congreso_2014_Madrid.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
    villageHealth: null,
    device:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/3M_Littmann_stetoskop.jpg/960px-3M_Littmann_stetoskop.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    doc1: null,
    doc2: null,
    doc3: null,
    patientYoung: null,
    patientSenior: null,
    specGeneral:
      'https://upload.wikimedia.org/wikipedia/commons/d/dd/A_Sounds_Measure.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
    specDerm: null,
    specPediatrics: null,
  },

  'telemedicine-editorial': {
    heroVideoCall: null,
    clinic: null,
    villageHealth: null,
    device: null,
    doc1: null,
    doc2: null,
    doc3: null,
    patientYoung: null,
    patientSenior: null,
    specGeneral: null,
    specDerm: null,
    specPediatrics: null,
  },

  'telemedicine-visual': {
    heroVideoCall: null,
    clinic: null,
    villageHealth: null,
    device: null,
    doc1: null,
    doc2: null,
    doc3: null,
    patientYoung: null,
    patientSenior: null,
    specGeneral: null,
    specDerm: null,
    specPediatrics: null,
  },

  'telemedicine-app-style': {
    heroVideoCall: null,
    clinic: null,
    villageHealth:
      'https://upload.wikimedia.org/wikipedia/commons/1/10/1_ladakh_2004.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
    device: null,
    doc1: null,
    doc2: null,
    doc3: null,
    patientYoung: null,
    patientSenior: null,
    specGeneral: null,
    specDerm: null,
    specPediatrics: null,
  },
};
