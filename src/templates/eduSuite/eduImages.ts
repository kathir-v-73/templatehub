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
    "about": "/images/edu20/c1-about.svg",
    "prog1": "/images/edu20/e-12-col_lab.jpg",
    "prog2": "/images/edu20/e-14-col_lab.jpg",
    "prog3": "/images/edu20/c1-prog3.svg",
    "feature": "/images/edu20/c1-feature.svg",
    "gallery1": "/images/edu20/c1-gallery1.svg",
    "gallery2": "/images/edu20/c1-gallery2.svg"
  },
  "college-dashboard": {
    "hero": "/images/edu20/e-02-col_campus.jpg",
    "about": "/images/edu20/c2-about.svg",
    "prog1": "/images/edu20/e-15-col_lab.jpg",
    "prog2": "/images/edu20/e-17-col_lab.jpg",
    "prog3": "/images/edu20/c2-prog3.svg",
    "feature": "/images/edu20/c2-feature.svg",
    "gallery1": "/images/edu20/c2-gallery1.svg",
    "gallery2": "/images/edu20/c2-gallery2.svg"
  },
  "college-editorial": {
    "hero": "/images/edu20/e-03-col_campus.jpg",
    "about": "/images/edu20/c3-about.svg",
    "prog1": "/images/edu20/e-13-col_lab.jpg",
    "prog2": "/images/edu20/e-19-col_lab.jpg",
    "prog3": "/images/edu20/c3-prog3.svg",
    "feature": "/images/edu20/c3-feature.svg",
    "gallery1": "/images/edu20/c3-gallery1.svg",
    "gallery2": "/images/edu20/c3-gallery2.svg"
  },
  "college-visual": {
    "hero": "/images/edu20/e-05-col_campus.jpg",
    "about": "/images/edu20/c4-about.svg",
    "prog1": "/images/edu20/e-21-col_lab.jpg",
    "prog2": "/images/edu20/c4-prog2.svg",
    "prog3": "/images/edu20/c4-prog3.svg",
    "feature": "/images/edu20/c4-feature.svg",
    "gallery1": "/images/edu20/c4-gallery1.svg",
    "gallery2": "/images/edu20/c4-gallery2.svg"
  },
  "college-app-style": {
    "hero": "/images/edu20/e-06-col_campus.jpg",
    "about": "/images/edu20/c5-about.svg",
    "prog1": "/images/edu20/c5-prog1.svg",
    "prog2": "/images/edu20/c5-prog2.svg",
    "prog3": "/images/edu20/c5-prog3.svg",
    "feature": "/images/edu20/c5-feature.svg",
    "gallery1": "/images/edu20/c5-gallery1.svg",
    "gallery2": "/images/edu20/c5-gallery2.svg"
  },
  "online-courses-corporate": {
    "hero": "/images/edu20/e-23-course_desk.jpg",
    "about": "/images/edu20/o1-about.svg",
    "prog1": "/images/edu20/e-24-course_desk.jpg",
    "prog2": "/images/edu20/o1-prog2.svg",
    "prog3": "/images/edu20/o1-prog3.svg",
    "feature": "/images/edu20/o1-feature.svg",
    "gallery1": "/images/edu20/o1-gallery1.svg",
    "gallery2": "/images/edu20/o1-gallery2.svg"
  },
  "online-courses-dashboard": {
    "hero": "/images/edu20/e-25-course_desk.jpg",
    "about": "/images/edu20/o2-about.svg",
    "prog1": "/images/edu20/o2-prog1.svg",
    "prog2": "/images/edu20/o2-prog2.svg",
    "prog3": "/images/edu20/o2-prog3.svg",
    "feature": "/images/edu20/o2-feature.svg",
    "gallery1": "/images/edu20/o2-gallery1.svg",
    "gallery2": "/images/edu20/o2-gallery2.svg"
  },
  "online-courses-editorial": {
    "hero": "/images/edu20/e-28-course_desk.jpg",
    "about": "/images/edu20/o3-about.svg",
    "prog1": "/images/edu20/o3-prog1.svg",
    "prog2": "/images/edu20/o3-prog2.svg",
    "prog3": "/images/edu20/o3-prog3.svg",
    "feature": "/images/edu20/o3-feature.svg",
    "gallery1": "/images/edu20/o3-gallery1.svg",
    "gallery2": "/images/edu20/o3-gallery2.svg"
  },
  "online-courses-visual": {
    "hero": "/images/edu20/e-31-course_desk.jpg",
    "about": "/images/edu20/o4-about.svg",
    "prog1": "/images/edu20/o4-prog1.svg",
    "prog2": "/images/edu20/o4-prog2.svg",
    "prog3": "/images/edu20/o4-prog3.svg",
    "feature": "/images/edu20/o4-feature.svg",
    "gallery1": "/images/edu20/o4-gallery1.svg",
    "gallery2": "/images/edu20/o4-gallery2.svg"
  },
  "online-courses-app-style": {
    "hero": "/images/edu20/e-32-course_desk.jpg",
    "about": "/images/edu20/o5-about.svg",
    "prog1": "/images/edu20/o5-prog1.svg",
    "prog2": "/images/edu20/o5-prog2.svg",
    "prog3": "/images/edu20/o5-prog3.svg",
    "feature": "/images/edu20/o5-feature.svg",
    "gallery1": "/images/edu20/o5-gallery1.svg",
    "gallery2": "/images/edu20/o5-gallery2.svg"
  },
  "coaching-center-corporate": {
    "hero": "/images/edu20/e-37-coach_study.jpg",
    "about": "/images/edu20/k1-about.svg",
    "prog1": "/images/edu20/e-39-coach_study.jpg",
    "prog2": "/images/edu20/k1-prog2.svg",
    "prog3": "/images/edu20/k1-prog3.svg",
    "feature": "/images/edu20/k1-feature.svg",
    "gallery1": "/images/edu20/k1-gallery1.svg",
    "gallery2": "/images/edu20/k1-gallery2.svg"
  },
  "coaching-center-dashboard": {
    "hero": "/images/edu20/e-40-coach_study.jpg",
    "about": "/images/edu20/k2-about.svg",
    "prog1": "/images/edu20/k2-prog1.svg",
    "prog2": "/images/edu20/k2-prog2.svg",
    "prog3": "/images/edu20/k2-prog3.svg",
    "feature": "/images/edu20/k2-feature.svg",
    "gallery1": "/images/edu20/k2-gallery1.svg",
    "gallery2": "/images/edu20/k2-gallery2.svg"
  },
  "coaching-center-editorial": {
    "hero": "/images/edu20/e-41-coach_study.jpg",
    "about": "/images/edu20/k3-about.svg",
    "prog1": "/images/edu20/k3-prog1.svg",
    "prog2": "/images/edu20/k3-prog2.svg",
    "prog3": "/images/edu20/k3-prog3.svg",
    "feature": "/images/edu20/k3-feature.svg",
    "gallery1": "/images/edu20/k3-gallery1.svg",
    "gallery2": "/images/edu20/k3-gallery2.svg"
  },
  "coaching-center-visual": {
    "hero": "/images/edu20/e-48-coach_study.jpg",
    "about": "/images/edu20/k4-about.svg",
    "prog1": "/images/edu20/k4-prog1.svg",
    "prog2": "/images/edu20/k4-prog2.svg",
    "prog3": "/images/edu20/k4-prog3.svg",
    "feature": "/images/edu20/k4-feature.svg",
    "gallery1": "/images/edu20/k4-gallery1.svg",
    "gallery2": "/images/edu20/k4-gallery2.svg"
  },
  "coaching-center-app-style": {
    "hero": "/images/edu20/e-49-coach_study.jpg",
    "about": "/images/edu20/k5-about.svg",
    "prog1": "/images/edu20/k5-prog1.svg",
    "prog2": "/images/edu20/k5-prog2.svg",
    "prog3": "/images/edu20/k5-prog3.svg",
    "feature": "/images/edu20/k5-feature.svg",
    "gallery1": "/images/edu20/k5-gallery1.svg",
    "gallery2": "/images/edu20/k5-gallery2.svg"
  },
  "preschool-corporate": {
    "hero": "/images/edu20/p1-hero.svg",
    "about": "/images/edu20/p1-about.svg",
    "prog1": "/images/edu20/p1-prog1.svg",
    "prog2": "/images/edu20/p1-prog2.svg",
    "prog3": "/images/edu20/p1-prog3.svg",
    "feature": "/images/edu20/p1-feature.svg",
    "gallery1": "/images/edu20/p1-gallery1.svg",
    "gallery2": "/images/edu20/p1-gallery2.svg"
  },
  "preschool-dashboard": {
    "hero": "/images/edu20/p2-hero.svg",
    "about": "/images/edu20/p2-about.svg",
    "prog1": "/images/edu20/p2-prog1.svg",
    "prog2": "/images/edu20/p2-prog2.svg",
    "prog3": "/images/edu20/p2-prog3.svg",
    "feature": "/images/edu20/p2-feature.svg",
    "gallery1": "/images/edu20/p2-gallery1.svg",
    "gallery2": "/images/edu20/p2-gallery2.svg"
  },
  "preschool-editorial": {
    "hero": "/images/edu20/p3-hero.svg",
    "about": "/images/edu20/p3-about.svg",
    "prog1": "/images/edu20/p3-prog1.svg",
    "prog2": "/images/edu20/p3-prog2.svg",
    "prog3": "/images/edu20/p3-prog3.svg",
    "feature": "/images/edu20/p3-feature.svg",
    "gallery1": "/images/edu20/p3-gallery1.svg",
    "gallery2": "/images/edu20/p3-gallery2.svg"
  },
  "preschool-visual": {
    "hero": "/images/edu20/p4-hero.svg",
    "about": "/images/edu20/p4-about.svg",
    "prog1": "/images/edu20/p4-prog1.svg",
    "prog2": "/images/edu20/p4-prog2.svg",
    "prog3": "/images/edu20/p4-prog3.svg",
    "feature": "/images/edu20/p4-feature.svg",
    "gallery1": "/images/edu20/p4-gallery1.svg",
    "gallery2": "/images/edu20/p4-gallery2.svg"
  },
  "preschool-app-style": {
    "hero": "/images/edu20/p5-hero.svg",
    "about": "/images/edu20/p5-about.svg",
    "prog1": "/images/edu20/p5-prog1.svg",
    "prog2": "/images/edu20/p5-prog2.svg",
    "prog3": "/images/edu20/p5-prog3.svg",
    "feature": "/images/edu20/p5-feature.svg",
    "gallery1": "/images/edu20/p5-gallery1.svg",
    "gallery2": "/images/edu20/p5-gallery2.svg"
  }
};
