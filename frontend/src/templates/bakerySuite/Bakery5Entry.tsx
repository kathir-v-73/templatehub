import React from 'react';
import { TemplateDocument } from '../../types/template';
import { BAKERY5_CONFIGS } from './bakeryData';
import { BakerySuiteTemplate } from './BakerySuiteTemplate';
import { BakeryTemplateId } from './bakeryTypes';

export const Bakery5Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = BAKERY5_CONFIGS[doc.id as BakeryTemplateId] ?? BAKERY5_CONFIGS['bakery-corporate'];
  return <BakerySuiteTemplate doc={doc} cfg={cfg} />;
};
