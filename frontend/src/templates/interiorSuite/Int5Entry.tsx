import React from 'react';
import { TemplateDocument } from '../../types/template';
import { INT5_CONFIGS } from './intData';
import { IntSuiteTemplate } from './IntSuiteTemplate';

export const Int5Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = INT5_CONFIGS[doc.id];
  if (!cfg) {
    return (
      <div style={{ padding: 32, textAlign: 'center', fontFamily: 'sans-serif' }}>
        Interior Design template configuration not found for "{doc.id}".
      </div>
    );
  }
  return <IntSuiteTemplate doc={doc} config={cfg} />;
};
