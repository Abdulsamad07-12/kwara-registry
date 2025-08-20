'use client';

import { motion } from 'framer-motion';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import Footer from '../components/Footer';

export default function SuccessPage() {
  return (
    <>
      <section className="min-h-screen flex items-center justify-center bg-primary-50">
        <motion.div 
          className="max-w-4xl text-center px-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Animated Checkmark */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="mb-8"
          >
            <CheckCircleIcon className="h-24 w-24 text-complementary-500 mx-auto" />
          </motion.div>

          <motion.h2
            className="text-4xl font-bold text-primary-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Registration Successful!
          </motion.h2>

          <motion.p
            className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Thank you for registering with the Kwara Citizens Empowerment Module. Your information has been securely stored.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Link
              href="/register"
              className="bg-primary-900 text-neutral-50 px-6 py-3 rounded-lg font-semibold hover:bg-primary-800 transition-colors"
            >
              Return Home
            </Link>
          </motion.div>
        </motion.div>
      </section>
      <Footer />
    </>
  );
}