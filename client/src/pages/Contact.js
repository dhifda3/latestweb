import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    request_type: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await axios.post('/api/contact/submit', formData);
      setSubmitStatus({ success: true, message: response.data.message });
      setFormData({ name: '', phone: '', email: '', request_type: '', message: '' });
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: error.response?.data?.message || 'Une erreur est survenue. Veuillez réessayer.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const agencies = [
    {
      city: 'Yaoundé',
      address: 'Hippodrome Face Direction Générale MTN',
      phone1: '+237 694 03 30 69',
      phone2: '+237 699 21 94 32',
      email: 'contact@asfartravel.cm',
      hours: 'Lun - Ven: 8h00 - 18h00\nSam: 9h00 - 16h00'
    },
    {
      city: 'Douala',
      address: 'Agence principale Douala',
      phone1: '+237 694 03 30 69',
      phone2: '',
      email: 'contact@asfartravel.cm',
      hours: 'Lun - Ven: 8h00 - 18h00\nSam: 9h00 - 16h00'
    },
    {
      city: 'Ngaoundéré',
      address: 'Agence Ngaoundéré',
      phone1: '+237 694 03 30 69',
      phone2: '',
      email: 'contact@asfartravel.cm',
      hours: 'Lun - Ven: 8h00 - 18h00\nSam: 9h00 - 16h00'
    }
  ];

  const whatsappNumber = '237694033069';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contactez-Nous</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Nous sommes là pour répondre à toutes vos questions et vous aider à organiser votre prochain voyage
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Envoyez-nous un message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="request_type" className="block text-sm font-medium text-gray-700 mb-1">
                    Type de demande *
                  </label>
                  <select
                    id="request_type"
                    name="request_type"
                    required
                    value={formData.request_type}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="hajj">Hajj</option>
                    <option value="umrah">Umrah</option>
                    <option value="tourist">Package touristique</option>
                    <option value="billets">Billetterie</option>
                    <option value="visa">Assistance visa</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  ></textarea>
                </div>
                {submitStatus && (
                  <div className={`p-4 rounded-lg ${submitStatus.success ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                    {submitStatus.message}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Envoi en cours...' : 'Envoyer le message'}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Informations de contact</h2>
              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900">📞 Téléphone</h3>
                  <a href="tel:+237694033069" className="text-primary hover:underline">
                    +237 694 03 30 69
                  </a>
                  <br />
                  <a href="tel:+237699219432" className="text-primary hover:underline">
                    +237 699 21 94 32
                  </a>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900">📧 Email</h3>
                  <a href="mailto:contact@asfartravel.cm" className="text-primary hover:underline">
                    contact@asfartravel.cm
                  </a>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900">💬 WhatsApp</h3>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Nous écrire sur WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="font-semibold text-lg mb-4 text-gray-900">Horaires d'ouverture</h3>
                <p className="text-gray-700 text-sm mb-1">Lundi - Vendredi: 8h00 - 18h00</p>
                <p className="text-gray-700 text-sm">Samedi: 9h00 - 16h00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agencies */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Nos Agences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {agencies.map((agency, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="font-bold text-xl mb-4 text-gray-900">{agency.city}</h3>
                <p className="text-gray-700 mb-4 text-sm">{agency.address}</p>
                <div className="space-y-2 mb-4 text-sm">
                  <p>
                    <strong>Tél:</strong>{' '}
                    <a href={`tel:${agency.phone1.replace(/\s/g, '')}`} className="text-primary hover:underline">
                      {agency.phone1}
                    </a>
                  </p>
                  {agency.phone2 && (
                    <p>
                      <strong>Tél:</strong>{' '}
                      <a href={`tel:${agency.phone2.replace(/\s/g, '')}`} className="text-primary hover:underline">
                        {agency.phone2}
                      </a>
                    </p>
                  )}
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${agency.email}`} className="text-primary hover:underline">
                      {agency.email}
                    </a>
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-gray-600 text-sm whitespace-pre-line">{agency.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-900">
            Localisation - Agence Yaoundé
          </h2>
          <div className="max-w-4xl mx-auto bg-gray-200 h-96 rounded-xl flex items-center justify-center">
            <div className="text-center text-gray-600">
              <p className="mb-2">🗺️ Carte Google Maps</p>
              <p className="text-sm">Hippodrome Face Direction Générale MTN, Yaoundé, Cameroun</p>
              <a
                href="https://www.google.com/maps/search/Hippodrome+Face+Direction+Générale+MTN+Yaoundé"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-primary hover:underline"
              >
                Voir sur Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
