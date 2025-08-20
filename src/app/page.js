'use client';

import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import { AcademicCapIcon, CheckCircleIcon, CheckIcon, GiftIcon, ScaleIcon, SparklesIcon, TruckIcon } from '@heroicons/react/24/solid';
import Footer from './components/Footer';

export default function Home() {
  const benefits = [
    { name: 'Owo Isowo', icon: <ScaleIcon className="h-8 w-8 text-complementary-500" /> },
    { name: 'Youth Skilled/Unskilled', icon: <SparklesIcon className="h-8 w-8 text-complementary-500" /> },
    { name: 'Owo Arugbo', icon: <GiftIcon className="h-8 w-8 text-complementary-500" /> },
    { name: 'Agric Implements', icon: <TruckIcon className="h-8 w-8 text-complementary-500" /> },
    { name: 'Fertilizers', icon: <SparklesIcon className="h-8 w-8 text-complementary-500" /> },
    { name: 'Scholarship', icon: <AcademicCapIcon className="h-8 w-8 text-complementary-500" /> },
    { name: 'Student Aid/Loan', icon: <ScaleIcon className="h-8 w-8 text-complementary-500" /> },
    { name: 'Transporter', icon: <TruckIcon className="h-8 w-8 text-complementary-500" /> },
    { name: 'Other Palliatives', icon: <GiftIcon className="h-8 w-8 text-complementary-500" /> },
  ];

  return (
    <>
      <Navbar />
      <section className="hero min-h-screen flex items-center justify-center bg-primary-50">
      <motion.div 
        className="hero-content text-center max-w-4xl px-4"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h2 
          className="text-5xl font-bold text-primary-900 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Kwara Citizens Empowerment Module
        </motion.h2>
        <motion.p 
          className="text-xl text-neutral-600 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Join the government&apos;s initiative by registering your details to access benefits and resources tailored to support the people of Kwara. Together, we are building a stronger community for all.
        </motion.p>
        <motion.a
          href="/register"
          className="cta-button inline-block bg-complementary-500 text-neutral-50 px-8 py-4 rounded-lg text-lg font-semibold shadow-lg hover:bg-complementary-600 transition-colors"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Register Now
        </motion.a>
      </motion.div>
    </section>

    {/* Value Proposition Section */}
    <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary-900 mb-8">
              Get Started by Filling Out the Form
            </h2>
            <p className="text-xl text-neutral-600 mb-12">
              To benefit from government programs designed to uplift Kwara indigenes, simply fill out the form with the following details:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start">
                <CheckIcon className="h-6 w-6 text-complementary-500 flex-shrink-0" />
                <p className="ml-3 text-lg text-neutral-700">
                  Name, phone number, age, gender, and occupation
                </p>
              </div>
              <div className="flex items-start">
                <CheckIcon className="h-6 w-6 text-complementary-500 flex-shrink-0" />
                <p className="ml-3 text-lg text-neutral-700">
                  Local government, ward, and community
                </p>
              </div>
              <div className="flex items-start">
                <CheckIcon className="h-6 w-6 text-complementary-500 flex-shrink-0" />
                <p className="ml-3 text-lg text-neutral-700">
                  BVN, NIN, VIN, bank name, and account number
                </p>
              </div>
            </motion.div>

            {/* Right Column */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold text-primary-900">
                Your information will be securely stored and used to:
              </h3>
              <div className="flex items-start">
                <CheckIcon className="h-6 w-6 text-complementary-500 flex-shrink-0" />
                <p className="ml-3 text-lg text-neutral-700">
                  Ensure you are considered for targeted government benefits
                </p>
              </div>
              <div className="flex items-start">
                <CheckIcon className="h-6 w-6 text-complementary-500 flex-shrink-0" />
                <p className="ml-3 text-lg text-neutral-700">
                  Prevent multiple registrations with a unique ID linked to your NIN or BVN
                </p>
              </div>
              <div className="flex items-start">
                <CheckIcon className="h-6 w-6 text-complementary-500 flex-shrink-0" />
                <p className="ml-3 text-lg text-neutral-700">
                  Allow the government to efficiently deliver services and resources to your local community
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section className="py-20 bg-primary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary-900 mb-8">
              Eligibility for Government Benefits
            </h2>
            <p className="text-xl text-neutral-600 mb-12">
              To qualify for government programs, you must meet the following criteria:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Requirement 1 */}
            <motion.div 
              className="bg-white p-8 rounded-lg shadow-md text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <CheckCircleIcon className="h-12 w-12 text-complementary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary-900 mb-4">
                Kwara State Origin
              </h3>
              <p className="text-neutral-700">
                Must be of Kwara State origin to qualify for state-specific benefits.
              </p>
            </motion.div>

            {/* Requirement 2 */}
            <motion.div 
              className="bg-white p-8 rounded-lg shadow-md text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <CheckCircleIcon className="h-12 w-12 text-complementary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary-900 mb-4">
                Age Requirement
              </h3>
              <p className="text-neutral-700">
                Applicants must be at least 18 years old to participate.
              </p>
            </motion.div>

            {/* Requirement 3 */}
            <motion.div 
              className="bg-white p-8 rounded-lg shadow-md text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <CheckCircleIcon className="h-12 w-12 text-complementary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-primary-900 mb-4">
                Voter Registration
              </h3>
              <p className="text-neutral-700">
                Must be fully registered to vote with a valid voters&apos;s card.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary-900 mb-8">
              Available Government Benefits
            </h2>
            <p className="text-xl text-neutral-600 mb-12">
              Explore the various programs designed to support the people of Kwara State.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div 
                key={benefit.name}
                className="bg-white p-6 rounded-lg shadow-md text-center flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-primary-900">
                  {benefit.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
<section className="py-20 bg-complementary-500">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold text-primary-900 mb-6">
        Ready to Register?
      </h2>
      <p className="text-xl text-primary-800 mb-8">
        Join thousands of Kwara indigenes benefiting from government programs. Register now to secure your access to resources and support.
      </p>
      <motion.a
        href="/register"
        className="inline-block bg-primary-900 text-neutral-50 px-8 py-4 rounded-lg text-lg font-semibold shadow-lg hover:bg-primary-800 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Register Now
      </motion.a>
    </motion.div>
  </div>
</section>

      {/* Footer */}
      <Footer />
    </>
  );
}