import React from 'react';
import { TemplateDocument } from '../../types/template';
import { ZestDashApp } from './ZestDashApp';

export const FdEntry: React.FC<{ doc: TemplateDocument }> = () => {
  return <ZestDashApp />;
};
