import { BaseLayoutId, CategoryConfig, DomainConfig, TemplateDocument } from '../types/template';
import { BASE_LAYOUTS } from './layouts';
import { getTemplateVariantIdentity } from './templateIdentities';
import { buildTemplateDocument } from '../engine/templateBuilder';

import { healthcareCategory } from './categories/healthcare';
import { educationCategory } from './categories/education';
import { financeCategory } from './categories/finance';
import { ecommerceCategory } from './categories/ecommerce';
import { realEstateCategory } from './categories/realEstate';
import { foodRestaurantCategory } from './categories/foodRestaurant';
import { travelCategory } from './categories/travel';
import { technologyCategory } from './categories/technology';
import { fitnessCategory } from './categories/fitness';
import { manufacturingCategory } from './categories/manufacturing';

export const CATEGORIES: CategoryConfig[] = [
  healthcareCategory,
  educationCategory,
  financeCategory,
  ecommerceCategory,
  realEstateCategory,
  foodRestaurantCategory,
  travelCategory,
  technologyCategory,
  fitnessCategory,
  manufacturingCategory,
];

export const ALL_DOMAINS: DomainConfig[] = CATEGORIES.flatMap((c) => c.domains);

export interface TemplateCatalogEntry {
  id: string;
  categoryId: string;
  categoryName: string;
  domainId: string;
  domainName: string;
  layoutId: BaseLayoutId;
  layoutName: string;
  brandName: string;
  tagline: string;
}

export const ALL_TEMPLATES_META: TemplateCatalogEntry[] = ALL_DOMAINS.flatMap((domain) => {
  const category = CATEGORIES.find((c) => c.id === domain.categoryId)!;
  return BASE_LAYOUTS.map((layout) => {
    const variant = getTemplateVariantIdentity(domain.id, layout.id);
    return {
      id: `${domain.id}-${layout.id}`,
      categoryId: category.id,
      categoryName: category.name,
      domainId: domain.id,
      domainName: domain.name,
      layoutId: layout.id,
      layoutName: layout.name,
      brandName: variant.brandName,
      tagline: variant.tagline,
    };
  });
});

export function getCategoryById(id: string): CategoryConfig | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getDomainById(id: string): DomainConfig | undefined {
  return ALL_DOMAINS.find((d) => d.id === id);
}

export function getTemplateDocument(templateId: string): TemplateDocument | null {
  for (const domain of ALL_DOMAINS) {
    for (const layout of BASE_LAYOUTS) {
      if (`${domain.id}-${layout.id}` === templateId) {
        return buildTemplateDocument(domain, layout.id);
      }
    }
  }
  return null;
}

export function getTemplatesForDomain(domainId: string): TemplateDocument[] {
  const domain = getDomainById(domainId);
  if (!domain) return [];
  return BASE_LAYOUTS.map((l) => buildTemplateDocument(domain, l.id));
}
