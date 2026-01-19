import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">À Propos de Nous</h1>
          <p className="text-xl text-gray-100 max-w-3xl">
            Découvrez l'histoire d'ASFAR TRAVEL, votre partenaire de confiance pour tous vos voyages
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
              Depuis 2014
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                ASFAR TRAVEL a été fondée en 2014 avec une vision claire : rendre les voyages accessibles,
                sûrs et mémorables pour tous les Camerounais. Depuis nos débuts, nous nous sommes spécialisés
                dans l'organisation de pèlerinages Hajj et Umrah, répondant à un besoin spirituel profond
                au sein de notre communauté.
              </p>
              <p>
                Au fil des années, nous avons étendu nos services pour devenir une agence de voyage complète,
                offrant des packages touristiques, des services de billetterie, d'assistance visa et bien plus.
                Notre accréditation IATA témoigne de notre engagement envers l'excellence et la conformité
                aux standards internationaux de l'industrie du voyage.
              </p>
              <p>
                Aujourd'hui, ASFAR TRAVEL est reconnue comme l'une des agences de voyage les plus fiables
                du Cameroun, avec des milliers de clients satisfaits qui nous font confiance pour leurs
                projets de voyage les plus importants.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Notre Mission</h2>
              <p className="text-gray-700 mb-4">
                Offrir des services de voyage exceptionnels qui permettent à nos clients de découvrir
                le monde en toute tranquillité, tout en respectant leurs valeurs culturelles et spirituelles.
              </p>
              <p className="text-gray-700">
                Nous nous engageons à fournir un accompagnement personnalisé, des tarifs compétitifs,
                et une logistique irréprochable pour chaque voyage que nous organisons.
              </p>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Nos Valeurs</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary mr-3 font-bold">✓</span>
                  <span><strong>Intégrité :</strong> Transparence et honnêteté dans toutes nos relations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 font-bold">✓</span>
                  <span><strong>Excellence :</strong> Recherche constante de la qualité dans chaque service</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 font-bold">✓</span>
                  <span><strong>Respect :</strong> Respect des traditions et valeurs de nos clients</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 font-bold">✓</span>
                  <span><strong>Fiabilité :</strong> Un engagement ferme envers la satisfaction client</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Certifications & Accréditations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center bg-gray-50 p-8 rounded-xl">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="font-bold text-xl mb-2">Accréditation IATA</h3>
              <p className="text-gray-600 text-sm">
                Agence certifiée par l'Association Internationale du Transport Aérien
              </p>
            </div>
            <div className="text-center bg-gray-50 p-8 rounded-xl">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="font-bold text-xl mb-2">Expérience</h3>
              <p className="text-gray-600 text-sm">
                Plus de 10 ans d'expérience dans l'organisation de voyages et pèlerinages
              </p>
            </div>
            <div className="text-center bg-gray-50 p-8 rounded-xl">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="font-bold text-xl mb-2">Reconnaissance</h3>
              <p className="text-gray-600 text-sm">
                Partenariats avec les principales compagnies aériennes et prestataires
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Nos Agences au Cameroun
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-bold text-xl mb-3 text-gray-900">Yaoundé</h3>
              <p className="text-gray-700 mb-3 text-sm">
                Hippodrome Face Direction Générale MTN
              </p>
              <p className="text-gray-600 text-sm mb-2">
                <strong>Tél:</strong> +237 694 03 30 69
              </p>
              <p className="text-gray-600 text-sm">
                <strong>Tél:</strong> +237 699 21 94 32
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-bold text-xl mb-3 text-gray-900">Douala</h3>
              <p className="text-gray-700 mb-3 text-sm">
                Agence principale Douala
              </p>
              <p className="text-gray-600 text-sm">
                Contactez-nous pour plus d'informations
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-bold text-xl mb-3 text-gray-900">Ngaoundéré</h3>
              <p className="text-gray-700 mb-3 text-sm">
                Agence Ngaoundéré
              </p>
              <p className="text-gray-600 text-sm">
                Contactez-nous pour plus d'informations
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
