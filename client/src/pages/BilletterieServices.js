import React from 'react';
import { Link } from 'react-router-dom';

const BilletterieServices = () => {
  const services = [
    {
      title: 'Billetterie Aérienne',
      icon: '✈️',
      description: 'Réservation de billets d\'avion pour toutes destinations et toutes compagnies aériennes. Tarifs compétitifs et disponibilités en temps réel.',
      features: [
        'Toutes destinations internationales',
        'Toutes compagnies aériennes',
        'Réservation en ligne ou en agence',
        'Tarifs négociés préférentiels'
      ]
    },
    {
      title: 'Assistance Visa',
      icon: '📋',
      description: 'Assistance complète pour l\'obtention de vos visas de voyage. Nous vous guidons dans toutes les démarches administratives.',
      features: [
        'Assistance dans les démarches',
        'Vérification des documents',
        'Suivi de votre dossier',
        'Conseils personnalisés'
      ]
    },
    {
      title: 'Assurance Voyage',
      icon: '🛡️',
      description: 'Protégez votre voyage avec nos assurances voyage complètes couvrant bagages et assistance médicale.',
      features: [
        'Assurance bagages',
        'Assistance médicale 24/7',
        'Rapatriement inclus'
      ]
    },
    {
      title: 'Location de Voiture',
      icon: '🚗',
      description: 'Location de véhicules pour vos déplacements locaux ou internationaux. Large choix de véhicules adaptés à vos besoins.',
      features: [
        'Location locale et internationale',
        'Tous types de véhicules',
        'Assurance incluse',
        'Livraison possible'
      ]
    },
    {
      title: 'Réservation Hôtels',
      icon: '🏨',
      description: 'Réservation d\'hôtels dans le monde entier. Des hôtels économiques aux établissements de luxe, nous trouvons l\'hébergement idéal.',
      features: [
        'Meilleur prix garanti',
        'Large sélection d\'hôtels',
        'Annulation flexible',
        'Conseils personnalisés'
      ]
    },
    {
      title: 'Transferts Aéroport',
      icon: '🚐',
      description: 'Service de transfert aéroport-hôtel et vice versa. Confort et ponctualité garantis pour le début et la fin de votre voyage.',
      features: [
        'Transferts privés ou partagés',
        'Véhicules confortables',
        'Réservation flexible'
      ]
    },
    {
      title: 'Tourisme Médical',
      icon: '🏥',
      description: 'Pour votre santé, nous mettons à votre disposition toute une chaine logistique à destination d\'un des pays partenaires (Cameroun, Inde, Tunisie, Turquie) ou d\'un pays de votre choix en fonction du résultat de diagnostic fait par nos experts médical.',
      features: [
        'Chaîne logistique complète',
        'Pays partenaires: Cameroun, Inde, Tunisie, Turquie',
        'Diagnostic par experts médicaux',
        'Accompagnement personnalisé'
      ]
    }
  ];

  const airlines = [
    'Ethiopian Airlines', 'Royal Air Maroc', 'Turkish Airlines', 'Air France',
    'Emirates', 'Qatar Airways', 'KLM', 'Brussels Airlines', 'Kenya Airways'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Billetterie & Services</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Votre partenaire complet pour tous vos besoins de voyage. Billets d'avion, visas,
            assurances et bien plus encore.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Nos Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow border border-gray-200">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="block w-full bg-primary hover:bg-primary-dark text-white text-center py-2 rounded-lg font-semibold transition-colors text-sm"
                >
                  En savoir plus
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Airlines Section */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-900">
            Compagnies Aériennes Partenaires
          </h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {airlines.map((airline, index) => (
              <div
                key={index}
                className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-200 text-gray-700 font-medium"
              >
                {airline}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Pourquoi Choisir ASFAR TRAVEL ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🎯</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Tarifs Compétitifs</h3>
              <p className="text-gray-600 text-sm">
                Les meilleurs prix du marché grâce à nos accords avec les compagnies aériennes
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">⚡</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Service Rapide</h3>
              <p className="text-gray-600 text-sm">
                Réservation et émission de billets en temps réel, délais optimisés
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🤝</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Conseil Personnalisé</h3>
              <p className="text-gray-600 text-sm">
                Un conseiller dédié pour vous accompagner dans tous vos projets de voyage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Besoin d'un service de voyage ?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Contactez-nous dès aujourd'hui pour bénéficier de nos services et tarifs préférentiels
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Faire une demande
            </Link>
            <a
              href={`https://wa.me/237694033069`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={`tel:+237694033069`}
              className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Appeler
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BilletterieServices;
