import React from 'react';
import SectionHeader from '../components/SectionHeader';
import FormField from '../components/FormField';
import Button from '../components/Button';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SOCIAL_LINKS } from '../utils/constants';
import { motion } from 'framer-motion';

/**
 * Contact page component.
 * @returns {JSX.Element} The Contact component.
 */
function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form fields after submission
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <SectionHeader
        title="Hubungi Kami"
        subtitle="Kami senang mendengar dari Anda! Jangan ragu untuk menghubungi kami melalui formulir di bawah atau informasi kontak kami."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-primary mb-6">Kirim Pesan</h3>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormField
                label="Nama Lengkap"
                name="fullName"
                register={register}
                errors={errors}
                placeholder="Masukkan nama lengkap Anda"
                rules={{ required: 'Nama lengkap wajib diisi' }}
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                register={register}
                errors={errors}
                placeholder="Masukkan alamat email Anda"
                rules={{
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Alamat email tidak valid',
                  },
                }}
              />
              <FormField
                label="Subjek"
                name="subject"
                register={register}
                errors={errors}
                placeholder="Subjek pesan Anda"
                rules={{ required: 'Subjek wajib diisi' }}
              />
              <FormField
                label="Pesan Anda"
                name="message"
                type="textarea"
                register={register}
                errors={errors}
                placeholder="Tulis pesan Anda di sini..."
                rules={{ required: 'Pesan wajib diisi', minLength: { value: 10, message: 'Pesan minimal 10 karakter' } }}
              />
              <Button type="submit" variant="primary" size="lg" className="w-full mt-4">
                Kirim Pesan
              </Button>
            </form>
          </div>
        </motion.div>

        {/* Contact Info & Map */}
        <div className="flex flex-col space-y-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-primary mb-6">Informasi Kontak</h3>
              <div className="space-y-4 text-lightText">
                <div className="flex items-center">
                  <Mail size={24} className="text-accent mr-3" />
                  <span>info@tokosendal.com</span>
                </div>
                <div className="flex items-center">
                  <Phone size={24} className="text-accent mr-3" />
                  <span>+62 812-3456-7890</span>
                </div>
                <div className="flex items-start">
                  <MapPin size={24} className="text-accent mr-3 mt-1" />
                  <span>Jl. Sandal Jaya No. 123, Kota Nyaman, Provinsi Bahagia, 12345</span>
                </div>
              </div>

              <h4 className="text-xl font-semibold text-primary mt-8 mb-4">Ikuti Kami</h4>
              <div className="flex space-x-4">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-primary transition-colors duration-300"
                    aria-label={link.name}
                  >
                    <link.icon size={32} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-white p-8 rounded-lg shadow-md h-64 lg:h-full flex items-center justify-center">
              <p className="text-lightText text-center">
                Placeholder Peta Lokasi (misal: Google Maps iframe)
                <br />
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Lihat di Google Maps</a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Contact;