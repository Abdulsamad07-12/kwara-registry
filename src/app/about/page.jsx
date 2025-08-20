'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center bg-primary-50">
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
            Empowering Kwara Citizens through Government Support
          </motion.h1>
          <motion.p
            className="text-xl text-neutral-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            This platform provides easy access to government programs and services.
          </motion.p>
        </motion.div>
      </section>

      {/* About Initiative Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Governor Image */}
            <motion.div
              className="relative h-96 rounded-lg overflow-hidden shadow-lg"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Image
                src="/images/governor.jpg"
                alt="Governor of Kwara State"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Initiative Details */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary-900">
                About the Initiative
              </h2>
              <p className="text-lg text-neutral-600">
                The Kwara State Government is committed to improving the lives of its citizens by providing access to various government programs and services. Managed by the Deputy Chief of Staff, this initiative helps indigenes of Kwara State benefit from state and federal programs through data collection and effective resource allocation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-primary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary-900 mb-6">
              How It Works
            </h2>
            <p className="text-xl text-neutral-600">
              Our platform simplifies the process for citizens to register and gain access to government benefits.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Fill the Form',
                description: 'Provide your name, phone number, BVN, NIN, and other details.',
              },
              {
                title: 'Generate Unique ID',
                description: 'Get a unique ID tied to your local government and ward.',
              },
              {
                title: 'Secure Data Storage',
                description: 'Your data is securely stored and accessible only by authorized personnel.',
              },
              {
                title: 'Timely Allocation',
                description: 'Benefits are allocated based on verified information.',
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                className="bg-white p-8 rounded-lg shadow-md text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl font-bold text-complementary-500 mb-4">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-primary-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-neutral-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary-900">
              Contact Us
            </h2>
            <p className="text-xl text-neutral-600">
              Reach out to us for any inquiries or support.
            </p>
            <div className="space-y-4">
              <p className="text-lg text-neutral-700">
                Email: support@kwara.gov.ng
              </p>
              <p className="text-lg text-neutral-700">
                Phone: +234 xxx xxx xxxx
              </p>
              <p className="text-lg text-neutral-700">
                Address: Government House, Ilorin, Kwara State
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}