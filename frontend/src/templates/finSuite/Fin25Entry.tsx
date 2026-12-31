import React from 'react';
import { TemplateDocument } from '../../types/template';
import { ACCOUNTING_CONFIGS } from './finAccountingData';
import { BANK_CONFIGS } from './finBankData';
import { INSURANCE_CONFIGS } from './finInsuranceData';
import { INVESTMENT_CONFIGS } from './finInvestmentData';
import { LOAN_CONFIGS } from './finLoanData';
import { FinSuiteTemplate } from './FinSuiteTemplate';
import { FinTemplateConfig } from './finTypes';

export const ALL_FIN25_CONFIGS: Record<string, FinTemplateConfig> = {
  ...BANK_CONFIGS,
  ...INSURANCE_CONFIGS,
  ...INVESTMENT_CONFIGS,
  ...ACCOUNTING_CONFIGS,
  ...LOAN_CONFIGS,
};

export const Fin25Entry: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const config = ALL_FIN25_CONFIGS[doc.id];
  if (!config) {
    return (
      <div style={{ padding: 32, textAlign: 'center', fontFamily: 'sans-serif' }}>
        Finance template configuration not found for "{doc.id}".
      </div>
    );
  }
  return <FinSuiteTemplate doc={doc} config={config} />;
};
