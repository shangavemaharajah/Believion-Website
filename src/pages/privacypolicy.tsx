import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/components/ui/motion';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4 sm:px-6 lg:px-8 m-16   ">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
            PRIVACY POLICY
          </h1>
          <p className="text-lg text-gray-600">
            Last updated: January 2025
          </p>
        </motion.div>

        <div className="bg-white shadow-xl rounded-2xl p-6 md:p-8 space-y-8">
          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-700 mb-4">
              Believion ("we", "us", or "our") is committed to protecting your privacy and personal data. This Privacy Policy explains how we collect, use, process, and protect your information when you use our services.
            </p>
            <p className="text-gray-700">
              We comply with applicable Sri Lankan privacy laws and international standards including GDPR where applicable for our international clients.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Personal Information</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Name, email address, phone number, and business contact information</li>
              <li>Company information and business requirements</li>
              <li>Communication records and correspondence</li>
              <li>Payment and billing information</li>
            </ul>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Business Data for AI Processing</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Operational data required for automation implementation</li>
              <li>Process workflows and business logic information</li>
              <li>Historical data for AI model training and optimization</li>
              <li>Performance metrics and analytics data</li>
            </ul>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Technical Information</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>System logs and performance data</li>
              <li>Usage patterns and interaction data</li>
              <li>Device and browser information</li>
              <li>IP addresses and connection information</li>
            </ul>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">
              We use your information for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Service Delivery:</strong> To provide AI automation solutions and support services</li>
              <li><strong>AI Model Development:</strong> To train and improve AI algorithms for your specific needs</li>
              <li><strong>Performance Optimization:</strong> To monitor and enhance system performance</li>
              <li><strong>Communication:</strong> To provide updates, support, and service-related communications</li>
              <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulations</li>
              <li><strong>Business Operations:</strong> For billing, account management, and administrative purposes</li>
            </ul>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. AI Data Processing</h2>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Machine Learning and AI</h3>
            <p className="text-gray-700 mb-4">
              Our AI automation services involve machine learning algorithms that may process your business data to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Create custom AI models tailored to your business processes</li>
              <li>Automate routine tasks and decision-making processes</li>
              <li>Generate insights and predictive analytics</li>
              <li>Optimize operational efficiency and performance</li>
            </ul>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Data Anonymization</h3>
            <p className="text-gray-700">
              Where possible, we anonymize and aggregate data used for AI model improvement. Personal identifiers are removed or encrypted to protect individual privacy while maintaining the utility of the data for AI purposes.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Sharing and Third Parties</h2>
            <p className="text-gray-700 mb-4">
              We may share your information with:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li><strong>AI Technology Partners:</strong> Trusted third-party AI service providers (with appropriate data processing agreements)</li>
              <li><strong>Cloud Service Providers:</strong> Secure hosting and infrastructure partners</li>
              <li><strong>Professional Service Providers:</strong> Legal, accounting, and consulting firms</li>
              <li><strong>Regulatory Authorities:</strong> When required by law or legal process</li>
            </ul>
            <p className="text-gray-700">
              We do not sell or rent your personal information to third parties for marketing purposes.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Data Security</h2>
            <p className="text-gray-700 mb-4">
              We implement comprehensive security measures including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>End-to-end encryption for data transmission and storage</li>
              <li>Access controls and multi-factor authentication</li>
              <li>Regular security audits and penetration testing</li>
              <li>Secure development practices for AI systems</li>
              <li>Employee training on data protection and privacy</li>
              <li>Incident response and breach notification procedures</li>
            </ul>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Data Retention</h2>
            <p className="text-gray-700 mb-4">
              We retain your information for as long as necessary to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Provide ongoing AI automation services and support</li>
              <li>Comply with legal and regulatory requirements</li>
              <li>Resolve disputes and enforce agreements</li>
              <li>Maintain AI model performance and accuracy</li>
            </ul>
            <p className="text-gray-700">
              Personal data is typically retained for 7 years after service completion, unless longer retention is required by law or for legitimate business purposes.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Your Rights</h2>
            <p className="text-gray-700 mb-4">
              You have the following rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Access:</strong> Request copies of your personal information</li>
              <li><strong>Correction:</strong> Request correction of inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your information (subject to legal requirements)</li>
              <li><strong>Portability:</strong> Request transfer of your data to another service provider</li>
              <li><strong>Objection:</strong> Object to certain types of processing</li>
              <li><strong>Consent Withdrawal:</strong> Withdraw consent for specific processing activities</li>
            </ul>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. International Data Transfers</h2>
            <p className="text-gray-700 mb-4">
              As we operate globally with offices in Sri Lanka, Germany, and Canada, your information may be transferred and processed in different countries. We ensure appropriate safeguards are in place for international data transfers, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Adequacy decisions by relevant data protection authorities</li>
              <li>Standard contractual clauses</li>
              <li>Certification schemes and codes of conduct</li>
            </ul>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Information</h2>
            <p className="text-gray-700 mb-4">
              For privacy-related questions or to exercise your rights, contact us:
            </p>
            <ul className="text-gray-700 space-y-2">
              <li><strong>Email:</strong> info@believion.lk</li>
              <li><strong>Phone:</strong> +94 74 080 4612</li>
              <li><strong>Address:</strong> 331 Main road pandiruppu, Kalmunai 32300</li>
            </ul>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Changes to This Policy</h2>
            <p className="text-gray-700">
              We may update this Privacy Policy periodically to reflect changes in our practices, technology, or legal requirements. We will notify you of significant changes through email or prominent notice on our website.
            </p>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;