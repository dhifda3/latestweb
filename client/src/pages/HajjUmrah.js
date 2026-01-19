import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const HajjUmrah = () => {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    axios.get('/api/packages')
      .then(res => {
        const allPkgs = res.data.data || [];
        setPackages(allPkgs.filter(p => p.category === 'hajj' || p.category === 'umrah'));
      })
      .catch(err => console.error('Error fetching packages:', err));
  }, []);

  const faqs = [
    {
      question: "Quels documents sont requis pour le pèlerinage ?",
      answer: "Vous aurez besoin d'un passeport valide (au moins 6 mois), d'un visa de pèlerinage, de certificats de vaccination requis, et de documents d'identité. Nous vous assistons dans toute la procédure."
    },
    {
      question: "Quels sont les délais pour réserver un package Hajj ou Umrah ?",
      answer: "Pour le Hajj, nous recommandons de réserver au moins 6 mois à l'avance. Pour l'Umrah, 2-3 mois à l'avance sont généralement suffisants. Contactez-nous pour connaître les disponibilités."
    },
    {
      question: "Qu'est-ce qui est inclus dans vos packages ?",
      answer: "Nos packages comprennent généralement le billet d'avion, l'hébergement près des lieux saints, le transport local, les repas, l'accompagnement spirituel par un guide certifié, et l'assistance tout au long du voyage."
    },
    {
      question: "Quelles sont les options de paiement ?",
      answer: "Nous acceptons les paiements en espèces, par virement bancaire, et par chèque. Des facilités de paiement échelonné peuvent être organisées pour le Hajj."
    }
  ];

  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Hajj & Umrah</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Organisez votre pèlerinage avec confiance. Packages complets avec accompagnement spirituel
            et logistique professionnelle depuis 2014.
          </p>
        </div>
      </section>

      {/* Services Explanation */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Nos Services de Pèlerinage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✈️</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Vols Compris</h3>
              <p className="text-gray-600 text-sm">Billets d'avion aller-retour inclus dans tous nos packages</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏨</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Hébergement</h3>
              <p className="text-gray-600 text-sm">Hôtels proches des lieux saints, classement 3-5 étoiles</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚗</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Transport</h3>
              <p className="text-gray-600 text-sm">Transport aérien et terrestre organisé pendant tout le séjour</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📖</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Accompagnement</h3>
              <p className="text-gray-600 text-sm">Guide spirituel certifié et assistance 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      {packages.length > 0 && (
        <section className="py-12 md:py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
              Nos Packages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <div key={pkg.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div 
                    className="h-48 bg-cover bg-center"
                    style={{
                      backgroundImage: 'url(/mecca-kaaba.jpg)'
                    }}
                  ></div>
                  <div className="p-6">
                    <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold mb-3">
                      {pkg.category === 'hajj' ? 'Hajj' : 'Umrah'}
                    </span>
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">{pkg.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{pkg.description}</p>
                    <div className="mb-4">
                      <p className="text-sm text-gray-700"><strong>Destination:</strong> {pkg.destination}</p>
                      <p className="text-sm text-gray-700"><strong>Durée:</strong> {pkg.duration}</p>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-accent font-bold text-xl">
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

      {/* FAQ Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Questions Fréquentes
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <span className="text-primary text-xl">
                    {openFaq === index ? '−' : '+'}
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 py-4 bg-white text-gray-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt pour votre pèlerinage ?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Contactez-nous pour discuter de vos besoins et recevoir un devis personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Demander un devis
            </Link>
            <a
              href={`https://wa.me/237694033069`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Nous écrire sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HajjUmrah;
