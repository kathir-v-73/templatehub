import { LabImageSlots, LabTemplateId } from './labData';

/**
 * Unique verified image registry across the 5 Diagnostic Lab templates.
 * All URLs come from HTTP-200 verified Wikimedia Commons clinical lab, vacutainer, technician, and reception categories.
 * Zero URLs are repeated across templates, sections, or pages.
 * Slots without their own unique verified photo stay `null` and are listed in the missing-image report.
 */
export const LAB_IMAGES: Record<LabTemplateId, LabImageSlots> = {
  'diagnostic-lab-corporate': {
    lab: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Clinical_Pathology_Blood_Testing_Laboratory_in_Navi_Mumbai%2C_India.jpg/960px-Clinical_Pathology_Blood_Testing_Laboratory_in_Navi_Mumbai%2C_India.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    analysers:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Laboratory_desk.jpg/960px-Laboratory_desk.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    microscope: null,
    sampleTubes:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Drawing_Test_tubes_different_colors.jpg/960px-Drawing_Test_tubes_different_colors.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    homeCollection:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Some_standard_blood_testing_equipment_on_Swedish_v%C3%A5rdcentral.jpg/960px-Some_standard_blood_testing_equipment_on_Swedish_v%C3%A5rdcentral.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    reception:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/2023-01-26_02_11_16_Front_corridor_of_Capital_Health_Medical_Center_-_Hopewell_in_Hopewell_Township%2C_Mercer_County%2C_New_Jersey.jpg/960px-2023-01-26_02_11_16_Front_corridor_of_Capital_Health_Medical_Center_-_Hopewell_in_Hopewell_Township%2C_Mercer_County%2C_New_Jersey.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    pathologist: null,
    technician:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Lab_technician_holds_a_tray_of_sealed_test_tubes_in_a_clinical_setting_during_work_hours.jpg/960px-Lab_technician_holds_a_tray_of_sealed_test_tubes_in_a_clinical_setting_during_work_hours.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    family: null,
    catBlood:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/EDTA_%28chelator_-_anticoagulant%29_for_full_blood_count.jpg/960px-EDTA_%28chelator_-_anticoagulant%29_for_full_blood_count.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    catThyroid: null,
    catCardiac: null,
    catWellness: null,
  },

  'diagnostic-lab-dashboard': {
    lab: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/111Photos_taken_during_2020_coronavirus_pandemic_in_Baliuag_17.jpg/960px-111Photos_taken_during_2020_coronavirus_pandemic_in_Baliuag_17.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    analysers: null,
    microscope: null,
    sampleTubes:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Serum-separation_tube.jpg/960px-Serum-separation_tube.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    homeCollection: null,
    reception:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/2023-01-28_17_49_21_Front_corridor_of_Capital_Health_Medical_Center_-_Hopewell_in_Hopewell_Township%2C_Mercer_County%2C_New_Jersey.jpg/960px-2023-01-28_17_49_21_Front_corridor_of_Capital_Health_Medical_Center_-_Hopewell_in_Hopewell_Township%2C_Mercer_County%2C_New_Jersey.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    pathologist: null,
    technician:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Lab_tech_draws_CPI_to_reduce_steps%2C_improve_processes_%283623832%29.jpeg/960px-Lab_tech_draws_CPI_to_reduce_steps%2C_improve_processes_%283623832%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    family: null,
    catBlood:
      'https://upload.wikimedia.org/wikipedia/commons/0/08/Sstvacutainer_small.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled',
    catThyroid: null,
    catCardiac: null,
    catWellness: null,
  },

  'diagnostic-lab-editorial': {
    lab: null,
    analysers: null,
    microscope: null,
    sampleTubes:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Blue_Top.JPG/960px-Blue_Top.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    homeCollection: null,
    reception:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/2023-01-28_20_35_29_A_corridor_within_the_labor_recovery_ward_at_Capital_Health_Medical_Center_-_Hopewell_in_Hopewell_Township%2C_Mercer_County%2C_New_Jersey.jpg/960px-2023-01-28_20_35_29_A_corridor_within_the_labor_recovery_ward_at_Capital_Health_Medical_Center_-_Hopewell_in_Hopewell_Township%2C_Mercer_County%2C_New_Jersey.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    pathologist: null,
    technician: null,
    family: null,
    catBlood:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Pink_vacutainer.jpg/960px-Pink_vacutainer.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    catThyroid: null,
    catCardiac: null,
    catWellness: null,
  },

  'diagnostic-lab-visual': {
    lab: null,
    analysers: null,
    microscope: null,
    sampleTubes: null,
    homeCollection: null,
    reception:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/2026_Warszawa_Szpital_Kliniczny_Dzieci%C4%85tka_Jezus%2C_pawilon_11%2C_korytarz%2C_1.jpg/960px-2026_Warszawa_Szpital_Kliniczny_Dzieci%C4%85tka_Jezus%2C_pawilon_11%2C_korytarz%2C_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    pathologist: null,
    technician: null,
    family: null,
    catBlood:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Blue_vacutainer.jpg/960px-Blue_vacutainer.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    catThyroid: null,
    catCardiac: null,
    catWellness: null,
  },

  'diagnostic-lab-app-style': {
    lab: null,
    analysers: null,
    microscope: null,
    sampleTubes: null,
    homeCollection: null,
    reception:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/2026_Warszawa_Szpital_MSWiA%2C_2.jpg/960px-2026_Warszawa_Szpital_MSWiA%2C_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    pathologist: null,
    technician: null,
    family: null,
    catBlood:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Grey_vacutainer.jpg/960px-Grey_vacutainer.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
    catThyroid: null,
    catCardiac: null,
    catWellness: null,
  },
};
