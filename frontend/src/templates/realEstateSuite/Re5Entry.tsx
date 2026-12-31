import React from 'react';
import { TemplateDocument } from '../../types/template';
import { RE5_CONFIGS } from './reData';
import { ReSuiteTemplate } from './ReSuiteTemplate';

export const Re5Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = RE5_CONFIGS[doc.id];
  if (!cfg) {
    return (
      <div style={{ padding: 32, textAlign: 'center', fontFamily: 'sans-serif' }}>
        Real Estate template configuration not found for "{doc.id}".
      </div>
    );
  }
  return <ReSuiteTemplate doc={doc} config={cfg} />;
};
