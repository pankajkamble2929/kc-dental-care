import type { Metadata } from 'next';
import LegalPage from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy | KC Dental Care',
  description:
    'Read the privacy policy of KC Dental Care, Taloja Phase 1, explaining how website and contact information may be handled.',
};

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="How KC Dental Care handles information shared through this website and during communication with our clinic."
      sections={[
        {
          title: 'Information We Collect',
          content: [
            'When you contact us by phone, WhatsApp or other available communication channels, we may receive information such as your name, phone number, message and appointment enquiry details.',
            'If you visit our clinic, we may collect relevant personal, dental and health information required for consultation, treatment, clinical records, billing and follow-up care.',
            'Basic technical information may also be processed by our website hosting provider or other service providers when you visit this website.',
          ],
        },
        {
          title: 'How We Use Information',
          content: [
            'Information may be used to respond to enquiries, coordinate appointments, communicate with patients, provide dental care, maintain clinical records, process payments and meet applicable legal obligations.',
            'We do not intend to use personal information for unrelated marketing without an appropriate lawful basis or consent where required.',
          ],
        },
        {
          title: 'Health Information',
          content: [
            'Dental and medical information is treated as confidential and is accessed or used for legitimate clinical, administrative and legal purposes.',
            'Please avoid sharing detailed medical records, reports or other sensitive health information through public website channels or unsecured messages unless specifically requested through an appropriate channel.',
          ],
        },
        {
          title: 'Sharing of Information',
          content: [
            'We do not sell personal information. Information may be shared with authorised clinic personnel, service providers, healthcare professionals involved in your care, or authorities where required or permitted by applicable law.',
            'External services such as WhatsApp, Google Maps, website hosting and other linked platforms operate under their own privacy policies and terms. Their handling of information is not controlled by this website.',
          ],
        },
        {
          title: 'Data Security and Retention',
          content: [
            'We take reasonable steps appropriate to the nature of the information to protect it from unauthorised access, misuse, loss or disclosure.',
            'Information is retained only for as long as reasonably necessary for the purpose for which it was collected, including clinical recordkeeping, operational requirements and applicable legal obligations.',
            'No website or electronic communication method can be guaranteed to be completely secure.',
          ],
        },
        {
          title: 'Your Choices and Rights',
          content: [
            'You may contact the clinic to request access to, correction of or other action concerning your personal information, subject to applicable law, identity verification, clinical recordkeeping requirements and other lawful restrictions.',
            'Where processing is based on consent, you may withdraw that consent, subject to legal requirements and the consequences of withdrawal.',
          ],
        },
        {
          title: "Children's Information",
          content: [
            "Where information relating to a child is required for dental care or communication, it should be provided by a parent or lawful guardian. Applicable requirements for children's personal data will be followed.",
          ],
        },
        {
          title: 'Third-Party Links',
          content: [
            'This website may contain links or embedded content from third-party platforms. We are not responsible for the privacy practices, content or security of external websites.',
          ],
        },
        {
          title: 'Policy Updates',
          content: [
            'We may revise this Privacy Policy when our practices, services or applicable legal requirements change. The updated version will be published on this page with a revised date.',
          ],
        },
        {
          title: 'Contact Us',
          content: [
            'For privacy-related enquiries, contact KC Dental Care at 093265 72053 or visit Shop No. 4, Plot 48, Mahir Corner, Taloja Phase 1 Road, Opposite Parsik Bank, Sector 11, Taloja Panchanand, Panvel, Maharashtra 410208.',
          ],
        },
      ]}
    />
  );
}
