import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const VoyagesPackages = () => {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    axios.get('/api/packages?category=tourist')
      .then(res => setPackages(res.data.data || []))
      .catch(err => console.error('Error fetching packages:', err));
  }, []);

  const destinations = [
    {
      name: 'Maroc',
      description: 'Découvrez les merveilles du Maroc: Casablanca, Marrakech, Fès, Rabat',
      image: '/morocco-casablanca.jpg',
      startingPrice: '1 200 000 XAF'
    },
    {
      name: 'Arabie Saoudite',
      description: 'Voyage spirituel et culturel combinant Umrah et visites historiques',
      image: '/mecca-kaaba.jpg',
      startingPrice: '3 200 000 XAF'
    },
    {
      name: 'Dubai & Émirats',
      description: 'Expérience de luxe et modernité au cœur des Émirats Arabes Unis',
      image: '/dubai-burj-khalifa.jpg',
      startingPrice: '2 500 000 XAF'
    },
    {
      name: 'Turquie',
      description: 'Circuit historique et culturel à travers Istanbul et Cappadoce',
      image: '/turkey-istanbul.jpg',
      startingPrice: '1 800 000 XAF'
    },
    {
      name: 'France',
      description: 'Découvrez Paris, la Côte d\'Azur et les châteaux de la Loire',
      image: '/france-paris.jpg',
      startingPrice: '2 000 000 XAF'
    },
    {
      name: 'Égypte',
      description: 'Voyage dans l\'histoire: pyramides, Sphinx, croisière sur le Nil',
      image: '/egypt-pyramids.jpg',
      startingPrice: '1 500 000 XAF'
    }
  ];

  const travelTypes = [
    {
      type: 'Voyages de loisirs',
      icon: '🏖️',
      description: 'Packages tout compris pour vos vacances en famille ou entre amis'
    },
    {
      type: 'Voyages d\'affaires',
      icon: '💼',
      description: 'Solutions de voyage pour vos déplacements professionnels'
    },
    {
      type: 'Voyages médicaux',
      icon: '🏥',
      description: 'Organisation de voyages pour soins médicaux à l\'étranger'
    },
    {
      type: 'Voyages de groupe',
      icon: '👥',
      description: 'Tarifs préférentiels pour groupes, associations et organisations'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Voyages & Packages</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Découvrez nos packages touristiques vers les plus belles destinations du monde.
            Des circuits soigneusement conçus pour votre plaisir et votre confort.
          </p>
        </div>
      </section>

      {/* Travel Types */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Types de Voyages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {travelTypes.map((item, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{item.type}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Nos Destinations Populaires
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${dest.image})`
                  }}
                ></div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">{dest.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{dest.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-accent font-bold text-lg">
                      À partir de {dest.startingPrice}
                    </span>
                  </div>
                  <Link
                    to="/contact"
                    className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-3 rounded-lg font-semibold transition-colors"
                  >
                    Demander un devis
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Packages from DB */}
      {packages.length > 0 && (
        <section className="py-12 md:py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
              Packages Disponibles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <div key={pkg.id} className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div 
                    className="h-48 bg-cover bg-center"
                    style={{
                      backgroundImage: pkg.destination?.toLowerCase().includes('maroc') 
                        ? 'url(/morocco-casablanca.jpg)' 
                        : 'url(/travel-default.jpg)'
                    }}
                  ></div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{pkg.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{pkg.description}</p>
                    <div className="mb-4">
                      <p className="text-sm text-gray-700"><strong>Destination:</strong> {pkg.destination}</p>
                      <p className="text-sm text-gray-700"><strong>Durée:</strong> {pkg.duration}</p>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-accent font-bold text-lg">
                        À partir de {pkg.price_starting?.toLocaleString()} {pkg.price_currency}
                      </span>
                    </div>
                    <Link
                      to="/contact"
                      className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-3 rounded-lg font-semibold transition-colors"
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

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Un voyage sur mesure pour vous ?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Contactez-nous pour créer un package personnalisé selon vos besoins et votre budget
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Demander un devis personnalisé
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

export default VoyagesPackages;
