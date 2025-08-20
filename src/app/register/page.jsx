"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    gender: "",
    occupation: "",
    lga: "",
    ward: "",
    community: "",
    bvn: "",
    nin: "",
    bankName: "",
    bankAccountNumber: "",
    education: "",
    governmentBenefit: "",
  });

  const [lgas, setLgas] = useState([]);
  const [wards, setWards] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isLoadingLgas, setIsLoadingLgas] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  // Clean phone number
  formData.phone = formData.phone.trim().replace(/\s+/g, "");

  // Retry function with exponential backoff
  const fetchWithRetry = async (url, maxRetries = 3, delay = 2000) => {
    for (let i = 0; i <= maxRetries; i++) {
      try {
        const response = await axios.get(url, {
          timeout: 30000, // 30 second timeout
        });
        return response;
      } catch (error) {
        console.log(`Attempt ${i + 1} failed for ${url}:`, error.message);

        if (i === maxRetries) {
          throw error;
        }

        // Wait before retrying (exponential backoff)
        const waitTime = delay * Math.pow(2, i);
        console.log(`Retrying in ${waitTime / 1000} seconds...`);
        await new Promise((resolve) => setTimeout(resolve, waitTime));
      }
    }
  };

  // Fetch LGAs with retry logic and loading states
  const fetchLgas = async () => {
    setIsLoadingLgas(true);
    setError("");

    try {
      setRetryCount((prev) => prev + 1);
      const response = await fetchWithRetry("/api/lgas", 3, 2000);
      setLgas(response.data);
      setRetryCount(0); // Reset on success
    } catch (err) {
      console.error("Failed to fetch LGAs after retries:", err);
      if (err.code === "ECONNABORTED") {
        setError("Server is starting up. Please wait a moment and try again.");
      } else if (err.response?.status >= 500) {
        setError("Server is waking up. This may take a moment...");
      } else {
        setError("Failed to load locations. Please refresh the page.");
      }
    } finally {
      setIsLoadingLgas(false);
    }
  };

  // Fetch LGAs on component mount
  useEffect(() => {
    fetchLgas();
  }, []);

  // Fetch Wards when LGA is selected
  useEffect(() => {
    if (formData.lga) {
      const fetchWards = async () => {
        try {
          const response = await fetchWithRetry(
            `/api/wards/${formData.lga}`,
            2,
            1000
          );
          setWards(response.data);
        } catch (err) {
          console.error("Failed to fetch wards:", err);
          setError("Failed to load wards. Please try selecting the LGA again.");
        }
      };

      fetchWards();
    } else {
      setWards([]);
    }
  }, [formData.lga]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: Number(value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await axios.post("/api/register", formData, {
        timeout: 60000, // 60 second timeout for registration
      });
      if (response.status === 201) {
        router.push("/success");
      }
    } catch (err) {
      console.error("Registration error:", err);
      if (err.code === "ECONNABORTED") {
        setError("Request timed out. Please try again.");
      } else {
        setError(
          err.response?.data?.message ||
            "Registration failed. Please try again."
        );
      }
    } finally {
      setIsSubmitting(false);
      console.log(formData);
    }
  };

  // Manual retry function for LGAs
  const handleRetryLgas = () => {
    fetchLgas();
  };

  return (
    <div className="min-h-screen bg-primary-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Form Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-primary-900 mb-4">
            Kwara State Citizen Registration
          </h1>
          <p className="text-xl text-neutral-600">
            Fill out the form below to register for government programs and
            benefits.
          </p>
        </motion.div>

        {/* Loading/Error State for Initial Load */}
        {isLoadingLgas && retryCount > 0 && (
          <motion.div
            className="bg-primary-50 border border-primary-200 rounded-lg p-6 mb-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex items-center justify-center mb-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
            <h3 className="text-lg font-semibold text-primary-800 mb-2">
              {retryCount === 1
                ? "Loading locations..."
                : "Server is waking up..."}
            </h3>
            <p className="text-primary-600">
              {retryCount === 1
                ? "Please wait while we load the location data."
                : `This may take a moment. Attempt ${retryCount} of 4...`}
            </p>
          </motion.div>
        )}

        {/* Error State with Retry Option */}
        {error && !isLoadingLgas && (
          <motion.div
            className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h3 className="text-lg font-semibold text-red-800 mb-2">
              Connection Issue
            </h3>
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={handleRetryLgas}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {/* Registration Form */}
        <motion.form
          className="bg-white p-8 rounded-lg shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          onSubmit={handleSubmit}
        >
          {/* Personal Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-primary-900 mb-6">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  placeholder="08012345678"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Age
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleNumberChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  placeholder="25"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Occupation
                </label>
                <input
                  type="text"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  placeholder="Teacher"
                  required
                />
              </div>
            </div>
          </div>

          {/* Location Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-primary-900 mb-6">
              Location Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Local Government Area (LGA)
                </label>
                <select
                  name="lga"
                  value={formData.lga}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  required
                  disabled={isLoadingLgas}
                >
                  <option value="">
                    {isLoadingLgas ? "Loading LGAs..." : "Select LGA"}
                  </option>
                  {lgas.map((lga) => (
                    <option key={lga} value={lga}>
                      {lga}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Ward
                </label>
                <select
                  name="ward"
                  value={formData.ward}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  required
                  disabled={!formData.lga}
                >
                  <option value="">Select Ward</option>
                  {wards.map((ward) => (
                    <option key={ward} value={ward}>
                      {ward}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Community
                </label>
                <input
                  type="text"
                  name="community"
                  value={formData.community}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  placeholder="Enter your community"
                  required
                />
              </div>
            </div>
          </div>

          {/* Identification Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-primary-900 mb-6">
              Identification Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  BVN
                </label>
                <input
                  type="text"
                  name="bvn"
                  value={formData.bvn}
                  onChange={handleChange}
                  maxLength={11}
                  minLength={11}
                  pattern="\d{11}"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  placeholder="12345678901"
                  required
                />
                <span className="text-red-500 text-sm mt-1 hidden peer-invalid:block">
                  BVN must be exactly 11 digits
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  NIN
                </label>
                <input
                  type="text"
                  name="nin"
                  value={formData.nin}
                  onChange={handleChange}
                  maxLength={11}
                  minLength={11}
                  pattern="\d{11}"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  placeholder="09876543210"
                  required
                />
                <span className="text-red-500 text-sm mt-1 hidden peer-invalid:block">
                  NIN must be exactly 11 digits
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Bank Name
                </label>
                <input
                  type="text"
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  placeholder="First Bank"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Bank Account Number
                </label>
                <input
                  type="text"
                  name="bankAccountNumber"
                  value={formData.bankAccountNumber}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  placeholder="1234567890"
                  required
                />
              </div>
            </div>
          </div>

          {/* Education Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-primary-900 mb-6">
              Education Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Education Level
                </label>
                <select
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  required
                >
                  <option value="">Select Education Level</option>
                  <option value="none">N/A</option>
                  <option value="primary">Primary</option>
                  <option value="arabic">Arabic</option>
                  <option value="adult">Adult Education</option>
                  <option value="ssc">SSC</option>
                  <option value="nce">NCE</option>
                  <option value="ond">OND</option>
                  <option value="hnd">HND</option>
                  <option value="bachelors">BACHELORS</option>
                  <option value="masters">MASTERS</option>
                  <option value="phd">PHD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Government Benefit Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-primary-900 mb-6">
              Government Benefit Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Government Benefit
                </label>
                <select
                  name="governmentBenefit"
                  value={formData.governmentBenefit}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-complementary-500 focus:border-complementary-500"
                  required
                >
                  <option value="">Select Government Benefit</option>
                  <option value="owo isowo">Owo isowo</option>
                  <option value="youth">Youth skilled/unskilled</option>
                  <option value="owo arugbo">Owo arugbo</option>
                  <option value="kwaraprenuership">Kwaraprenuership</option>
                  <option value="transporter">Transporter</option>
                  <optgroup label="Agric Benefits">
                    <option value="agric implements">Agric implements</option>
                    <option value="fertilizer">Fertilizer</option>
                  </optgroup>
                  <optgroup label="Student Benefits">
                    <option value="scholarship">Scholarship</option>
                    <option value="student aid">Student aid/loan</option>
                    <option value="bursary">Bursary</option>
                    <option value="school feeding">School Feeding</option>
                  </optgroup>
                  <optgroup label="Artisans">
                    <option value="plumber">Plumber</option>
                    <option value="electrician">Electrician</option>
                    <option value="mechanic">Mechanic</option>
                    <option value="bricklayer">Bricklayer</option>
                    <option value="tiler">Tiler</option>
                    <option value="furniture">Furniture Maker</option>
                    <option value="welder">Welder</option>
                    <option value="painter">Painter</option>
                    <option value="other">Other palliatives</option>
                  </optgroup>
                </select>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting || isLoadingLgas}
              className="bg-complementary-500 text-neutral-50 px-8 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-complementary-600 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Submit Registration"}
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
