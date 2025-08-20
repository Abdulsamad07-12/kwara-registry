'use client';

import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar'

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="min-h-[40vh] flex items-center justify-center bg-primary-50">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl font-bold text-primary-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Privacy Policy
          </motion.h1>
          <motion.p
            className="text-xl text-neutral-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Your privacy is important to us. This policy outlines how we collect, use, and protect your information.
          </motion.p>
        </motion.div>
      </section>

      {/* Privacy Content Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="prose prose-lg text-neutral-700"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary-900 mb-6">
              Introduction
            </h2>
            <p>
              The Kwara Citizens Empowerment Module ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform. By accessing or using our services, you agree to the terms of this Privacy Policy.
            </p>

            <h2 className="text-3xl font-bold text-primary-900 mt-12 mb-6">
              Information We Collect
            </h2>
            <p>
              We may collect the following types of information:
            </p>
            <ul>
              <li><strong>Personal Information:</strong> Name, phone number, age, gender, BVN, NIN, bank details, and occupation.</li>
              <li><strong>Location Information:</strong> Local government, ward, and community details.</li>
              <li><strong>Technical Information:</strong> IP address, browser type, device information, and usage data.</li>
            </ul>

            <h2 className="text-3xl font-bold text-primary-900 mt-12 mb-6">
              How We Use Your Information
            </h2>
            <p>
              We use the information we collect for the following purposes:
            </p>
            <ul>
              <li>To verify your identity and eligibility for government programs.</li>
              <li>To generate a unique identification code for your account.</li>
              <li>To communicate with you about your registration and benefits.</li>
              <li>To improve our platform and services.</li>
              <li>To comply with legal obligations and prevent fraud.</li>
            </ul>

            <h2 className="text-3xl font-bold text-primary-900 mt-12 mb-6">
              Data Security
            </h2>
            <p>
              We implement industry-standard security measures to protect your information, including encryption, access controls, and regular security audits. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-3xl font-bold text-primary-900 mt-12 mb-6">
              Data Sharing
            </h2>
            <p>
              We do not sell or rent your personal information to third parties. However, we may share your information in the following circumstances:
            </p>
            <ul>
              <li>With government agencies to verify your eligibility for programs.</li>
              <li>With service providers who assist us in operating our platform.</li>
              <li>When required by law or to protect our legal rights.</li>
            </ul>

            <h2 className="text-3xl font-bold text-primary-900 mt-12 mb-6">
              Your Rights
            </h2>
            <p>
              You have the following rights regarding your information:
            </p>
            <ul>
              <li><strong>Access:</strong> Request a copy of the information we hold about you.</li>
              <li><strong>Correction:</strong> Request corrections to inaccurate or incomplete information.</li>
              <li><strong>Deletion:</strong> Request deletion of your information, subject to legal requirements.</li>
              <li><strong>Opt-Out:</strong> Opt out of receiving communications from us.</li>
            </ul>

            <h2 className="text-3xl font-bold text-primary-900 mt-12 mb-6">
              Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page, and we will notify you of significant changes through email or platform notifications. Your continued use of our services after such changes constitutes your acceptance of the updated policy.
            </p>

            <h2 className="text-3xl font-bold text-primary-900 mt-12 mb-6">
              Contact Us
            </h2>
            <p>
              If you have any questions or concerns about this Privacy Policy, please contact us at:
            </p>
            <ul>
              <li>Email: support@kwara.gov.ng</li>
              <li>Phone: +234 xxx xxx xxxx</li>
              <li>Address: Government House, Ilorin, Kwara State</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}