import { pricingPlans } from '../data/plans';

function PricingPlans() {
  return (
    <section id="plans">
      <h2>Membership Plans</h2>
      <p className="sub">No joining fee this month</p>
      <div className="grid">
        {pricingPlans.map((plan) => (
          <article
            key={plan.id}
            className={plan.popular ? 'plan hot' : 'plan'}
          >
            <h3>
              {plan.name}
              {plan.popular && ' ⭐ Popular'}
            </h3>
            <div className="price">
              ৳{plan.monthlyPrice.toLocaleString()}
              <span className="per">/mo</span>
            </div>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <button type="button" className="btn">
              Join Now
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PricingPlans;
