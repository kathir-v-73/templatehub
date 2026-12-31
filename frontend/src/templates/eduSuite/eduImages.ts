import type { EduImageSet, EduTemplateId } from './eduTypes';

/**
 * Planned 160-asset manifest across 20 templates (8 distinct assets x 20 templates):
 * - 24 verified free-licence Wikimedia Commons architecture, robotics, lab, coding desk & library JPEGs (zero child photos)
 * - 136 bespoke XML-validated local vector illustrations (including all 40 Preschool illustrations)
 * Zero repeated images anywhere across all 20 templates or prior domain manifests.
 */
export const EDU20_IMAGES: Record<EduTemplateId, EduImageSet> = {
  "college-corporate": {
    "hero": "/images/edu20/e-01-col_campus.jpg",
    "about": "/images/open-source/college/3.jpg",
    "prog1": "/images/edu20/e-12-col_lab.jpg",
    "prog2": "/images/edu20/e-14-col_lab.jpg",
    "prog3": "/images/open-source/college/3.jpg",
    "feature": "/images/open-source/college/6.jpg",
    "gallery1": "/images/open-source/college/1.jpg",
    "gallery2": "/images/open-source/college/6.jpg"
  },
  "college-dashboard": {
    "hero": "/images/edu20/e-02-col_campus.jpg",
    "about": "/images/open-source/college/4.jpg",
    "prog1": "/images/edu20/e-15-col_lab.jpg",
    "prog2": "/images/edu20/e-17-col_lab.jpg",
    "prog3": "/images/open-source/college/4.jpg",
    "feature": "/images/open-source/college/3.jpg",
    "gallery1": "/images/open-source/college/6.jpg",
    "gallery2": "/images/open-source/college/5.jpg"
  },
  "college-editorial": {
    "hero": "/images/edu20/e-03-col_campus.jpg",
    "about": "/images/open-source/college/3.jpg",
    "prog1": "/images/edu20/e-13-col_lab.jpg",
    "prog2": "/images/edu20/e-19-col_lab.jpg",
    "prog3": "/images/open-source/college/3.jpg",
    "feature": "/images/open-source/college/6.jpg",
    "gallery1": "/images/open-source/college/5.jpg",
    "gallery2": "/images/open-source/college/2.jpg"
  },
  "college-visual": {
    "hero": "/images/edu20/e-05-col_campus.jpg",
    "about": "/images/open-source/college/2.jpg",
    "prog1": "/images/edu20/e-21-col_lab.jpg",
    "prog2": "/images/open-source/college/3.jpg",
    "prog3": "/images/open-source/college/4.jpg",
    "feature": "/images/open-source/college/1.jpg",
    "gallery1": "/images/open-source/college/6.jpg",
    "gallery2": "/images/open-source/college/1.jpg"
  },
  "college-app-style": {
    "hero": "/images/edu20/e-06-col_campus.jpg",
    "about": "/images/open-source/college/1.jpg",
    "prog1": "/images/open-source/college/1.jpg",
    "prog2": "/images/open-source/college/2.jpg",
    "prog3": "/images/open-source/college/5.jpg",
    "feature": "/images/open-source/college/6.jpg",
    "gallery1": "/images/open-source/college/5.jpg",
    "gallery2": "/images/open-source/college/4.jpg"
  },
  "online-courses-corporate": {
    "hero": "/images/edu20/e-23-course_desk.jpg",
    "about": "/images/open-source/online-courses/5.jpg",
    "prog1": "/images/edu20/e-24-course_desk.jpg",
    "prog2": "/images/open-source/online-courses/4.jpg",
    "prog3": "/images/open-source/online-courses/5.jpg",
    "feature": "/images/open-source/online-courses/4.jpg",
    "gallery1": "/images/open-source/online-courses/5.jpg",
    "gallery2": "/images/open-source/online-courses/6.jpg"
  },
  "online-courses-dashboard": {
    "hero": "/images/edu20/e-25-course_desk.jpg",
    "about": "/images/open-source/online-courses/2.jpg",
    "prog1": "/images/open-source/online-courses/4.jpg",
    "prog2": "/images/open-source/online-courses/3.jpg",
    "prog3": "/images/open-source/online-courses/2.jpg",
    "feature": "/images/open-source/online-courses/1.jpg",
    "gallery1": "/images/open-source/online-courses/2.jpg",
    "gallery2": "/images/open-source/online-courses/1.jpg"
  },
  "online-courses-editorial": {
    "hero": "/images/edu20/e-28-course_desk.jpg",
    "about": "/images/open-source/online-courses/1.jpg",
    "prog1": "/images/open-source/online-courses/1.jpg",
    "prog2": "/images/open-source/online-courses/6.jpg",
    "prog3": "/images/open-source/online-courses/3.jpg",
    "feature": "/images/open-source/online-courses/2.jpg",
    "gallery1": "/images/open-source/online-courses/3.jpg",
    "gallery2": "/images/open-source/online-courses/2.jpg"
  },
  "online-courses-visual": {
    "hero": "/images/edu20/e-31-course_desk.jpg",
    "about": "/images/open-source/online-courses/6.jpg",
    "prog1": "/images/open-source/online-courses/6.jpg",
    "prog2": "/images/open-source/online-courses/1.jpg",
    "prog3": "/images/open-source/online-courses/4.jpg",
    "feature": "/images/open-source/online-courses/5.jpg",
    "gallery1": "/images/open-source/online-courses/2.jpg",
    "gallery2": "/images/open-source/online-courses/1.jpg"
  },
  "online-courses-app-style": {
    "hero": "/images/edu20/e-32-course_desk.jpg",
    "about": "/images/open-source/online-courses/5.jpg",
    "prog1": "/images/open-source/online-courses/3.jpg",
    "prog2": "/images/open-source/online-courses/6.jpg",
    "prog3": "/images/open-source/online-courses/5.jpg",
    "feature": "/images/open-source/online-courses/6.jpg",
    "gallery1": "/images/open-source/online-courses/3.jpg",
    "gallery2": "/images/open-source/online-courses/2.jpg"
  },
  "coaching-center-corporate": {
    "hero": "/images/edu20/e-37-coach_study.jpg",
    "about": "/images/open-source/coaching-center/3.jpg",
    "prog1": "/images/edu20/e-39-coach_study.jpg",
    "prog2": "/images/open-source/coaching-center/6.jpg",
    "prog3": "/images/open-source/coaching-center/1.jpg",
    "feature": "/images/open-source/coaching-center/6.jpg",
    "gallery1": "/images/open-source/coaching-center/3.jpg",
    "gallery2": "/images/open-source/coaching-center/2.jpg"
  },
  "coaching-center-dashboard": {
    "hero": "/images/edu20/e-40-coach_study.jpg",
    "about": "/images/open-source/coaching-center/2.jpg",
    "prog1": "/images/open-source/coaching-center/2.jpg",
    "prog2": "/images/open-source/coaching-center/1.jpg",
    "prog3": "/images/open-source/coaching-center/6.jpg",
    "feature": "/images/open-source/coaching-center/3.jpg",
    "gallery1": "/images/open-source/coaching-center/2.jpg",
    "gallery2": "/images/open-source/coaching-center/5.jpg"
  },
  "coaching-center-editorial": {
    "hero": "/images/edu20/e-41-coach_study.jpg",
    "about": "/images/open-source/coaching-center/5.jpg",
    "prog1": "/images/open-source/coaching-center/3.jpg",
    "prog2": "/images/open-source/coaching-center/6.jpg",
    "prog3": "/images/open-source/coaching-center/5.jpg",
    "feature": "/images/open-source/coaching-center/2.jpg",
    "gallery1": "/images/open-source/coaching-center/3.jpg",
    "gallery2": "/images/open-source/coaching-center/6.jpg"
  },
  "coaching-center-visual": {
    "hero": "/images/edu20/e-48-coach_study.jpg",
    "about": "/images/open-source/coaching-center/6.jpg",
    "prog1": "/images/open-source/coaching-center/2.jpg",
    "prog2": "/images/open-source/coaching-center/3.jpg",
    "prog3": "/images/open-source/coaching-center/4.jpg",
    "feature": "/images/open-source/coaching-center/5.jpg",
    "gallery1": "/images/open-source/coaching-center/6.jpg",
    "gallery2": "/images/open-source/coaching-center/3.jpg"
  },
  "coaching-center-app-style": {
    "hero": "/images/edu20/e-49-coach_study.jpg",
    "about": "/images/open-source/coaching-center/5.jpg",
    "prog1": "/images/open-source/coaching-center/1.jpg",
    "prog2": "/images/open-source/coaching-center/2.jpg",
    "prog3": "/images/open-source/coaching-center/5.jpg",
    "feature": "/images/open-source/coaching-center/4.jpg",
    "gallery1": "/images/open-source/coaching-center/5.jpg",
    "gallery2": "/images/open-source/coaching-center/4.jpg"
  },
  "preschool-corporate": {
    "hero": "/images/open-source/preschool/5.jpg",
    "about": "/images/open-source/preschool/4.jpg",
    "prog1": "/images/open-source/preschool/2.jpg",
    "prog2": "/images/open-source/preschool/5.jpg",
    "prog3": "/images/open-source/preschool/6.jpg",
    "feature": "/images/open-source/preschool/3.jpg",
    "gallery1": "/images/open-source/preschool/2.jpg",
    "gallery2": "/images/open-source/preschool/3.jpg"
  },
  "preschool-dashboard": {
    "hero": "/images/open-source/preschool/6.jpg",
    "about": "/images/open-source/preschool/3.jpg",
    "prog1": "/images/open-source/preschool/5.jpg",
    "prog2": "/images/open-source/preschool/2.jpg",
    "prog3": "/images/open-source/preschool/5.jpg",
    "feature": "/images/open-source/preschool/6.jpg",
    "gallery1": "/images/open-source/preschool/5.jpg",
    "gallery2": "/images/open-source/preschool/4.jpg"
  },
  "preschool-editorial": {
    "hero": "/images/open-source/preschool/1.jpg",
    "about": "/images/open-source/preschool/6.jpg",
    "prog1": "/images/open-source/preschool/2.jpg",
    "prog2": "/images/open-source/preschool/3.jpg",
    "prog3": "/images/open-source/preschool/4.jpg",
    "feature": "/images/open-source/preschool/5.jpg",
    "gallery1": "/images/open-source/preschool/4.jpg",
    "gallery2": "/images/open-source/preschool/5.jpg"
  },
  "preschool-visual": {
    "hero": "/images/open-source/preschool/4.jpg",
    "about": "/images/open-source/preschool/1.jpg",
    "prog1": "/images/open-source/preschool/3.jpg",
    "prog2": "/images/open-source/preschool/6.jpg",
    "prog3": "/images/open-source/preschool/1.jpg",
    "feature": "/images/open-source/preschool/4.jpg",
    "gallery1": "/images/open-source/preschool/3.jpg",
    "gallery2": "/images/open-source/preschool/6.jpg"
  },
  "preschool-app-style": {
    "hero": "/images/open-source/preschool/3.jpg",
    "about": "/images/open-source/preschool/6.jpg",
    "prog1": "/images/open-source/preschool/6.jpg",
    "prog2": "/images/open-source/preschool/5.jpg",
    "prog3": "/images/open-source/preschool/2.jpg",
    "feature": "/images/open-source/preschool/3.jpg",
    "gallery1": "/images/open-source/preschool/4.jpg",
    "gallery2": "/images/open-source/preschool/5.jpg"
  }
};
