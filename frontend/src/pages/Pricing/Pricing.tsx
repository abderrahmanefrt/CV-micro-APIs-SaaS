import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Check, Zap, ArrowRight, Crown, Sparkles } from 'lucide-react';
import './Pricing.css';

const plans = [
  {
    name: 'Starter',
    price: 'Gratuit',
    priceDetail: 'pour commencer',
    description: 'Parfait pour tester et explorer nos APIs.',
    color: 'basic',
    features: [
      '100 crédits inclus',
      '3 APIs disponibles',
      'Clé API unique',
      'Dashboard de suivi',
      'Support communautaire',
    ],
    cta: 'Commencer gratuitement',
    popular: false,
  },
  {
    name: 'Pro',
    price: '29€',
    priceDetail: '/ mois',
    description: 'Pour les développeurs et les petites équipes.',
    color: 'pro',
    features: [
      '5 000 crédits / mois',
      '3 APIs disponibles',
      'Priorité de traitement',
      'Support prioritaire',
      'Statistiques avancées',
      'Webhooks',
    ],
    cta: 'Choisir Pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Sur mesure',
    priceDetail: 'contactez-nous',
    description: 'Pour les entreprises avec des besoins spécifiques.',
    color: 'enterprise',
    features: [
      'Crédits illimités',
      'APIs personnalisées',
      'SLA garanti',
      'Support dédié 24/7',
      'Déploiement on-premise',
      'Intégration sur mesure',
    ],
    cta: 'Nous contacter',
    popular: false,
  },
];

export default function Pricing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="pricing-page">
      <div className="pricing-bg">
        <div className="pricing-glow" />
      </div>

      <div className="pricing-header">
        <div className="section-badge">
          <Crown size={14} />
          Tarifs
        </div>
        <h1>Des tarifs simples et <span className="gradient-text">transparents</span></h1>
        <p>
          Commencez gratuitement, évoluez selon vos besoins. Pas de frais cachés.
        </p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <div key={plan.name} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && (
              <div className="popular-badge">
                <Sparkles size={12} />
                Le plus populaire
              </div>
            )}

            <div className="pricing-card-header">
              <h3>{plan.name}</h3>
              <div className="pricing-price">
                <span className="price-amount">{plan.price}</span>
                <span className="price-detail">{plan.priceDetail}</span>
              </div>
              <p className="pricing-desc">{plan.description}</p>
            </div>

            <ul className="pricing-features">
              {plan.features.map((f, i) => (
                <li key={i}>
                  <Check size={16} className="check-icon" />
                  {f}
                </li>
              ))}
            </ul>

            <Link
              to={isAuthenticated ? '/dashboard' : '/register'}
              className={`pricing-cta ${plan.popular ? 'cta-primary' : 'cta-secondary'}`}
            >
              {plan.popular && <Zap size={16} />}
              {plan.cta}
              <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </div>

      <div className="pricing-faq">
        <h2>Questions fréquentes</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>Qu'est-ce qu'un crédit ?</h4>
            <p>Un crédit = un appel API. Chaque fois que vous envoyez une image à l'un de nos services, un crédit est déduit de votre solde.</p>
          </div>
          <div className="faq-item">
            <h4>Puis-je changer de plan ?</h4>
            <p>Oui, vous pouvez passer d'un plan à l'autre à tout moment. Le changement prend effet immédiatement.</p>
          </div>
          <div className="faq-item">
            <h4>Mes crédits expirent-ils ?</h4>
            <p>Les crédits du plan Starter n'expirent pas. Les crédits Pro sont renouvelés chaque mois.</p>
          </div>
          <div className="faq-item">
            <h4>Quels formats d'images sont supportés ?</h4>
            <p>Nous supportons PNG, JPG, JPEG et WEBP. La taille maximum est de 10 Mo par image.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
