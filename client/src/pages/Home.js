import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    // Fetch testimonials
    axios.get('/api/testimonials?featured=true')
      .then(res => setTestimonials(res.data.data || []))
      .catch(err => console.error('Error fetching testimonials:', err));

    // Fetch featured packages
    axios.get('/api/packages?featured=true')
      .then(res => setPackages(res.data.data || []))
      .catch(err => console.error('Error fetching packages:', err));
  }, []);

  const whatsappNumber = '237694033069';

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-primary-dark text-white py-20 md:py-32">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/hero-background.jpg)',
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary-dark/60"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Voyagez sans stress avec ASFAR TRAVEL
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              Agence de voyage accréditée IATA depuis 2014. Spécialiste des pèlerinages Hajj & Umrah
              et voyages touristiques au Cameroun.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold text-center transition-colors"
              >
                Demander un devis
              </Link>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold text-center transition-colors"
              >
                Nous écrire sur WhatsApp
              </a>
              <Link
                to="/hajj-umrah"
                className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold text-center transition-colors"
              >
                Réserver maintenant
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Nos Services Principaux
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link
              to="/hajj-umrah"
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="text-5xl mb-4">🕋</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">
                Hajj & Umrah
              </h3>
              <p className="text-gray-600">
                Packages complets pour vos pèlerinages avec accompagnement spirituel et logistique professionnelle.
              </p>
            </Link>

            <Link
              to="/voyages-packages"
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="text-5xl mb-4">✈️</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">
                Voyages & Packages
              </h3>
              <p className="text-gray-600">
                Découvrez nos packages touristiques vers le Maroc, l'Arabie Saoudite et d'autres destinations.
              </p>
            </Link>

            <Link
              to="/billetterie-services"
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="text-5xl mb-4">🎫</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">
                Billetterie & Services
              </h3>
              <p className="text-gray-600">
                Billets d'avion toutes destinations, assistance visa, assurance voyage et location de voiture.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Current Offers */}
      {packages.length > 0 && (
        <section className="py-12 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
              Offres en Cours
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.slice(0, 3).map((pkg) => (
                <div key={pkg.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div 
                    className="h-48 bg-cover bg-center"
                    style={{
                      backgroundImage: pkg.category === 'hajj' || pkg.category === 'umrah' 
                        ? 'url(/mecca-kaaba.jpg)' 
                        : pkg.destination?.toLowerCase().includes('maroc') 
                        ? 'url(/morocco-casablanca.jpg)'
                        : 'url(/travel-default.jpg)'
                    }}
                  ></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{pkg.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{pkg.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-accent font-bold text-lg">
                        À partir de {pkg.price_starting?.toLocaleString()} {pkg.price_currency}
                      </span>
                    </div>
                    <Link
                      to={`/${pkg.category === 'hajj' || pkg.category === 'umrah' ? 'hajj-umrah' : 'voyages-packages'}`}
                      className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-2 rounded-lg transition-colors"
                    >
                      Demander le programme détaillé
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trust Badges */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2014</div>
              <p className="text-gray-700">Années d'expérience</p>
            </div>
            <div className="hidden md:block w-px h-16 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">IATA</div>
              <p className="text-gray-700">Accréditation</p>
            </div>
            <div className="hidden md:block w-px h-16 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">1000+</div>
              <p className="text-gray-700">Clients satisfaits</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-12 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
              Témoignages de nos clients
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-gray-50 p-6 rounded-xl border border-gray-200"
                >
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400">⭐</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.testimonial_text}"</p>
                  <div className="text-sm">
                    <p className="font-semibold text-gray-900">{testimonial.customer_name}</p>
                    <p className="text-gray-600">{testimonial.customer_location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à partir en voyage ?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Contactez-nous dès aujourd'hui pour organiser votre prochain voyage
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Demander un devis gratuit
            </Link>
            <a
              href={`tel:+237694033069`}
              className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Appelez-nous
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
