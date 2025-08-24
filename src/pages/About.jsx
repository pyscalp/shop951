import React from 'react';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import LazyImage from '../components/LazyImage';
import { TEAM_MEMBERS } from '../utils/constants';
import { motion } from 'framer-motion';
import { Users, Building, Globe } from 'lucide-react';

/**
 * About page component.
 * @returns {JSX.Element} The About component.
 */
function About() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <SectionHeader
        title="Tentang Toko Sendal"
        subtitle="Kisah kami dalam menghadirkan kenyamanan dan gaya di setiap langkah Anda."
      />

      {/* Company Story */}
      <section className="mb-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
        >
          <Card className="p-8">
            <h3 className="text-2xl font-semibold mb-4 text-primary">Kisah Kami</h3>
            <p className="text-lightText leading-relaxed mb-4">
              Toko Sendal didirikan pada tahun 2020 dengan visi sederhana: menyediakan sandal berkualitas tinggi yang tidak hanya nyaman tetapi juga stylish. Berawal dari kecintaan terhadap alas kaki yang fungsional dan modis, kami memulai perjalanan ini dengan fokus pada detail, bahan terbaik, dan desain yang relevan dengan tren terkini.
            </p>
            <p className="text-lightText leading-relaxed">
              Sejak saat itu, kami telah tumbuh menjadi destinasi pilihan bagi mereka yang mencari sandal yang sempurna untuk setiap kesempatan, dari santai di rumah hingga petualangan di luar ruangan. Kami percaya bahwa setiap langkah harus terasa baik, dan itu dimulai dari alas kaki yang tepat.
            </p>
          </Card>
        </motion.div>
      </section>

      {/* Values & Mission */}
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <Card className="p-8 h-full">
              <h3 className="text-2xl font-semibold mb-4 text-primary flex items-center">
                <Building size={28} className="mr-3" /> Nilai-Nilai Kami
              </h3>
              <ul className="list-disc list-inside text-lightText space-y-2">
                <li>Kualitas Tanpa Kompromi: Setiap sandal dibuat dengan standar tertinggi.</li>
                <li>Inovasi Desain: Selalu menghadirkan tren terbaru dengan sentuhan unik.</li>
                <li>Kenyamanan Prioritas: Desain ergonomis untuk pengalaman pakai terbaik.</li>
                <li>Kepuasan Pelanggan: Fokus utama kami adalah senyum di wajah Anda.</li>
              </ul>
            </Card>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-8 h-full">
              <h3 className="text-2xl font-semibold mb-4 text-primary flex items-center">
                <Globe size={28} className="mr-3" /> Misi Kami
              </h3>
              <p className="text-lightText leading-relaxed">
                Misi kami adalah menjadi penyedia sandal terkemuka yang dikenal karena kualitas, kenyamanan, dan inovasi. Kami bertekad untuk memberdayakan setiap individu untuk melangkah dengan percaya diri dan gaya, sambil menjaga komitmen terhadap keberlanjutan dan tanggung jawab sosial. Kami ingin setiap pasang sandal dari Toko Sendal menjadi bagian dari cerita perjalanan Anda.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Our Team */}
      <section>
        <SectionHeader
          title="Tim Kami"
          subtitle="Kenali wajah-wajah di balik Toko Sendal yang berdedikasi untuk Anda."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
              transition={{ delay: index * 0.15 }}
            >
              <Card className="text-center p-6">
                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 border-4 border-primary">
                  <LazyImage src={member.image} alt={member.name} className="object-cover w-full h-full" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-1">{member.name}</h3>
                <p className="text-accent mb-3">{member.role}</p>
                <p className="text-lightText text-sm">{member.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;