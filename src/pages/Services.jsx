import React from 'react';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { SERVICES_DATA, PRICING_PLANS } from '../utils/constants';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

/**
 * Services page component.
 * @returns {JSX.Element} The Services component.
 */
function Services() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <SectionHeader
        title="Layanan Kami"
        subtitle="Kami menawarkan lebih dari sekadar sandal. Kami memberikan pengalaman berbelanja yang tak terlupakan."
      />

      {/* Service Cards */}
      <section className="mb-16">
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
              <Card className="text-center flex flex-col items-center p-8 h-full">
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

      {/* Pricing Section */}
      <section className="mb-16 bg-gray-50 py-12 rounded-lg">
        <SectionHeader
          title="Pilihan Harga"
          subtitle="Temukan paket yang sesuai dengan kebutuhan dan anggaran Anda."
          className="mb-8"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={itemVariants}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="p-8 flex flex-col items-center text-center h-full">
                <h3 className="text-2xl font-bold text-primary mb-3">{plan.name}</h3>
                <p className="text-4xl font-extrabold text-secondary mb-6">{plan.price}</p>
                <ul className="text-lightText text-left space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <Check size={20} className="text-green-500 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={index === 1 ? 'primary' : 'outline'} className="mt-auto">
                  Pilih Paket Ini
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional Features Section */}
      <section>
        <SectionHeader
          title="Fitur Unggulan Lainnya"
          subtitle="Kami terus berinovasi untuk memberikan yang terbaik bagi pelanggan setia kami."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-primary mb-3">Garansi Kepuasan</h3>
              <p className="text-lightText">
                Kami menjamin kepuasan Anda. Jika ada masalah dengan produk kami, kami siap membantu Anda dengan proses pengembalian atau penukaran yang mudah.
              </p>
            </Card>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-primary mb-3">Dukungan Pelanggan 24/7</h3>
              <p className="text-lightText">
                Tim dukungan kami selalu siap sedia untuk menjawab pertanyaan Anda dan membantu Anda dalam setiap langkah proses pembelian.
              </p>
            </Card>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-primary mb-3">Program Loyalitas</h3>
              <p className="text-lightText">
                Dapatkan poin setiap pembelian dan tukarkan dengan diskon eksklusif atau hadiah menarik sebagai bentuk apresiasi kami.
              </p>
            </Card>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
            transition={{ delay: 0.6 }}
          >
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-primary mb-3">Kustomisasi (Opsional)</h3>
              <p className="text-lightText">
                Untuk beberapa model, kami menawarkan opsi kustomisasi agar sandal Anda benar-benar unik dan sesuai dengan gaya pribadi Anda.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Services;