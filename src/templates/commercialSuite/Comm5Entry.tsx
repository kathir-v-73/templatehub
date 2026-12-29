import React from 'react';
import { TemplateDocument } from '../../types/template';
import { COMM5_CONFIGS } from './commData';
import { CommSuiteTemplate } from './CommSuiteTemplate';
import { CommTemplateId } from './commTypes';

export const Comm5Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = COMM5_CONFIGS[doc.id as CommTemplateId] ?? COMM5_CONFIGS['commercial-space-corporate'];
  return <CommSuiteTemplate doc={doc} cfg={cfg} />;
};
