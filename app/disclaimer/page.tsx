import type { Metadata } from 'next';
import LegalPage from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Disclaimer | KC Dental Care',
  description:
    'Read the medical, dental and website information disclaimer for KC Dental Care.',
};

export default function Disclaimer() {
  return (
    <LegalPage
      title="Disclaimer"
      subtitle="Important information about the dental content and services described on this website."
      sections={[
        {
          title: 'General Information',
          content: [
            'The content on this website is provided for general informational and educational purposes. It is not intended to replace a professional dental examination, diagnosis or treatment.',
            'Although we aim to keep the information accurate and useful, we do not guarantee that it is complete, current or suitable for every individual.',
          ],
        },
        {
          title: 'No Online Diagnosis',
          content: [
            'Reading this website, viewing photographs or communicating through general website channels does not establish a diagnosis or treatment plan.',
            "Individual dental conditions can only be assessed by an appropriate dental professional after considering the patient's history and clinical findings.",
          ],
        },
        {
          title: 'Treatment Results',
          content: [
            'Dental treatment outcomes vary according to individual conditions, oral health, treatment complexity, patient response and aftercare.',
            'Any examples, images or descriptions of treatments are illustrative only and should not be understood as a promise or guarantee of a particular result.',
          ],
        },
        {
          title: 'Emergency Situations',
          content: [
            'This website and its contact channels are not emergency medical services and may not be monitored continuously.',
            'For severe pain, uncontrolled bleeding, significant facial swelling, breathing difficulty, serious injury or another urgent medical concern, seek immediate medical attention at the nearest appropriate emergency facility.',
          ],
        },
        {
          title: 'External Information',
          content: [
            'References or links to external websites, maps, reviews or third-party platforms are provided for convenience. KC Dental Care does not guarantee the accuracy or availability of third-party information.',
          ],
        },
        {
          title: 'Professional Relationship',
          content: [
            'A dentist-patient relationship is established through the appropriate consultation and acceptance of care, not merely by browsing this website or sending an enquiry.',
          ],
        },
        {
          title: 'Limitation',
          content: [
            'Nothing in this disclaimer is intended to exclude or restrict any duty of care, patient right or legal responsibility that cannot be excluded under applicable law.',
          ],
        },
        {
          title: 'Contact',
          content: [
            'For clinic-related enquiries, contact KC Dental Care at 093265 72053 or visit Shop No. 4, Plot 48, Mahir Corner, Taloja Phase 1 Road, Opposite Parsik Bank, Sector 11, Taloja Panchanand, Panvel, Maharashtra 410208.',
          ],
        },
      ]}
    />
  );
}
