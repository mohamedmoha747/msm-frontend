import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    branch: 'Pattukkottai',
    date: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/appointments', formData);
      setMessageType('success');
      setMessage('✅ Appointment booked successfully!');
      setFormData({ name: '', phone: '', email: '', branch: 'Pattukkottai', date: '', message: '' });
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      setMessageType('error');
      setMessage('❌ Error booking appointment. Please try again.');
      setTimeout(() => setMessage(''), 5000);
    }
    setLoading(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="appointment" className="py-16 md:py-20 lg:py-24 px-4 bg-accent-100 dark:bg-slate-900">
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-primary-600 dark:from-blue-400 dark:to-blue-300 bg-clip-text text-transparent">
            Book Appointment
          </h2>
          <div className="h-1 w-16 md:w-20 bg-gradient-to-r from-primary-500 to-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <motion.form
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 space-y-4 md:space-y-6"
        >
          <motion.div variants={itemVariants}>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 text-sm md:text-base">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border-2 border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg focus:outline-none focus:border-primary-500 dark:focus:border-primary-400 transition-colors text-sm md:text-base"
              required
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 text-sm md:text-base">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 border-2 border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg focus:outline-none focus:border-primary-500 dark:focus:border-primary-400 transition-colors text-sm md:text-base"
              required
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 text-sm md:text-base">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border-2 border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg focus:outline-none focus:border-primary-500 dark:focus:border-primary-400 transition-colors text-sm md:text-base"
              required
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 text-sm md:text-base">Select Branch *</label>
            <div className="space-y-2">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="branch"
                  value="Pattukkottai"
                  checked={formData.branch === 'Pattukkottai'}
                  onChange={handleChange}
                  className="w-4 h-4 text-primary-500 cursor-pointer"
                />
                <span className="text-gray-700 dark:text-gray-300 text-sm md:text-base">Pattukkottai - No. 95, S.R.V Complex, Nadimuthu Nagar</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="branch"
                  value="Adirampattinam"
                  checked={formData.branch === 'Adirampattinam'}
                  onChange={handleChange}
                  className="w-4 h-4 text-primary-500 cursor-pointer"
                />
                <span className="text-gray-700 dark:text-gray-300 text-sm md:text-base">Adirampattinam - No. 25B/70, Old Post Office Road</span>
              </label>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 text-sm md:text-base">Appointment Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full p-3 border-2 border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg focus:outline-none focus:border-primary-500 dark:focus:border-primary-400 transition-colors text-sm md:text-base"
              required
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-2 text-sm md:text-base">Message</label>
            <textarea
              name="message"
               placeholder="Tell us your problem (tooth pain, cleaning, braces, or any other concern)"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              className="w-full p-3 border-2 border-gray-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg focus:outline-none focus:border-primary-500 dark:focus:border-primary-400 transition-colors resize-none text-sm md:text-base"
              required
            ></textarea>
          </motion.div>

          <motion.button
            variants={itemVariants}
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="w-full bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/50 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
          >
            {loading ? '⏳ Booking...' : '📅 Book Appointment'}
          </motion.button>

          {message && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-lg text-center font-semibold ${
                messageType === 'success'
                  ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300'
                  : 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300'
              }`}
            >
              {message}
            </motion.div>
          )}
        </motion.form>
      </div>
    </section>
  );
};

export default AppointmentForm;