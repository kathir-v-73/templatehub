/**
 * 105 completely unique images across the 5 Dental Clinic templates (21 distinct slots × 5 templates).
 * Combines 45 HTTP-200 verified free-licence photographs (Wikimedia Commons / Openverse Flickr)
 * and 60 bespoke generated local SVG clinical/architectural illustrations in /public/images/dental/.
 * Zero image URL is repeated across sections, pages, or templates.
 */

export type DentalTemplateId =
  | 'dental-clinic-corporate'
  | 'dental-clinic-dashboard'
  | 'dental-clinic-editorial'
  | 'dental-clinic-visual'
  | 'dental-clinic-app-style';

export interface DentalImageSet {
  building: string;
  reception: string;
  waitingArea: string;
  dentalChair: string;
  equipment: string;
  sterilisation: string;
  xray: string;
  trtRootCanal: string;
  trtImplants: string;
  trtAligners: string;
  trtWhitening: string;
  doc1: string;
  doc2: string;
  doc3: string;
  doc4: string;
  patChild: string;
  patAdult: string;
  patSenior: string;
  smileBefore: string;
  smileAfter: string;
  international: string;
}

export const DENTAL_IMAGES: Record<DentalTemplateId, DentalImageSet> = {
  'dental-clinic-corporate': {
    building: '/images/dental/t1-building.svg',
    reception: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Dentistry_Clinics_Reception.jpg',
    waitingArea: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvbG9jMjAxNzgxNzUyMy1pbWFnZS5qcGc.jpg',
    dentalChair: 'https://live.staticflickr.com/4363/35928848223_9a6520b865_b.jpg',
    equipment: '/images/dental/t1-equipment.svg',
    sterilisation: '/images/dental/t1-sterilisation.svg',
    xray: 'https://live.staticflickr.com/4047/4270821583_83ee8ff0b0_b.jpg',
    trtRootCanal: '/images/dental/t1-trtRootCanal.svg',
    trtImplants: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Disc_with_dental_implants_made_with_WorkNC.jpg',
    trtAligners: '/images/dental/t1-trtAligners.svg',
    trtWhitening: 'https://live.staticflickr.com/65535/48001506898_e3e3483f13_b.jpg',
    doc1: 'https://upload.wikimedia.org/wikipedia/commons/1/15/DDShenomichi.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original',
    doc2: 'https://live.staticflickr.com/2033/2178140343_790399292b_b.jpg',
    doc3: '/images/dental/t1-doc3.svg',
    doc4: '/images/dental/t1-doc4.svg',
    patChild: '/images/dental/t1-patChild.svg',
    patAdult: '/images/dental/t1-patAdult.svg',
    patSenior: '/images/dental/t1-patSenior.svg',
    smileBefore: '/images/dental/t1-smileBefore.svg',
    smileAfter: '/images/dental/t1-smileAfter.svg',
    international: 'https://live.staticflickr.com/2487/3754542213_8fe49e68eb_b.jpg',
  },

  'dental-clinic-dashboard': {
    building: '/images/dental/t2-building.svg',
    reception: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Mays_clinic_reception.JPG',
    waitingArea: 'https://live.staticflickr.com/2327/1664942102_2ba574525d_b.jpg',
    dentalChair: 'https://live.staticflickr.com/3215/3041521203_c048cac542_b.jpg',
    equipment: '/images/dental/t2-equipment.svg',
    sterilisation: '/images/dental/t2-sterilisation.svg',
    xray: 'https://live.staticflickr.com/5180/5443947055_b567099d32_b.jpg',
    trtRootCanal: '/images/dental/t2-trtRootCanal.svg',
    trtImplants: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Dental-implant-illustration.jpg',
    trtAligners: '/images/dental/t2-trtAligners.svg',
    trtWhitening: 'https://live.staticflickr.com/1743/42685575122_cb2fb9b2c8_b.jpg',
    doc1: 'https://live.staticflickr.com/1/450029_f81471661a.jpg',
    doc2: 'https://live.staticflickr.com/3038/2578408295_87f19ca93e_b.jpg',
    doc3: '/images/dental/t2-doc3.svg',
    doc4: '/images/dental/t2-doc4.svg',
    patChild: '/images/dental/t2-patChild.svg',
    patAdult: '/images/dental/t2-patAdult.svg',
    patSenior: '/images/dental/t2-patSenior.svg',
    smileBefore: '/images/dental/t2-smileBefore.svg',
    smileAfter: '/images/dental/t2-smileAfter.svg',
    international: 'https://live.staticflickr.com/2659/3755331570_3449555988_b.jpg',
  },

  'dental-clinic-editorial': {
    building: '/images/dental/t3-building.svg',
    reception: 'https://live.staticflickr.com/7193/6890063877_0c6e027fd6.jpg',
    waitingArea: 'https://live.staticflickr.com/7396/12560362225_fd84071d9e_b.jpg',
    dentalChair: 'https://live.staticflickr.com/3028/2940992302_591afae1af_b.jpg',
    equipment: '/images/dental/t3-equipment.svg',
    sterilisation: '/images/dental/t3-sterilisation.svg',
    xray: 'https://live.staticflickr.com/6063/6035607652_6a92ea0279_b.jpg',
    trtRootCanal: '/images/dental/t3-trtRootCanal.svg',
    trtImplants: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Mini_Dental_Implant_3M.jpg',
    trtAligners: '/images/dental/t3-trtAligners.svg',
    trtWhitening: 'https://live.staticflickr.com/2808/33405911486_1aede13909_b.jpg',
    doc1: 'https://live.staticflickr.com/146/395162287_baf6269014_b.jpg',
    doc2: 'https://live.staticflickr.com/2520/4171659822_b761564392_b.jpg',
    doc3: '/images/dental/t3-doc3.svg',
    doc4: '/images/dental/t3-doc4.svg',
    patChild: '/images/dental/t3-patChild.svg',
    patAdult: '/images/dental/t3-patAdult.svg',
    patSenior: '/images/dental/t3-patSenior.svg',
    smileBefore: '/images/dental/t3-smileBefore.svg',
    smileAfter: '/images/dental/t3-smileAfter.svg',
    international: 'https://live.staticflickr.com/5480/11924493595_db81528fcb_b.jpg',
  },

  'dental-clinic-visual': {
    building: '/images/dental/t4-building.svg',
    reception: 'https://live.staticflickr.com/3641/3487861912_c85ae32348_b.jpg',
    waitingArea: 'https://live.staticflickr.com/7422/12560367015_4eb0ce8b61_b.jpg',
    dentalChair: 'https://live.staticflickr.com/2526/4363110042_c9dd17c5f1_b.jpg',
    equipment: '/images/dental/t4-equipment.svg',
    sterilisation: '/images/dental/t4-sterilisation.svg',
    xray: 'https://live.staticflickr.com/4866/46043507602_1372194e2e_b.jpg',
    trtRootCanal: '/images/dental/t4-trtRootCanal.svg',
    trtImplants: 'https://live.staticflickr.com/3139/2286494979_ae593bc654_b.jpg',
    trtAligners: '/images/dental/t4-trtAligners.svg',
    trtWhitening: 'https://live.staticflickr.com/3507/3459058301_d619dc2a1c_b.jpg',
    doc1: 'https://live.staticflickr.com/3114/2578407479_ac825b19c9_b.jpg',
    doc2: 'https://live.staticflickr.com/3531/3754526809_037fdf0929_b.jpg',
    doc3: '/images/dental/t4-doc3.svg',
    doc4: '/images/dental/t4-doc4.svg',
    patChild: '/images/dental/t4-patChild.svg',
    patAdult: '/images/dental/t4-patAdult.svg',
    patSenior: '/images/dental/t4-patSenior.svg',
    smileBefore: '/images/dental/t4-smileBefore.svg',
    smileAfter: '/images/dental/t4-smileAfter.svg',
    international: 'https://live.staticflickr.com/5546/11924949604_a51ce681e5_b.jpg',
  },

  'dental-clinic-app-style': {
    building: '/images/dental/t5-building.svg',
    reception: 'https://live.staticflickr.com/2781/4094828360_ee2074c7c5_b.jpg',
    waitingArea: 'https://live.staticflickr.com/5522/12560480363_2601e61592_b.jpg',
    dentalChair: 'https://live.staticflickr.com/4045/4269649260_7b917ef07c_b.jpg',
    equipment: '/images/dental/t5-equipment.svg',
    sterilisation: '/images/dental/t5-sterilisation.svg',
    xray: 'https://live.staticflickr.com/6214/6871967778_9c9bd7edd2_b.jpg',
    trtRootCanal: '/images/dental/t5-trtRootCanal.svg',
    trtImplants: 'https://live.staticflickr.com/7141/6463383951_5b2d963371_b.jpg',
    trtAligners: '/images/dental/t5-trtAligners.svg',
    trtWhitening: 'https://live.staticflickr.com/3005/2537364533_59b10b93a2_b.jpg',
    doc1: 'https://live.staticflickr.com/3001/2911725509_50446e1c57_b.jpg',
    doc2: 'https://live.staticflickr.com/2505/3754556565_14302ab58b_b.jpg',
    doc3: '/images/dental/t5-doc3.svg',
    doc4: '/images/dental/t5-doc4.svg',
    patChild: '/images/dental/t5-patChild.svg',
    patAdult: '/images/dental/t5-patAdult.svg',
    patSenior: '/images/dental/t5-patSenior.svg',
    smileBefore: '/images/dental/t5-smileBefore.svg',
    smileAfter: '/images/dental/t5-smileAfter.svg',
    international: 'https://live.staticflickr.com/3359/3487863218_c8e7ec31a7_b.jpg',
  },
};
