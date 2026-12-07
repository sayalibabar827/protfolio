import { certificationsData } from '../../data/portfolioData';
import { CertificateCard } from '../ui/CertificateCard';
import { SectionHeading } from '../ui/SectionHeading';

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={certificationsData.eyebrow}
          heading={certificationsData.heading}
          description={certificationsData.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.items.map((certificate, index) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
