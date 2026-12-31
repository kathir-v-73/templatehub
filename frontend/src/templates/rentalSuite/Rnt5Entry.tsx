import React from 'react';
import { TemplateDocument } from '../../types/template';
import { RNT5_CONFIGS } from './rntData';
import { RntSuiteTemplate } from './RntSuiteTemplate';

export const Rnt5Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = RNT5_CONFIGS[doc.id];
  if (!cfg) {
    return (
      <div style={{ padding: 32, textAlign: 'center', fontFamily: 'sans-serif' }}>
        Rental template configuration not found for "{doc.id}".
      </div>
    );
  }
  return <RntSuiteTemplate doc={doc} config={cfg} />;
};
