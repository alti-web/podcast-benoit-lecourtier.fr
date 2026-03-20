export interface Review {
  name: string;
  sector: string;
  city: string;
  rating: number;
  text: string;
  detailed?: string;
}

export const reviews: Review[] = [
  {
    name: "Élodie M.",
    sector: "E-commerce mode",
    city: "Marseille",
    rating: 5,
    text: "Benoit a transformé la visibilité de ma boutique en ligne. En 4 mois, mon trafic organique a doublé et mes ventes ont suivi. Un vrai professionnel, pédagogue et transparent.",
    detailed: "Quand j'ai contacté Benoit via Lecourtier.net, mon site Shopify était invisible sur Google. Il a fait un audit complet, restructuré mes catégories, optimisé mes fiches produits et mis en place une stratégie de contenu. Les résultats ont été au-delà de mes attentes : +120% de trafic organique en 4 mois, et surtout des ventes qui ont suivi. Ce que j'apprécie le plus, c'est sa pédagogie. Il m'explique tout, je comprends ce qu'il fait et pourquoi. C'est rare dans ce milieu.",
  },
  {
    name: "Audrey L.",
    sector: "Cabinet d'avocats",
    city: "Toulon",
    rating: 5,
    text: "Excellent accompagnement SEO. Benoit comprend les enjeux spécifiques de chaque secteur. Notre cabinet apparaît maintenant en première page sur nos requêtes clés.",
    detailed: "Notre cabinet avait besoin de visibilité locale à Toulon. Benoit a pris le temps de comprendre notre secteur, nos contraintes déontologiques, et nos objectifs. Le travail sur notre fiche Google Business et le SEO local a été remarquable. Nous sommes passés de la 3ème page à la 1ère sur \"avocat Toulon\" et les demandes de rendez-vous via le site ont augmenté de 80%. Je recommande Lecourtier.net sans hésitation.",
  },
  {
    name: "Thomas R.",
    sector: "Agence immobilière",
    city: "Nice",
    rating: 5,
    text: "Benoit a su adapter sa stratégie à notre marché très concurrentiel. Résultats concrets et mesurables. Le meilleur investissement marketing qu'on ait fait.",
    detailed: "Le marché immobilier sur la Côte d'Azur est ultra-concurrentiel en ligne. Benoit a développé une stratégie SEO sur-mesure qui combine contenu local, optimisation technique et netlinking ciblé. En 6 mois, nous avons gagné des positions sur des dizaines de requêtes stratégiques. Le ROI est clairement positif. Benoit est aussi réactif et disponible, ce qui fait toute la différence.",
  },
  {
    name: "Sophie D.",
    sector: "Thérapeute holistique",
    city: "Aix-en-Provence",
    rating: 5,
    text: "Grâce à Benoit, j'ai enfin un site qui me ressemble ET qui attire des clients. Son approche est humaine et efficace. Je le recommande à tous les indépendants.",
    detailed: "En tant que thérapeute, le digital n'est pas mon domaine. Benoit a su me mettre en confiance et créer un site avec Astro qui est à la fois beau et performant. Il a optimisé mon référencement local et mon Google Business. Aujourd'hui, 60% de mes nouveaux clients me trouvent via Google. Son offre d'accompagnement gratuit pour les associations m'a aussi touchée — ça montre ses valeurs.",
  },
  {
    name: "Marc P.",
    sector: "Restaurant gastronomique",
    city: "Hyères",
    rating: 5,
    text: "Un consultant qui livre ce qu'il promet. Notre réservation en ligne a explosé depuis la refonte SEO. Merci Benoit !",
    detailed: "Notre restaurant avait un site vieillissant et mal référencé. Benoit a refait le site et l'a optimisé pour le SEO local. Les réservations en ligne ont augmenté de 150% en 3 mois. Il a aussi mis en place une stratégie d'avis Google qui nous a permis de passer de 4.2 à 4.7 étoiles. Très professionnel, je recommande Lecourtier.net.",
  },
  {
    name: "Julie B.",
    sector: "Formatrice en ligne",
    city: "Lyon",
    rating: 5,
    text: "Benoit m'a aidée à structurer mon contenu pour le SEO tout en gardant mon style. Résultat : +200% de trafic en 6 mois. Foncez !",
    detailed: "Je produisais beaucoup de contenu mais sans stratégie SEO. Benoit a restructuré mon blog, optimisé mes articles existants et mis en place un calendrier éditorial. Le résultat a été spectaculaire : mon trafic organique a triplé en 6 mois et mes inscriptions aux formations ont suivi. Ce que j'apprécie chez Benoit, c'est qu'il ne se contente pas d'optimiser : il m'a formée pour que je puisse continuer seule. Un vrai partenaire.",
  },
];
