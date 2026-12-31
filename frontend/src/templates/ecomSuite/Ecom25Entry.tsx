import React from 'react';
import { TemplateDocument } from '../../types/template';
import { BEAUTY_CONFIGS } from './ecomBeautyData';
import { EcomSuiteTemplate } from './EcomSuiteTemplate';
import { ELECTRONICS_CONFIGS } from './ecomElectronicsData';
import { FASHION_CONFIGS } from './ecomFashionData';
import { FURNITURE_CONFIGS } from './ecomFurnitureData';
import { GROCERY_CONFIGS } from './ecomGroceryData';
import { EcomTemplateConfig } from './ecomTypes';

export const ALL_ECOM25_CONFIGS: Record<string, EcomTemplateConfig> = {
  ...FASHION_CONFIGS,
  ...ELECTRONICS_CONFIGS,
  ...GROCERY_CONFIGS,
  ...FURNITURE_CONFIGS,
  ...BEAUTY_CONFIGS,
};

export const Ecom25Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const config = ALL_ECOM25_CONFIGS[doc.id];
  if (!config) {
    return (
      <div style={{ padding: 32, textAlign: 'center', fontFamily: 'sans-serif' }}>
        E-commerce template configuration not found for "{doc.id}".
      </div>
    );
  }
  return <EcomSuiteTemplate doc={doc} config={config} />;
};
