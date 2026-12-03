"use client";

import { useLanguage } from "@/app/i18n/LanguageContext";

export default function DeliveryPage() {
  const { t } = useLanguage();

  return (
    <section className="section-glow overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="max-w-[820px] mx-auto px-5 sm:px-6 relative z-10">
        <div className="mb-6">
          <h1 className="text-[36px] lg:text-[44px] leading-tight font-medium">
            {t.legal.deliveryTitle}
          </h1>
        </div>

        <article className="detail-post">
          <h2>1. Purpose</h2>
          <p>
            These Terms of Delivery ("Terms") describe how AI agent services,
            software, integrations, consulting, and related deliverables are
            provided by Agentcollab AI ("Company", "we", "our", or "us") to
            customers ("Customer", "you", or "your").
          </p>
          <p>
            By purchasing, subscribing to, or using our services, you
            acknowledge and agree to these delivery terms.
          </p>
          <h2>2. Scope of Services</h2>
          <p>Agentcollab AI provides services that may include:</p>
          <ul>
            <li>AI Agent development and deployment</li>
            <li>Custom AI workflow automation</li>
            <li>Chatbot implementation</li>
            <li>Knowledge base integration</li>
            <li>CRM, ERP, and third-party system integrations</li>
            <li>AI consulting and strategy services</li>
            <li>Training and onboarding</li>
            <li>Maintenance and support services</li>
            <li>Subscription-based AI software services</li>
          </ul>
          <p>
            The exact scope of deliverables will be defined in the applicable
            proposal, quotation, statement of work (SOW), subscription plan, or
            service agreement.
          </p>
          <h2>3. Delivery Process</h2>
          <h3>Step 1 – Discovery & Requirements</h3>
          <p>
            We collect business requirements, objectives, workflows, technical
            specifications, and other necessary information.
          </p>
          <p>
            The Customer agrees to provide accurate and complete information
            required for project execution.
          </p>
          <h3>Step 2 – Solution Design</h3>
          <p>
            We design the AI solution architecture, workflows, integrations,
            prompts, automations, and deployment approach.
          </p>
          <h3>Step 3 – Development & Configuration</h3>
          <p>
            Our team develops, configures, trains, and tests the agreed AI agent
            solution.
          </p>
          <h3>Step 4 – Review & Testing</h3>
          <p>
            The Customer may be provided access to review, test, and validate
            the delivered solution.
          </p>
          <h3>Step 5 – Deployment</h3>
          <p>
            Upon approval, the solution may be deployed to production
            environments specified by the Customer.
          </p>
          <h3>Step 6 – Support & Optimization</h3>
          <p>
            Where included in the purchased plan, we provide support,
            monitoring, updates, and optimization services.
          </p>
          <h2>4. Delivery Timeline</h2>
          <p>
            Estimated delivery timelines are provided for planning purposes
            only.
          </p>
          <p>Delivery schedules may be affected by:</p>
          <ul>
            <li>Delayed customer feedback</li>
            <li>Changes in project scope</li>
            <li>Third-party service limitations</li>
            <li>Integration complexity</li>
            <li>Infrastructure availability</li>
            <li>Regulatory or compliance requirements</li>
            <li>Force majeure events</li>
          </ul>
          <p>
            Any timeline communicated by us shall be considered an estimate
            unless otherwise explicitly agreed in writing.
          </p>
          <h2>5. Customer Responsibilities</h2>
          <p>The Customer agrees to:</p>
          <ul>
            <li>
              Provide timely access to systems, APIs, accounts, and
              documentation.
            </li>
            <li>
              Respond to requests for information in a reasonable timeframe.
            </li>
            <li>Designate an authorized project contact.</li>
            <li>Review deliverables promptly.</li>
            <li>Ensure lawful use of all provided data and systems.</li>
          </ul>
          <p>
            Delays caused by the Customer may result in corresponding
            adjustments to delivery schedules.
          </p>
          <h2>6. Acceptance of Deliverables</h2>
          <p>A deliverable shall be considered accepted when:</p>
          <ul>
            <li>The Customer provides written approval.</li>
            <li>The Customer begins production use of the deliverable.</li>
            <li>
              No material issues are reported within seven (7) business days
              after delivery.
            </li>
          </ul>
          <p>
            Minor cosmetic issues or non-material defects do not constitute
            grounds for rejection.
          </p>
          <h2>7. Revisions and Change Requests</h2>
          <p>
            Reasonable revisions may be included where specified in the
            applicable service agreement.
          </p>
          <p>
            Requests that introduce new features, additional integrations,
            expanded workflows, increased usage requirements, or significant
            design changes may be treated as change requests and may incur
            additional fees and delivery time.
          </p>
          <h2>8. Third-Party Services</h2>
          <p>
            Our solutions may rely on third-party providers, including but not
            limited to:
          </p>
          <ul>
            <li>Large Language Model providers</li>
            <li>Cloud hosting providers</li>
            <li>Messaging platforms</li>
            <li>CRM systems</li>
            <li>Productivity software</li>
            <li>Communication platforms</li>
          </ul>
          <p>
            We are not responsible for third-party outages, API changes,
            platform restrictions, or pricing changes imposed by third parties.
          </p>
          <h2>9. AI Output Disclaimer</h2>
          <p>
            AI-generated outputs may occasionally contain inaccuracies,
            hallucinations, incomplete information, outdated information,
            biased, or unexpected responses.
          </p>
          <p>
            Customers are responsible for reviewing AI-generated content before
            relying on it for business, legal, financial, medical, or regulatory
            decisions.
          </p>
          <p>
            We do not guarantee that AI outputs will be error-free or suitable
            for every intended purpose.
          </p>
          <h2>10. Data and Security</h2>
          <p>
            We implement commercially reasonable measures to protect customer
            information.
          </p>
          <p>
            However, no internet-based service can guarantee absolute security.
          </p>
          <p>Customers remain responsible for:</p>
          <ul>
            <li>Securing their own systems.</li>
            <li>Managing access credentials.</li>
            <li>Complying with applicable privacy and data protection laws.</li>
          </ul>
          <h2>11. Service Availability</h2>
          <p>
            For subscription-based services, we aim to maintain high service
            availability.
          </p>
          <p>
            However, service interruptions may occur due to maintenance,
            infrastructure upgrades, third-party outages, security incidents, or
            circumstances beyond our reasonable control.
          </p>
          <p>
            We do not guarantee uninterrupted or error-free operation unless
            expressly stated in a separate Service Level Agreement (SLA).
          </p>
          <h2>12. Intellectual Property</h2>
          <ul>
            <li>
              Agentcollab AI retains ownership of proprietary software,
              frameworks, methodologies, prompts, templates, and underlying
              technology.
            </li>
            <li>
              Customers retain ownership of their own business data and content.
            </li>
            <li>
              Custom deliverables may be subject to separate intellectual
              property provisions specified in the applicable agreement.
            </li>
          </ul>
          <h2>13. Force Majeure</h2>
          <p>
            Neither party shall be liable for delays or failures caused by
            events beyond reasonable control, including:
          </p>
          <ul>
            <li>Natural disasters</li>
            <li>Government actions</li>
            <li>Cyberattacks</li>
            <li>Internet outages</li>
            <li>Labor disputes</li>
            <li>Pandemics</li>
            <li>Utility failures</li>
          </ul>
          <p>Delivery timelines may be adjusted accordingly.</p>
          <h2>14. Limitation of Liability</h2>
          <p>To the maximum extent permitted by law:</p>
          <ul>
            <li>
              Our services are provided on an "as-is" and "as-available" basis.
            </li>
            <li>
              We shall not be liable for indirect, incidental, consequential,
              special, or punitive damages.
            </li>
            <li>
              Our total liability relating to the delivered services shall not
              exceed the amount paid by the Customer for the relevant service
              during the preceding twelve (12) months.
            </li>
          </ul>
          <h2>15. Modifications</h2>
          <p>
            We may update these Terms from time to time. Updated versions become
            effective upon publication on our website unless otherwise required
            by applicable law.
          </p>
          <h2>16. Contact Information</h2>
          <p>
            For questions regarding these Terms of Delivery, please contact:
          </p>
          <p>
            <strong>Agentcollab AI</strong>
            <br />
            Email: info@agentcollab.ai
            <br />
            Website: agentcollab.ai
          </p>
          <p>
            By purchasing, subscribing to, or using our services, you
            acknowledge that you have read, understood, and agreed to these
            Terms of Delivery.
          </p>
        </article>
      </div>
    </section>
  );
}
