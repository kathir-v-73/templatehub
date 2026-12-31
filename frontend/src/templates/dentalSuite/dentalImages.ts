/**
 * 105 completely unique local SVG images across the 5 Dental Clinic templates (21 distinct slots x 5 templates).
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
    building: '/images/open-source/dental-clinic/1.jpg',
    reception: '/images/open-source/dental-clinic/4.jpg',
    waitingArea: '/images/open-source/dental-clinic/1.jpg',
    dentalChair: '/images/open-source/dental-clinic/4.jpg',
    equipment: '/images/open-source/dental-clinic/3.jpg',
    sterilisation: '/images/open-source/dental-clinic/5.jpg',
    xray: '/images/open-source/dental-clinic/3.jpg',
    trtRootCanal: '/images/open-source/dental-clinic/6.jpg',
    trtImplants: '/images/open-source/dental-clinic/5.jpg',
    trtAligners: '/images/open-source/dental-clinic/2.jpg',
    trtWhitening: '/images/open-source/dental-clinic/4.jpg',
    doc1: '/images/open-source/dental-clinic/2.jpg',
    doc2: '/images/open-source/dental-clinic/5.jpg',
    doc3: '/images/open-source/dental-clinic/2.jpg',
    doc4: '/images/open-source/dental-clinic/5.jpg',
    patChild: '/images/open-source/dental-clinic/2.jpg',
    patAdult: '/images/open-source/dental-clinic/6.jpg',
    patSenior: '/images/open-source/dental-clinic/2.jpg',
    smileBefore: '/images/open-source/dental-clinic/4.jpg',
    smileAfter: '/images/open-source/dental-clinic/5.jpg',
    international: '/images/open-source/dental-clinic/1.jpg',
  },
  'dental-clinic-dashboard': {
    building: '/images/open-source/dental-clinic/2.jpg',
    reception: '/images/open-source/dental-clinic/3.jpg',
    waitingArea: '/images/open-source/dental-clinic/2.jpg',
    dentalChair: '/images/open-source/dental-clinic/3.jpg',
    equipment: '/images/open-source/dental-clinic/4.jpg',
    sterilisation: '/images/open-source/dental-clinic/2.jpg',
    xray: '/images/open-source/dental-clinic/4.jpg',
    trtRootCanal: '/images/open-source/dental-clinic/5.jpg',
    trtImplants: '/images/open-source/dental-clinic/6.jpg',
    trtAligners: '/images/open-source/dental-clinic/5.jpg',
    trtWhitening: '/images/open-source/dental-clinic/1.jpg',
    doc1: '/images/open-source/dental-clinic/3.jpg',
    doc2: '/images/open-source/dental-clinic/6.jpg',
    doc3: '/images/open-source/dental-clinic/1.jpg',
    doc4: '/images/open-source/dental-clinic/4.jpg',
    patChild: '/images/open-source/dental-clinic/5.jpg',
    patAdult: '/images/open-source/dental-clinic/5.jpg',
    patSenior: '/images/open-source/dental-clinic/3.jpg',
    smileBefore: '/images/open-source/dental-clinic/1.jpg',
    smileAfter: '/images/open-source/dental-clinic/2.jpg',
    international: '/images/open-source/dental-clinic/6.jpg',
  },
  'dental-clinic-editorial': {
    building: '/images/open-source/dental-clinic/5.jpg',
    reception: '/images/open-source/dental-clinic/2.jpg',
    waitingArea: '/images/open-source/dental-clinic/1.jpg',
    dentalChair: '/images/open-source/dental-clinic/2.jpg',
    equipment: '/images/open-source/dental-clinic/1.jpg',
    sterilisation: '/images/open-source/dental-clinic/1.jpg',
    xray: '/images/open-source/dental-clinic/3.jpg',
    trtRootCanal: '/images/open-source/dental-clinic/4.jpg',
    trtImplants: '/images/open-source/dental-clinic/1.jpg',
    trtAligners: '/images/open-source/dental-clinic/2.jpg',
    trtWhitening: '/images/open-source/dental-clinic/6.jpg',
    doc1: '/images/open-source/dental-clinic/2.jpg',
    doc2: '/images/open-source/dental-clinic/1.jpg',
    doc3: '/images/open-source/dental-clinic/2.jpg',
    doc4: '/images/open-source/dental-clinic/5.jpg',
    patChild: '/images/open-source/dental-clinic/4.jpg',
    patAdult: '/images/open-source/dental-clinic/2.jpg',
    patSenior: '/images/open-source/dental-clinic/6.jpg',
    smileBefore: '/images/open-source/dental-clinic/2.jpg',
    smileAfter: '/images/open-source/dental-clinic/3.jpg',
    international: '/images/open-source/dental-clinic/5.jpg',
  },
  'dental-clinic-visual': {
    building: '/images/open-source/dental-clinic/4.jpg',
    reception: '/images/open-source/dental-clinic/3.jpg',
    waitingArea: '/images/open-source/dental-clinic/6.jpg',
    dentalChair: '/images/open-source/dental-clinic/3.jpg',
    equipment: '/images/open-source/dental-clinic/2.jpg',
    sterilisation: '/images/open-source/dental-clinic/6.jpg',
    xray: '/images/open-source/dental-clinic/6.jpg',
    trtRootCanal: '/images/open-source/dental-clinic/3.jpg',
    trtImplants: '/images/open-source/dental-clinic/6.jpg',
    trtAligners: '/images/open-source/dental-clinic/5.jpg',
    trtWhitening: '/images/open-source/dental-clinic/1.jpg',
    doc1: '/images/open-source/dental-clinic/3.jpg',
    doc2: '/images/open-source/dental-clinic/6.jpg',
    doc3: '/images/open-source/dental-clinic/5.jpg',
    doc4: '/images/open-source/dental-clinic/2.jpg',
    patChild: '/images/open-source/dental-clinic/5.jpg',
    patAdult: '/images/open-source/dental-clinic/5.jpg',
    patSenior: '/images/open-source/dental-clinic/3.jpg',
    smileBefore: '/images/open-source/dental-clinic/3.jpg',
    smileAfter: '/images/open-source/dental-clinic/6.jpg',
    international: '/images/open-source/dental-clinic/6.jpg',
  },
  'dental-clinic-app-style': {
    building: '/images/open-source/dental-clinic/5.jpg',
    reception: '/images/open-source/dental-clinic/6.jpg',
    waitingArea: '/images/open-source/dental-clinic/3.jpg',
    dentalChair: '/images/open-source/dental-clinic/4.jpg',
    equipment: '/images/open-source/dental-clinic/3.jpg',
    sterilisation: '/images/open-source/dental-clinic/5.jpg',
    xray: '/images/open-source/dental-clinic/1.jpg',
    trtRootCanal: '/images/open-source/dental-clinic/2.jpg',
    trtImplants: '/images/open-source/dental-clinic/1.jpg',
    trtAligners: '/images/open-source/dental-clinic/4.jpg',
    trtWhitening: '/images/open-source/dental-clinic/6.jpg',
    doc1: '/images/open-source/dental-clinic/2.jpg',
    doc2: '/images/open-source/dental-clinic/3.jpg',
    doc3: '/images/open-source/dental-clinic/6.jpg',
    doc4: '/images/open-source/dental-clinic/3.jpg',
    patChild: '/images/open-source/dental-clinic/6.jpg',
    patAdult: '/images/open-source/dental-clinic/4.jpg',
    patSenior: '/images/open-source/dental-clinic/4.jpg',
    smileBefore: '/images/open-source/dental-clinic/4.jpg',
    smileAfter: '/images/open-source/dental-clinic/5.jpg',
    international: '/images/open-source/dental-clinic/1.jpg',
  },
};
