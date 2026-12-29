import React from 'react';
import { TemplateDocument } from '../../types/template';
import { BLD5_CONFIGS } from './bldData';
import { BldSuiteTemplate } from './BldSuiteTemplate';

export const Bld5Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = BLD5_CONFIGS[doc.id];
  if (!cfg) {
    return (
      <div style={{ padding: 32, textAlign: 'center', fontFamily: 'sans-serif' }}>
        Builder template configuration not found for "{doc.id}".
      </div>
    );
  }
  return <BldSuiteTemplate doc={doc} config={cfg} />;
};
