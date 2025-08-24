import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import LazyImage from '../components/LazyImage';
import { SERVICES_DATA, TESTIMONIALS } from '../utils/constants';
import { Link } from 'react-router-dom';

/**
 * Home page component.
 * @returns {JSX.Element} The Home component.
 */
function Home() {
  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90"></div>
        <img
          src="/images/sandal_hero_bg.jpg" // Placeholder for a real image if available, otherwise use gradient
          alt="Background image of stylish sandals"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
          loading="lazy"
        />
        <div className="relative z-10 text-white px-4">
          <motion.h1
            className="text-4xl md:text-6xl font-bold leading-tight mb-4"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
          >
            Langkah Nyaman, Gaya Tak Terbatas
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            transition={{ delay: 0.3, ...heroVariants.transition }}
          >
            Temukan koleksi sandal terbaik yang memadukan kenyamanan, kualitas, dan desain modern untuk setiap momen Anda.
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={heroVariants}
            transition={{ delay: 0.6, ...heroVariants.transition }}
          >
            <Button variant="accent" size="lg" className="shadow-lg">
              <Link to="/gallery">Lihat Koleksi Kami</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 container mx-auto px-4">
        <SectionHeader
          title="Mengapa Memilih Toko Sendal?"
          subtitle="Kami berkomitmen untuk memberikan pengalaman terbaik dalam setiap pembelian sandal Anda."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="text-center flex flex-col items-center p-8">
                <div className="text-primary mb-4">
                  <service.icon size={48} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-lightText">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <SectionHeader
            title="Apa Kata Pelanggan Kami?"
            subtitle="Dengarkan pengalaman mereka yang telah merasakan kenyamanan dan kualitas sandal kami."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={itemVariants}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="p-6">
                  <p className="italic text-lightText mb-4">"{testimonial.quote}"</p>
                  <p className="font-semibold text-primary">- {testimonial.author}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Siap Melangkah dengan Gaya Baru?
          </motion.h2>
          <motion.p
            className="text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Jelajahi koleksi lengkap kami dan temukan sandal yang sempurna untuk Anda.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Button variant="accent" size="lg">
              <Link to="/contact">Hubungi Kami</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;