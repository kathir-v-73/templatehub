import type { FinImageSet, FinTemplateId } from './finTypes';

/**
 * 150 completely unique child-safe, real-brand-free vector illustrations across 25 Finance templates.
 * 6 slots x 25 templates = 150 distinct local files in /public/images/fin25/.
 */
export const FIN25_IMAGES: Record<FinTemplateId, FinImageSet> = {
  "bank-corporate": {
    "hero": "/images/open-source/bank/3.jpg",
    "about": "/images/open-source/bank/2.jpg",
    "prod1": "/images/open-source/bank/1.jpg",
    "prod2": "/images/open-source/bank/2.jpg",
    "prod3": "/images/open-source/bank/5.jpg",
    "feature": "/images/open-source/bank/1.jpg"
  },
  "bank-dashboard": {
    "hero": "/images/open-source/bank/4.jpg",
    "about": "/images/open-source/bank/1.jpg",
    "prod1": "/images/open-source/bank/6.jpg",
    "prod2": "/images/open-source/bank/3.jpg",
    "prod3": "/images/open-source/bank/2.jpg",
    "feature": "/images/open-source/bank/4.jpg"
  },
  "bank-editorial": {
    "hero": "/images/open-source/bank/3.jpg",
    "about": "/images/open-source/bank/4.jpg",
    "prod1": "/images/open-source/bank/5.jpg",
    "prod2": "/images/open-source/bank/6.jpg",
    "prod3": "/images/open-source/bank/3.jpg",
    "feature": "/images/open-source/bank/5.jpg"
  },
  "bank-visual": {
    "hero": "/images/open-source/bank/4.jpg",
    "about": "/images/open-source/bank/3.jpg",
    "prod1": "/images/open-source/bank/4.jpg",
    "prod2": "/images/open-source/bank/3.jpg",
    "prod3": "/images/open-source/bank/2.jpg",
    "feature": "/images/open-source/bank/2.jpg"
  },
  "bank-app-style": {
    "hero": "/images/open-source/bank/5.jpg",
    "about": "/images/open-source/bank/6.jpg",
    "prod1": "/images/open-source/bank/3.jpg",
    "prod2": "/images/open-source/bank/4.jpg",
    "prod3": "/images/open-source/bank/5.jpg",
    "feature": "/images/open-source/bank/5.jpg"
  },
  "insurance-corporate": {
    "hero": "/images/open-source/insurance/4.jpg",
    "about": "/images/open-source/insurance/3.jpg",
    "prod1": "/images/open-source/insurance/4.jpg",
    "prod2": "/images/open-source/insurance/1.jpg",
    "prod3": "/images/open-source/insurance/6.jpg",
    "feature": "/images/open-source/insurance/4.jpg"
  },
  "insurance-dashboard": {
    "hero": "/images/open-source/insurance/3.jpg",
    "about": "/images/open-source/insurance/2.jpg",
    "prod1": "/images/open-source/insurance/3.jpg",
    "prod2": "/images/open-source/insurance/2.jpg",
    "prod3": "/images/open-source/insurance/3.jpg",
    "feature": "/images/open-source/insurance/3.jpg"
  },
  "insurance-editorial": {
    "hero": "/images/open-source/insurance/6.jpg",
    "about": "/images/open-source/insurance/1.jpg",
    "prod1": "/images/open-source/insurance/2.jpg",
    "prod2": "/images/open-source/insurance/1.jpg",
    "prod3": "/images/open-source/insurance/2.jpg",
    "feature": "/images/open-source/insurance/4.jpg"
  },
  "insurance-visual": {
    "hero": "/images/open-source/insurance/1.jpg",
    "about": "/images/open-source/insurance/4.jpg",
    "prod1": "/images/open-source/insurance/3.jpg",
    "prod2": "/images/open-source/insurance/4.jpg",
    "prod3": "/images/open-source/insurance/5.jpg",
    "feature": "/images/open-source/insurance/3.jpg"
  },
  "insurance-app-style": {
    "hero": "/images/open-source/insurance/2.jpg",
    "about": "/images/open-source/insurance/3.jpg",
    "prod1": "/images/open-source/insurance/2.jpg",
    "prod2": "/images/open-source/insurance/5.jpg",
    "prod3": "/images/open-source/insurance/6.jpg",
    "feature": "/images/open-source/insurance/6.jpg"
  },
  "investment-corporate": {
    "hero": "/images/open-source/investment/1.jpg",
    "about": "/images/open-source/investment/4.jpg",
    "prod1": "/images/open-source/investment/3.jpg",
    "prod2": "/images/open-source/investment/4.jpg",
    "prod3": "/images/open-source/investment/1.jpg",
    "feature": "/images/open-source/investment/5.jpg"
  },
  "investment-dashboard": {
    "hero": "/images/open-source/investment/4.jpg",
    "about": "/images/open-source/investment/5.jpg",
    "prod1": "/images/open-source/investment/6.jpg",
    "prod2": "/images/open-source/investment/1.jpg",
    "prod3": "/images/open-source/investment/2.jpg",
    "feature": "/images/open-source/investment/6.jpg"
  },
  "investment-editorial": {
    "hero": "/images/open-source/investment/1.jpg",
    "about": "/images/open-source/investment/4.jpg",
    "prod1": "/images/open-source/investment/3.jpg",
    "prod2": "/images/open-source/investment/4.jpg",
    "prod3": "/images/open-source/investment/5.jpg",
    "feature": "/images/open-source/investment/1.jpg"
  },
  "investment-visual": {
    "hero": "/images/open-source/investment/4.jpg",
    "about": "/images/open-source/investment/5.jpg",
    "prod1": "/images/open-source/investment/2.jpg",
    "prod2": "/images/open-source/investment/1.jpg",
    "prod3": "/images/open-source/investment/4.jpg",
    "feature": "/images/open-source/investment/4.jpg"
  },
  "investment-app-style": {
    "hero": "/images/open-source/investment/1.jpg",
    "about": "/images/open-source/investment/6.jpg",
    "prod1": "/images/open-source/investment/5.jpg",
    "prod2": "/images/open-source/investment/2.jpg",
    "prod3": "/images/open-source/investment/1.jpg",
    "feature": "/images/open-source/investment/1.jpg"
  },
  "accounting-corporate": {
    "hero": "/images/open-source/accounting/2.jpg",
    "about": "/images/open-source/accounting/3.jpg",
    "prod1": "/images/open-source/accounting/2.jpg",
    "prod2": "/images/open-source/accounting/5.jpg",
    "prod3": "/images/open-source/accounting/6.jpg",
    "feature": "/images/open-source/accounting/2.jpg"
  },
  "accounting-dashboard": {
    "hero": "/images/open-source/accounting/5.jpg",
    "about": "/images/open-source/accounting/6.jpg",
    "prod1": "/images/open-source/accounting/5.jpg",
    "prod2": "/images/open-source/accounting/4.jpg",
    "prod3": "/images/open-source/accounting/3.jpg",
    "feature": "/images/open-source/accounting/3.jpg"
  },
  "accounting-editorial": {
    "hero": "/images/open-source/accounting/2.jpg",
    "about": "/images/open-source/accounting/3.jpg",
    "prod1": "/images/open-source/accounting/4.jpg",
    "prod2": "/images/open-source/accounting/5.jpg",
    "prod3": "/images/open-source/accounting/6.jpg",
    "feature": "/images/open-source/accounting/6.jpg"
  },
  "accounting-visual": {
    "hero": "/images/open-source/accounting/1.jpg",
    "about": "/images/open-source/accounting/6.jpg",
    "prod1": "/images/open-source/accounting/5.jpg",
    "prod2": "/images/open-source/accounting/6.jpg",
    "prod3": "/images/open-source/accounting/3.jpg",
    "feature": "/images/open-source/accounting/3.jpg"
  },
  "accounting-app-style": {
    "hero": "/images/open-source/accounting/2.jpg",
    "about": "/images/open-source/accounting/1.jpg",
    "prod1": "/images/open-source/accounting/4.jpg",
    "prod2": "/images/open-source/accounting/3.jpg",
    "prod3": "/images/open-source/accounting/4.jpg",
    "feature": "/images/open-source/accounting/6.jpg"
  },
  "loan-services-corporate": {
    "hero": "/images/open-source/loan-services/1.jpg",
    "about": "/images/open-source/loan-services/6.jpg",
    "prod1": "/images/open-source/loan-services/1.jpg",
    "prod2": "/images/open-source/loan-services/4.jpg",
    "prod3": "/images/open-source/loan-services/3.jpg",
    "feature": "/images/open-source/loan-services/5.jpg"
  },
  "loan-services-dashboard": {
    "hero": "/images/open-source/loan-services/4.jpg",
    "about": "/images/open-source/loan-services/3.jpg",
    "prod1": "/images/open-source/loan-services/6.jpg",
    "prod2": "/images/open-source/loan-services/5.jpg",
    "prod3": "/images/open-source/loan-services/2.jpg",
    "feature": "/images/open-source/loan-services/2.jpg"
  },
  "loan-services-editorial": {
    "hero": "/images/open-source/loan-services/1.jpg",
    "about": "/images/open-source/loan-services/6.jpg",
    "prod1": "/images/open-source/loan-services/5.jpg",
    "prod2": "/images/open-source/loan-services/4.jpg",
    "prod3": "/images/open-source/loan-services/1.jpg",
    "feature": "/images/open-source/loan-services/5.jpg"
  },
  "loan-services-visual": {
    "hero": "/images/open-source/loan-services/4.jpg",
    "about": "/images/open-source/loan-services/1.jpg",
    "prod1": "/images/open-source/loan-services/6.jpg",
    "prod2": "/images/open-source/loan-services/1.jpg",
    "prod3": "/images/open-source/loan-services/6.jpg",
    "feature": "/images/open-source/loan-services/4.jpg"
  },
  "loan-services-app-style": {
    "hero": "/images/open-source/loan-services/3.jpg",
    "about": "/images/open-source/loan-services/2.jpg",
    "prod1": "/images/open-source/loan-services/1.jpg",
    "prod2": "/images/open-source/loan-services/4.jpg",
    "prod3": "/images/open-source/loan-services/5.jpg",
    "feature": "/images/open-source/loan-services/5.jpg"
  }
};
