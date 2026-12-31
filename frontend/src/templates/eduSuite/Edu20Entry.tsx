import React from 'react';
import { TemplateDocument } from '../../types/template';
import { COACHING_CONFIGS } from './eduCoachingData';
import { COLLEGE_CONFIGS } from './eduCollegeData';
import { ONLINE_COURSE_CONFIGS } from './eduCoursesData';
import { PRESCHOOL_CONFIGS } from './eduPreschoolData';
import { EduSuiteTemplate } from './EduSuiteTemplate';
import { EduTemplateConfig } from './eduTypes';

export const ALL_EDU20_CONFIGS: Record<string, EduTemplateConfig> = {
  ...COLLEGE_CONFIGS,
  ...ONLINE_COURSE_CONFIGS,
  ...COACHING_CONFIGS,
  ...PRESCHOOL_CONFIGS,
};

export const Edu20Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const config = ALL_EDU20_CONFIGS[doc.id];
  if (!config) {
    return (
      <div style={{ padding: 32, textAlign: 'center', fontFamily: 'sans-serif' }}>
        Template configuration not found for "{doc.id}".
      </div>
    );
  }
  return <EduSuiteTemplate doc={doc} config={config} />;
};
