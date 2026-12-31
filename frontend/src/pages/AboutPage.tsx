import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe, Mail, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';

const A2_DOMAINS = [
  { num: '01', name: 'Data Analytics' },
  { num: '02', name: 'Data Visualization' },
  { num: '03', name: 'Power Platform' },
  { num: '04', name: 'Data Engineering' },
  { num: '05', name: 'Cloud Computing' },
  { num: '06', name: 'Agentic AI (Forward Deployed AI Engineering)' },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-14">
      {/* Organisation Intro */}
      <section className="space-y-5">
        <span className="inline-block px-3 py-1 rounded-full font-mono text-xs uppercase tracking-[0.2em] font-semibold bg-[#FF5F2E]/12 text-[#FF5F2E]">
          04 · Organisation
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#1B1934] dark:text-[#F6F3EC] leading-tight">
          About Artificial Augment Technologies
        </h1>
        <p className="text-lg text-[#5F5C72] dark:text-[#C9C6D8] leading-relaxed">
          Artificial Augment Technologies (<strong>A² Technologies</strong>) is an AI-based startup working across all verticals and operations. Our goal is to automate processes and make AI solutions simple and low-cost, so businesses — especially small and medium-scale companies — can solve their business problems effectively. We also build websites and applications, and support students, interns and colleges through industry and corporate training, workshops, bootcamps, final-year projects and internships.
        </p>
      </section>

      {/* Our 6 Domains */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1B1934] dark:text-[#F6F3EC]">
          Our Domains
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {A2_DOMAINS.map((d) => (
            <div
              key={d.num}
              className="p-5 rounded-2xl bg-[#1B1934] text-[#F6F3EC] border border-white/10 shadow-sm"
            >
              <div className="font-mono text-xs font-bold text-[#FF5F2E] mb-1.5">{d.num}</div>
              <div className="font-display font-bold text-base">{d.name}</div>
            </div>
          ))}
        </div>
        <p className="text-sm text-[#5F5C72] dark:text-[#C9C6D8]">
          Domain experts train, place and help build proofs of concept. <strong>40+ people placed in MNCs</strong> (EY, Infosys, TCS and product-based companies) at 6–20 LPA.
        </p>
      </section>

      {/* Offices & Registration */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1B1934] dark:text-[#F6F3EC]">
          Offices &amp; Registration
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-[#1B1934]/12 dark:border-white/10 bg-white dark:bg-[#141229] space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FF5F2E] font-semibold">
              <Building2 className="w-4 h-4" />
              <span>Main Office — Bengaluru</span>
            </div>
            <p className="text-sm text-[#1B1934] dark:text-[#F6F3EC] leading-relaxed">
              No. 6, 5th Main, 8th Block, Mallapareddy Layout, Koramangala 8th Block, Bengaluru 560095
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-[#1B1934]/12 dark:border-white/10 bg-white dark:bg-[#141229] space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FF5F2E] font-semibold">
              <Building2 className="w-4 h-4" />
              <span>Branch Office — Salem</span>
            </div>
            <p className="text-sm text-[#1B1934] dark:text-[#F6F3EC] leading-relaxed">
              No. 45, 1st Floor, Kalaimagal Street, near City Express Parcel Service, Swarnapuri, Salem 636016
            </p>
            <div className="pt-2 font-mono text-xs text-[#5F5C72] dark:text-[#C9C6D8]">
              UDYAM REGISTRATION: <strong className="text-[#1B1934] dark:text-white">UDYAM-TN-20-0255974</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="p-6 rounded-2xl border border-[#1B1934]/12 dark:border-white/10 bg-white dark:bg-[#141229] space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1B1934] dark:text-[#F6F3EC]">
          Contact A² Technologies
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2.5 text-[#1B1934] dark:text-[#F6F3EC]">
            <Phone className="w-4 h-4 text-[#FF5F2E]" />
            <span>+91 93443 52823</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#1B1934] dark:text-[#F6F3EC]">
            <Mail className="w-4 h-4 text-[#FF5F2E]" />
            <span>admin@artificialaugmenttechnologies.com</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#1B1934] dark:text-[#F6F3EC]">
            <Mail className="w-4 h-4 text-[#FF5F2E]" />
            <span>hr@artificialaugmenttechnologies.com</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#1B1934] dark:text-[#F6F3EC]">
            <Globe className="w-4 h-4 text-[#FF5F2E]" />
            <span>www.artificialaugmenttechnologies.com</span>
          </div>
        </div>
        <div className="pt-2 text-xs font-mono text-[#5F5C72] dark:text-[#C9C6D8]">
          Instagram: @artificialaugmenttech · LinkedIn: linkedin.com/company/artificialaugmenttech
        </div>
      </section>

      {/* Enquiry form (posts to the backend API) */}
      <section className="p-6 rounded-2xl border border-[#1B1934]/12 dark:border-white/10 bg-white dark:bg-[#141229] space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1B1934] dark:text-[#F6F3EC]">
          Send us an enquiry
        </h2>
        <ContactForm />
      </section>

      {/* CTA Banner */}
      <section className="p-8 rounded-2xl a2-gradient text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#C9C6D8]">
            A² TemplateHub · 50 Domains · 250 Templates
          </div>
          <h3 className="font-display text-2xl font-bold">Ready to customize your next website?</h3>
        </div>
        <Link
          to="/verticals"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F6F3EC] text-[#1B1934] hover:bg-white font-bold text-sm shrink-0"
        >
          <span>Browse Verticals</span>
          <ArrowRight className="w-4 h-4 text-[#FF5F2E]" />
        </Link>
      </section>
    </div>
  );
};
