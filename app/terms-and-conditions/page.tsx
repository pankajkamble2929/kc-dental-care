import type { Metadata } from 'next';
import LegalPage from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms & Conditions | KC Dental Care',
  description:
    'Review the terms and conditions for using the KC Dental Care website and its information.',
};

export default function TermsAndConditions() {
  return (
    <LegalPage
      title="Terms & Conditions"
      subtitle="The terms that apply when you access or use the KC Dental Care website."
      sections={[
        {
          title: 'Acceptance of Terms',
          content: [
            'By accessing or using this website, you agree to these Terms & Conditions. If you do not agree, please discontinue use of the website.',
          ],
        },
        {
          title: 'Website Information',
          content: [
            'The information on this website is provided for general awareness about KC Dental Care, its services and clinic details. We make reasonable efforts to keep it accurate and updated but do not guarantee that all information is complete, current or error-free.',
            'Services, availability, treatment options and clinic timings may change without prior notice.',
          ],
        },
        {
          title: 'Appointments and Consultations',
          content: [
            'Website information, phone calls and WhatsApp messages do not constitute a confirmed appointment unless the clinic confirms the booking.',
            'Treatment recommendations, costs, duration and suitability can only be determined after an appropriate clinical assessment. An enquiry does not create a dentist-patient relationship by itself.',
          ],
        },
        {
          title: 'Medical and Dental Care',
          content: [
            'Every patient is different. Dental treatment depends on individual clinical findings, medical history and professional assessment.',
            'Patients are expected to provide accurate and relevant medical and dental information and follow the instructions explained by their treating dental professional.',
          ],
        },
        {
          title: 'Website Use',
          content: [
            'You agree not to misuse this website, attempt unauthorised access, interfere with its operation, introduce malicious code or use its content for unlawful purposes.',
            'We may restrict access to the website where necessary to protect its security or operation.',
          ],
        },
        {
          title: 'Intellectual Property',
          content: [
            'Unless otherwise stated, the website design, text, graphics, branding, photographs and other content are owned by or used with permission by KC Dental Care. They may not be copied, republished or commercially used without prior written permission, except where permitted by law.',
          ],
        },
        {
          title: 'Third-Party Services',
          content: [
            'Links, maps, messaging platforms and other third-party services are provided for convenience. Their availability, content, terms and privacy practices are governed by their respective providers.',
          ],
        },
        {
          title: 'Limitation of Liability',
          content: [
            'To the extent permitted by applicable law, KC Dental Care is not responsible for losses arising solely from temporary website unavailability, technical interruptions, third-party platform failures or reliance on general website information without professional consultation.',
            'Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited, including any applicable rights of patients or consumers.',
          ],
        },
        {
          title: 'Changes to These Terms',
          content: [
            'We may update these terms from time to time. Continued use of the website after changes are published indicates acceptance of the revised terms, to the extent permitted by law.',
          ],
        },
        {
          title: 'Governing Law',
          content: [
            'These terms are governed by the laws of India. Any dispute shall be subject to the jurisdiction of courts having lawful jurisdiction over the matter.',
          ],
        },
        {
          title: 'Contact',
          content: [
            'For questions about these terms, contact KC Dental Care at 093265 72053 or visit our clinic in Taloja Phase 1, Panvel, Maharashtra.',
          ],
        },
      ]}
    />
  );
}
