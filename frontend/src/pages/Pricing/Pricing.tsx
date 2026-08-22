import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Check, Zap, ArrowRight, Crown, Star } from 'lucide-react';
import './Pricing.css';

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    priceDetail: 'to get started',
    description: 'Perfect for testing and exploring our APIs.',
    color: 'basic',
    features: [
      '100 credits included',
      '3 available APIs',
      'Unique API key',
      'Usage dashboard',
      'Community support',
    ],
    cta: 'Start for free',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    priceDetail: '/ month',
    description: 'For developers and small teams.',
    color: 'pro',
    features: [
      '5,000 credits / month',
      '3 available APIs',
      'Priority processing',
      'Priority support',
      'Advanced statistics',
      'Webhooks',
    ],
    cta: 'Choose Pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    priceDetail: 'contact us',
    description: 'For organizations with specific needs.',
    color: 'enterprise',
    features: [
      'Unlimited credits',
      'Custom APIs',
      'Guaranteed SLA',
      '24/7 dedicated support',
      'On-premise deployment',
      'Custom integration',
    ],
    cta: 'Contact Us',
    popular: false,
  },
];

export default function Pricing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="pricing-page">
      <div className="pricing-bg">
      </div>

      <div className="pricing-header">
        <div className="section-badge">
          <Crown size={14} />
          Pricing
        </div>
        <h1>Simple and <span className="gradient-text">transparent</span> pricing</h1>
        <p>
          Start for free, scale as you grow. No hidden fees.
        </p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <div key={plan.name} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && (
              <div className="popular-badge">
                <Star size={12} fill="currentColor" />
                Most Popular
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
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h4>What is a credit?</h4>
            <p>One credit = one API call. Every time you send an image to one of our services, one credit is deducted from your balance.</p>
          </div>
          <div className="faq-item">
            <h4>Can I change my plan?</h4>
            <p>Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
          </div>
          <div className="faq-item">
            <h4>Do my credits expire?</h4>
            <p>Starter plan credits do not expire. Pro credits are renewed on a monthly basis.</p>
          </div>
          <div className="faq-item">
            <h4>What image formats are supported?</h4>
            <p>We support PNG, JPG, JPEG, and WEBP formats. The maximum size is 10 MB per image.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
