import React from 'react';
import { TemplateDocument } from '../../types/template';
import { CAFE5_CONFIGS } from './cafeData';
import { CafeSuiteTemplate } from './CafeSuiteTemplate';
import { CafeTemplateId } from './cafeTypes';

export const Cafe5Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = CAFE5_CONFIGS[doc.id as CafeTemplateId] ?? CAFE5_CONFIGS['cafe-corporate'];
  return <CafeSuiteTemplate doc={doc} cfg={cfg} />;
};
