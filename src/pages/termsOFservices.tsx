import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/components/ui/motion';

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4 sm:px-6 lg:px-8 m-16">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
            Terms & Conditions
          </h1>
          <p className="text-lg text-gray-600">
            Last updated: January 2025
          </p>
        </motion.div>

        <div className="bg-white shadow-xl rounded-2xl p-6 md:p-8 space-y-8 ">
          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-700 mb-4">
              These Terms and Conditions ("Terms") constitute a legally binding agreement between you and Believion ("Company", "we", "us", or "our").
            </p>
            <p className="text-gray-700">
              By accessing or using our services, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you may not use our services.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. AI Automation Services</h2>
            <p className="text-gray-700 mb-4">
              Believion provides solutions across multiple industries including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>AI-powered immigration services and document processing</li>
              <li>Custom software development and IT automation</li>
              <li>AI-driven marketing and branding solutions</li>
              <li>E-commerce and Amazon marketplace automation</li>
              <li>AI content creation and media production</li>
              <li>Intelligent travel and leisure services</li>
              <li>AI fashion and retail analytics</li>
              <li>Food industry AI solutions and intelligence</li>
            </ul>
            <p className="text-gray-700">
              All services are subject to availability and may be modified or discontinued at our discretion.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Service Level Agreements</h2>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Performance Guarantees</h3>
            <p className="text-gray-700 mb-4">
              We guarantee a 99% success rate for our AI automation implementations. If we fail to achieve the agreed-upon performance metrics within 90 days of project completion, you are entitled to a full refund as per our refund policy.
            </p>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Support and Maintenance</h3>
            <p className="text-gray-700">
              All AI systems include 12 months of complimentary support and maintenance. Extended support packages are available upon request.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Processing and AI</h2>
            <p className="text-gray-700 mb-4">
              Our AI automation services may process various types of data including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Business operational data for automation purposes</li>
              <li>Customer interaction data for AI model training</li>
              <li>Performance metrics and analytics data</li>
              <li>Industry-specific data as required for AI solutions</li>
            </ul>
            <p className="text-gray-700">
              All data processing activities comply with applicable Sri Lankan laws, including the Electronic Transactions Act No. 19 of 2006, and international standards where applicable.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Intellectual Property</h2>
            <p className="text-gray-700 mb-4">
              Custom AI models, algorithms, and automation systems developed specifically for your business remain your intellectual property upon full payment. However, we retain the right to use anonymized data and learnings to improve our general AI capabilities.
            </p>
            <p className="text-gray-700">
              Our proprietary frameworks, methodologies, and pre-existing intellectual property remain the exclusive property of Believion.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Payment Terms</h2>
            <p className="text-gray-700 mb-4">
              Payment terms are typically structured as follows:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>30% deposit upon project commencement</li>
              <li>40% upon milestone completion</li>
              <li>30% upon final delivery and acceptance</li>
            </ul>
            <p className="text-gray-700">
              All payments are due within 30 days of invoice date. Late payments may incur interest charges at the rate permitted under Sri Lankan law.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-700 mb-4">
              While we strive for excellence in our AI automation solutions, our liability is limited to the total amount paid for services. We are not liable for indirect, consequential, or punitive damages.
            </p>
            <p className="text-gray-700">
              AI systems may have inherent limitations and occasional inaccuracies. Clients are responsible for implementing appropriate oversight and validation processes.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Governing Law</h2>
            <p className="text-gray-700">
              These Terms are governed by the laws of the Democratic Socialist Republic of Sri Lanka. Any disputes arising from these Terms or our services shall be subject to the exclusive jurisdiction of the courts of Sri Lanka.
            </p>
          </motion.section>

          <motion.section className={fadeInUp}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Contact Information</h2>
            <p className="text-gray-700 mb-4">
              For questions regarding these Terms, please contact us at:
            </p>
            <ul className="text-gray-700 space-y-2">
              <li><strong>Email:</strong> info@believion.lk</li>
              <li><strong>Phone:</strong> +94 74 080 4612</li>
              <li><strong>Address:</strong> 331 Main road pandiruppu, Kalmunai 32300</li>
            </ul>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;