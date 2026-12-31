import React from 'react';
import { TemplateDocument } from '../../types/template';
import { CATERING5_CONFIGS } from './cateringData';
import { CateringSuiteTemplate } from './CateringSuiteTemplate';
import { CateringTemplateId } from './cateringTypes';

export const Catering5Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = CATERING5_CONFIGS[doc.id as CateringTemplateId] ?? CATERING5_CONFIGS['catering-corporate'];
  return <CateringSuiteTemplate doc={doc} cfg={cfg} />;
};
