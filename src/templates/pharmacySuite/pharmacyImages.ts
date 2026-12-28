import { PharmacyImageSlots, PharmacyTemplateId } from './pharmacyData';

/**
 * Unique verified image registry for the 5 Pharmacy templates.
 * Combines 13 crisp local generated unbranded JPEGs in /public/images/pharmacy/
 * and 6 clean HTTP-verified Wikimedia Commons device photos.
 * Zero URLs are repeated across sections, pages, or templates, and zero real drug brand packaging appears.
 * Unfilled slots remain `null` and render a clean typographic slot notice until bespoke unbranded photography is added.
 */
export const PHARMACY_IMAGES: Record<PharmacyTemplateId, PharmacyImageSlots> = {
  'pharmacy-corporate': {
    storefront: '/images/pharmacy/pharmacy_storefront_1_1798448593883.jpg',
    pharmacist: '/images/pharmacy/pharmacist_1_1798448596836.jpg',
    shelves: '/images/pharmacy/pharmacy_dispensary_shelves_1798448656377.jpg',
    delivery: '/images/pharmacy/delivery_1_1798448606138.jpg',
    packaging: '/images/pharmacy/packaging_1_1798448599940.jpg',
    lab: '/images/pharmacy/lab_1_1798448602352.jpg',
    doctor: '/images/pharmacy/indian_physician_telehealth_1798448655921.jpg',
    catCardiac: null,
    catWellness: null,
    catDevices:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/1-Sphygmomanometer-aniroid_type.jpg/960px-1-Sphygmomanometer-aniroid_type.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    prod1: null,
    prod2: null,
    prod3: null,
    prod4:
      'https://upload.wikimedia.org/wikipedia/commons/f/f1/Advanced_Digital_Sphygmomanometer.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
  },

  'pharmacy-dashboard': {
    storefront: '/images/pharmacy/curepulse_rx_storefront_1798448660024.jpg',
    pharmacist: '/images/pharmacy/clinical_pharmacist_hero_1798448659382.jpg',
    shelves: null,
    delivery: null,
    packaging: null,
    lab: null,
    doctor: null,
    catCardiac: null,
    catWellness: null,
    catDevices:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/9962Photos_taken_during_2020_coronavirus_pandemic_Bocaue%2C_Bulacan_60.jpg/960px-9962Photos_taken_during_2020_coronavirus_pandemic_Bocaue%2C_Bulacan_60.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    prod1: null,
    prod2: null,
    prod3: null,
    prod4:
      'https://upload.wikimedia.org/wikipedia/commons/e/ea/Blood_pressure_sphygmomanometer_1ede124095e511e397fb0eaf6d89903c_8.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
  },

  'pharmacy-editorial': {
    storefront: '/images/pharmacy/apothecary_pharmacy_facade_1798448734648.jpg',
    pharmacist: '/images/pharmacy/pharmacist_senior_consultation_1798448735163.jpg',
    shelves: '/images/pharmacy/apothecary_interior_shelves_1798448662844.jpg',
    delivery: null,
    packaging: null,
    lab: null,
    doctor: null,
    catCardiac: null,
    catWellness: null,
    catDevices:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/041-365_-_April_29%2C_2009_%283489151194%29.jpg/960px-041-365_-_April_29%2C_2009_%283489151194%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    prod1: null,
    prod2: null,
    prod3: null,
    prod4: null,
  },

  'pharmacy-visual': {
    storefront: '/images/pharmacy/high_tech_express_pharmacy_twilight_1798448739296.jpg',
    pharmacist: null,
    shelves: null,
    delivery: null,
    packaging: null,
    lab: null,
    doctor: null,
    catCardiac: null,
    catWellness: null,
    catDevices:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/9962Photos_taken_during_2020_coronavirus_pandemic_Bocaue%2C_Bulacan_61.jpg/960px-9962Photos_taken_during_2020_coronavirus_pandemic_Bocaue%2C_Bulacan_61.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    prod1: null,
    prod2: null,
    prod3: null,
    prod4: null,
  },

  'pharmacy-app-style': {
    storefront: null,
    pharmacist: null,
    shelves: null,
    delivery: null,
    packaging: null,
    lab: null,
    doctor: null,
    catCardiac: null,
    catWellness: null,
    catDevices: null,
    prod1: null,
    prod2: null,
    prod3: null,
    prod4: null,
  },
};
