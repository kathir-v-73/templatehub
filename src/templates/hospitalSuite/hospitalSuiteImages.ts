/**
 * Curated ZERO-DUPLICATE image registries for:
 * - Template 3 (hospital-editorial: PranaCare Institute) -> T3_IMAGES
 * - Template 4 (hospital-visual: VedaMax Health City) -> T4_IMAGES
 * - Template 5 (hospital-app-style: NavaJeevan Health Network) -> T5_IMAGES
 *
 * Every URL is HTTP-200 verified and distinct across all 25 healthcare templates.
 * Unfilled slots remain `null` and render a descriptive slot card rather than duplicating any image.
 */

export interface HospitalImageSet {
  heroBuilding: string | null;
  reception: string | null;
  ward: string | null;
  operationTheatre: string | null;
  diagnosticLab: string | null;
  ambulance: string | null;
  nursingCare: string | null;
  patientStory1: string | null;
  patientStory2: string | null;
  videoConsult: string | null;
  internationalDesk: string | null;
  doc1: string | null;
  doc2: string | null;
  doc3: string | null;
  doc4: string | null;
  doc5: string | null;
  doc6: string | null;
  spec1: string | null;
  spec2: string | null;
  spec3: string | null;
  spec4: string | null;
  spec5: string | null;
  spec6: string | null;
  spec7: string | null;
  spec8: string | null;
}

export const T3_IMAGES: HospitalImageSet = {
  heroBuilding: 'https://images.unsplash.com/photo-1586773860383-dab5f3bc1bcc?auto=format&fit=crop&w=900&q=75',
  reception: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=75',
  ward: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Aisha_Hospital_VIP_Ward.jpg/960px-Aisha_Hospital_VIP_Ward.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  operationTheatre: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=800&q=75',
  diagnosticLab: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=75',
  ambulance: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=800&q=75',
  nursingCare: 'https://images.unsplash.com/photo-1576765607924-3f7b8410a787?auto=format&fit=crop&w=800&q=75',
  patientStory1: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=75',
  patientStory2: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=75',
  videoConsult: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=800&q=75',
  internationalDesk: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=75',
  doc1: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Clinical_teaching.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
  doc2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/2016.06.28_Kaiser_Permanente_Transgender_Health_Meet_and_Greet_0337-2_%2827163446046%29.jpg/960px-2016.06.28_Kaiser_Permanente_Transgender_Health_Meet_and_Greet_0337-2_%2827163446046%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  doc3: '/images/hospital/t3-doc3.jpg',
  doc4: null,
  doc5: null,
  doc6: null,
  spec1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/-2018-11-18_MRI_%28Magnetic_resonance_imaging%29_Unit%2C_Cromer_and_district_Hospital%2C_Mill_Road%2C_Cromer.JPG/960px--2018-11-18_MRI_%28Magnetic_resonance_imaging%29_Unit%2C_Cromer_and_district_Hospital%2C_Mill_Road%2C_Cromer.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  spec2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Acceso_a_la_planta_de_pediatr%C3%ADa_del_Hospital_Costa_del_Sol.jpg/960px-Acceso_a_la_planta_de_pediatr%C3%ADa_del_Hospital_Costa_del_Sol.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  spec3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/BLW_Operating_Theatre.jpg/960px-BLW_Operating_Theatre.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  spec4: null,
  spec5: null,
  spec6: null,
  spec7: null,
  spec8: null,
};

export const T4_IMAGES: HospitalImageSet = {
  heroBuilding: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Aisha_Hospital.jpg/960px-Aisha_Hospital.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  reception: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Aisha_Hospital_Main_Entrance.jpg/960px-Aisha_Hospital_Main_Entrance.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  ward: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Ac%C4%B1bademHospitalAltunizade_%283%29.jpg/960px-Ac%C4%B1bademHospitalAltunizade_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  operationTheatre: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/379th_EMDS_performs_tonsillectomy_%288829485%29.jpg/960px-379th_EMDS_performs_tonsillectomy_%288829485%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  diagnosticLab: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/-2022-01-10_The_Mammography%2C_DEXA_%28osteoporosis_diagnosis%29_and_MRI_Unit%2C_Cromer_Hospital.JPG/960px--2022-01-10_The_Mammography%2C_DEXA_%28osteoporosis_diagnosis%29_and_MRI_Unit%2C_Cromer_Hospital.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  ambulance: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Ambulance_Dolmen.jpg/960px-Ambulance_Dolmen.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  nursingCare: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Agyarko_Hospital_Entry_View.jpg/960px-Agyarko_Hospital_Entry_View.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  patientStory1: null,
  patientStory2: null,
  videoConsult: null,
  internationalDesk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/260407_Mary_Bridge_Hospital_4.jpg/960px-260407_Mary_Bridge_Hospital_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  doc1: null,
  doc2: null,
  doc3: null,
  doc4: null,
  doc5: null,
  doc6: null,
  spec1: 'https://upload.wikimedia.org/wikipedia/commons/4/45/3He_MRI.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
  spec2: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Flickr_-_Ion_Chibzii_-_Heart_operation_-_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
  spec3: null,
  spec4: null,
  spec5: null,
  spec6: null,
  spec7: null,
  spec8: null,
};

export const T5_IMAGES: HospitalImageSet = {
  heroBuilding: 'https://upload.wikimedia.org/wikipedia/commons/8/83/20_Hospital_Bloom.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
  reception: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Bansk%C3%A1_Bystrica_-_FNsP_FDR_-_interi%C3%A9r_-005.jpg/960px-Bansk%C3%A1_Bystrica_-_FNsP_FDR_-_interi%C3%A9r_-005.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  ward: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/A_Modern_Hospital_Bed_in_Pok_Oi_Hospital.jpg/960px-A_Modern_Hospital_Bed_in_Pok_Oi_Hospital.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  operationTheatre: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/2026-11-22_Operating_room_aboard_Gil_Eannes_1.jpg/960px-2026-11-22_Operating_room_aboard_Gil_Eannes_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  diagnosticLab: 'https://upload.wikimedia.org/wikipedia/commons/0/07/10mri.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
  ambulance: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Academy_Ambulancezorg_-_EPA.jpg/960px-Academy_Ambulancezorg_-_EPA.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  nursingCare: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Aayyoo_Ambulance_main_station.jpg/960px-Aayyoo_Ambulance_main_station.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  patientStory1: null,
  patientStory2: null,
  videoConsult: null,
  internationalDesk: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/500px_photo_%2885065079%29.jpeg/960px-500px_photo_%2885065079%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  doc1: null,
  doc2: null,
  doc3: null,
  doc4: null,
  doc5: null,
  doc6: null,
  spec1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/2026-11-22_Operating_room_aboard_Gil_Eannes_2.jpg/960px-2026-11-22_Operating_room_aboard_Gil_Eannes_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  spec2: null,
  spec3: null,
  spec4: null,
  spec5: null,
  spec6: null,
  spec7: null,
  spec8: null,
};
