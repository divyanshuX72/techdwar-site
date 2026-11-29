/**
 * TechDwar Technologies — Services Catalog
 *
 * Complete service data model. Each service is structured for
 * consumption by Hero, FeatureGrid, ProcessTimeline, FAQ, and SEO components.
 *
 * Icon names reference Lucide React icon components.
 */

import { serviceNames } from './offeringNames.js'

export const services = [
  {
    id: 'enterprise-software',
    slug: 'enterprise-software',
    name: serviceNames['enterprise-software'],
    shortDescription:
      'We build software around a company\u2019s internal operations, people and approval process.',
    longDescription:
      'When a request moves between spreadsheets, messages and approvals, it\u2019s easy to lose track. We build internal software that keeps the record, the next step and the person responsible together.',
    icon: 'Building2',
    benefits: [
      'One system for the work your team shares',
      'Role-based approvals matched to your structure',
      'Reporting dashboards built from live operational data',
      'Integration with ERP, CRM, and accounting tools',
      'Audit trails and compliance-ready access control',
      'Scales smoothly as teams and departments grow',
    ],
    features: [
      { title: 'Internal Operations Portals', description: 'Central workspaces where teams track requests, ownership and progress.' },
      { title: 'Role-Based Approvals', description: 'Approval chains, task routing and clear handoffs across departments.' },
      { title: 'Reporting Dashboards', description: 'Live operational visibility, scheduled exports and executive summaries.' },
      { title: 'System Integration', description: 'Clean connections with accounting, ERP, CRM and existing tools.' },
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    process: [
      { title: 'Discovery', description: 'We study your internal operations, people and approval process.' },
      { title: 'Blueprint', description: 'System architecture, data models, integration mapping and permissions.' },
      { title: 'Implementation', description: 'Modular development with phased rollout and user acceptance testing.' },
      { title: 'Handover', description: 'Data migration, team training and post-launch support.' },
    ],
    deliverables: [
      'Production-ready internal software with admin controls',
      'Database schema and data migration scripts',
      'Integration adapters and API documentation',
      'Team training and operating notes',
      'Post-launch support and maintenance plan',
    ],
    faq: [
      { question: 'Can you integrate with our legacy systems?', answer: 'Yes. We build clean integration layers that connect new internal portals with existing ERP, CRM and accounting software.' },
      { question: 'How do you handle data migration?', answer: 'We follow a structured migration process: audit, cleansing, test migration, validation and final cutover.' },
      { question: 'What about role permissions and compliance?', answer: 'We build role-based access control and activity logging into the core architecture from day one.' },
    ],
    relatedServices: ['web-applications', 'business-automation', 'cloud-solutions'],
    cta: {
      title: 'One system for the work your team shares.',
      description: 'Tell us about your internal workflow and we will help you structure it.',
      buttonLabel: 'Discuss custom software',
      buttonHref: '/contact?intent=consultation&service=enterprise-software',
    },
    seo: {
      title: 'Custom Software Development',
      description: 'Custom software built around your company\u2019s internal operations, people and approval process.',
      keywords: ['custom software development', 'internal operations portal', 'enterprise software', 'custom tools'],
    },
  },
  {
    id: 'web-applications',
    slug: 'web-applications',
    name: serviceNames['web-applications'],
    shortDescription:
      'Scalable, performant web applications built with modern frameworks and enterprise-grade architecture.',
    longDescription:
      'We design and build web applications that handle complex workflows, serve millions of users, and integrate seamlessly with your existing systems. From single-page applications to full-stack platforms, every solution is engineered for performance, security, and long-term maintainability.',
    icon: 'Globe',
    benefits: [
      'Custom-built to your exact business requirements',
      'Responsive design across all devices and screen sizes',
      'Optimised for speed, accessibility, and SEO',
      'Secure authentication and role-based access control',
      'Real-time data synchronisation and collaboration features',
      'Seamless third-party integrations via REST and GraphQL APIs',
    ],
    features: [
      { title: 'Progressive Web Apps', description: 'Offline-capable, installable web experiences that perform like native applications.' },
      { title: 'Real-Time Dashboards', description: 'Live data visualisation with WebSocket-powered updates and interactive charts.' },
      { title: 'Multi-Tenant Architecture', description: 'Isolated, secure environments for each client within a shared infrastructure.' },
      { title: 'API-First Design', description: 'Every feature accessible via documented, versioned REST or GraphQL endpoints.' },
    ],
    techStack: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'AWS'],
    process: [
      { title: 'Discovery', description: 'We study your business context, user needs, and technical constraints.' },
      { title: 'Architecture', description: 'We design the system blueprint — data models, APIs, and infrastructure.' },
      { title: 'Development', description: 'Iterative sprints with continuous demos, testing, and code review.' },
      { title: 'Deployment', description: 'CI/CD pipelines, staging environments, and zero-downtime launches.' },
    ],
    deliverables: [
      'Production-ready web application',
      'Source code with full documentation',
      'CI/CD pipeline configuration',
      'Automated test suites',
      'Performance audit and optimisation report',
      'Post-launch support and maintenance plan',
    ],
    faq: [
      { question: 'What frameworks do you use?', answer: 'We primarily use React and Next.js for frontend, Node.js for backend, and PostgreSQL or MongoDB for data. We select the stack based on your specific requirements.' },
      { question: 'How long does a typical project take?', answer: 'Most web applications take 8–16 weeks from discovery to launch, depending on complexity. We provide a detailed timeline during the proposal phase.' },
      { question: 'Do you provide ongoing maintenance?', answer: 'Yes. We offer maintenance and support plans that include bug fixes, security updates, feature enhancements, and performance monitoring.' },
    ],
    relatedServices: ['mobile-development', 'cloud-solutions', 'enterprise-software'],
    cta: {
      title: 'Ready to build your web application?',
      description: 'Let us discuss your requirements and provide a detailed project proposal.',
      buttonLabel: 'Start a Conversation',
      buttonHref: '/contact?service=web-applications',
    },
    seo: {
      title: 'Web Application Development',
      description: 'Custom web application development with React, Next.js, and Node.js. Scalable, secure, and built for enterprise performance.',
      keywords: ['web application development', 'React development', 'custom web apps', 'enterprise web solutions'],
    },
  },
  {
    id: 'mobile-development',
    slug: 'mobile-development',
    name: serviceNames['mobile-development'],
    shortDescription:
      'Native and cross-platform mobile applications that deliver exceptional user experiences.',
    longDescription:
      'We build mobile applications that your users actually want to open. Whether native iOS, Android, or cross-platform with React Native and Flutter, we focus on smooth interactions, reliable offline support, and seamless backend integration.',
    icon: 'Smartphone',
    benefits: [
      'Cross-platform development for faster time to market',
      'Native performance with platform-specific optimisations',
      'Offline-first architecture for unreliable network conditions',
      'Push notifications, biometric auth, and device integrations',
      'App Store and Play Store submission and optimisation',
      'Analytics and crash reporting from day one',
    ],
    features: [
      { title: 'Cross-Platform', description: 'A single codebase serving iOS and Android with native look and feel on both platforms.' },
      { title: 'Offline Support', description: 'Local data persistence and background sync so your app works without connectivity.' },
      { title: 'Push Notifications', description: 'Targeted, scheduled, and event-driven notifications to keep users engaged.' },
      { title: 'Secure Payments', description: 'In-app purchases, subscription management, and PCI-compliant payment processing.' },
    ],
    techStack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Node.js', 'GraphQL'],
    process: [
      { title: 'Research', description: 'User research, competitive analysis, and platform strategy.' },
      { title: 'Prototyping', description: 'Interactive prototypes tested with real users before development begins.' },
      { title: 'Build', description: 'Agile development with weekly builds and continuous QA testing.' },
      { title: 'Launch', description: 'Store submission, marketing asset preparation, and launch monitoring.' },
    ],
    deliverables: [
      'Production-ready mobile application (iOS & Android)',
      'App Store and Play Store listings',
      'Backend API and admin panel',
      'Source code and documentation',
      'Analytics dashboard setup',
      'Post-launch support plan',
    ],
    faq: [
      { question: 'Should we build native or cross-platform?', answer: 'It depends on your timeline, budget, and performance requirements. We recommend cross-platform for most business applications and native for performance-critical experiences.' },
      { question: 'How do you handle app store approvals?', answer: 'We manage the entire submission process including metadata, screenshots, and compliance review. We have a strong track record of first-submission approvals.' },
      { question: 'Can you integrate with our existing backend?', answer: 'Absolutely. We build mobile frontends that connect to any existing REST or GraphQL API, and can extend your backend where needed.' },
    ],
    relatedServices: ['web-applications', 'ui-ux-design', 'cloud-solutions'],
    cta: {
      title: 'Build a mobile experience your users will love.',
      description: 'From concept to App Store — we handle every step.',
      buttonLabel: 'Discuss Your App',
      buttonHref: '/contact?service=mobile-development',
    },
    seo: {
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile app development with React Native, Flutter, Swift, and Kotlin. From concept to App Store.',
      keywords: ['mobile app development', 'React Native', 'Flutter', 'iOS development', 'Android development'],
    },
  },
  {
    id: 'cloud-solutions',
    slug: 'cloud-solutions',
    name: serviceNames['cloud-solutions'],
    shortDescription:
      'Cloud infrastructure, migration, and managed services that reduce cost and increase reliability.',
    longDescription:
      'We help businesses move to the cloud, optimise their infrastructure, and build cloud-native applications. From lift-and-shift migrations to fully serverless architectures, we design environments that are secure, cost-efficient, and operationally resilient.',
    icon: 'Cloud',
    benefits: [
      'Reduced infrastructure costs through right-sizing and reserved capacity',
      'Auto-scaling that handles traffic spikes without manual intervention',
      'Multi-region deployments for global availability',
      'Disaster recovery with automated backups and failover',
      'Infrastructure-as-code for reproducible, auditable environments',
      'Security hardening and compliance configuration',
    ],
    features: [
      { title: 'Cloud Migration', description: 'Structured migration from on-premise to AWS, Azure, or GCP with minimal downtime.' },
      { title: 'Serverless Architecture', description: 'Event-driven computing that scales to zero and eliminates idle costs.' },
      { title: 'Container Orchestration', description: 'Docker and Kubernetes deployments with automated scaling, healing, and rolling updates.' },
      { title: 'Cost Optimisation', description: 'Continuous monitoring and right-sizing recommendations to reduce monthly cloud spend.' },
    ],
    techStack: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
    process: [
      { title: 'Assessment', description: 'Infrastructure audit, cost analysis, and migration readiness evaluation.' },
      { title: 'Strategy', description: 'Cloud architecture design, provider selection, and migration roadmap.' },
      { title: 'Migration', description: 'Phased migration with testing, validation, and rollback planning.' },
      { title: 'Optimisation', description: 'Post-migration tuning, monitoring setup, and cost governance.' },
    ],
    deliverables: [
      'Cloud architecture documentation',
      'Infrastructure-as-code templates (Terraform/CloudFormation)',
      'CI/CD pipeline configuration',
      'Monitoring and alerting dashboards',
      'Security configuration and compliance report',
      'Cost optimisation recommendations',
    ],
    faq: [
      { question: 'Which cloud provider do you recommend?', answer: 'It depends on your existing ecosystem, compliance needs, and team expertise. We work with AWS, Google Cloud, and Azure and can provide an objective recommendation based on your requirements.' },
      { question: 'How do you minimise migration risk?', answer: 'We use a phased approach — starting with non-critical workloads, running parallel systems, and conducting extensive testing before each cutover. Rollback plans are established for every migration phase.' },
      { question: 'Can you manage our cloud after migration?', answer: 'Yes. We offer managed cloud services including monitoring, patching, scaling, cost management, and 24/7 incident response.' },
    ],
    relatedServices: ['enterprise-software', 'business-automation', 'digital-transformation'],
    cta: {
      title: 'Move to the cloud with confidence.',
      description: 'Let us design a cloud strategy that reduces cost and increases reliability.',
      buttonLabel: 'Get a Cloud Assessment',
      buttonHref: '/contact?service=cloud-solutions',
    },
    seo: {
      title: 'Cloud Solutions & Migration',
      description: 'Cloud infrastructure, migration, and managed services on AWS, Azure, and Google Cloud. Secure, scalable, and cost-optimised.',
      keywords: ['cloud solutions', 'cloud migration', 'AWS', 'DevOps', 'infrastructure'],
    },
  },
  {
    id: 'business-automation',
    slug: 'business-automation',
    name: serviceNames['business-automation'],
    shortDescription:
      'Eliminate manual processes and operational bottlenecks with intelligent automation solutions.',
    longDescription:
      'We identify repetitive, error-prone, and time-consuming processes in your organisation and replace them with automated workflows. From document processing to customer onboarding, we build automation that saves hours, reduces errors, and lets your team focus on high-value work.',
    icon: 'Workflow',
    benefits: [
      'Reduce operational costs by eliminating manual data entry',
      'Faster processing with automated approval workflows',
      'Fewer errors with validation and business rule enforcement',
      'Real-time visibility into process status and bottlenecks',
      'Scalable automation that grows with your business',
      'Integration with existing tools and systems',
    ],
    features: [
      { title: 'Workflow Engine', description: 'Visual workflow designer with conditional logic, parallel paths, and SLA tracking.' },
      { title: 'Document Processing', description: 'Automated extraction, classification, and routing of invoices, contracts, and forms.' },
      { title: 'Email & Notification Automation', description: 'Triggered communications based on events, schedules, and business rules.' },
      { title: 'Integration Hub', description: 'Pre-built connectors for CRM, accounting, HR, and project management tools.' },
    ],
    techStack: ['Node.js', 'Python', 'n8n', 'Zapier', 'PostgreSQL', 'Redis', 'AWS Lambda'],
    process: [
      { title: 'Process Mapping', description: 'We document current workflows, identify inefficiencies, and quantify the cost of manual work.' },
      { title: 'Design', description: 'We design automated workflows with error handling, escalation, and monitoring.' },
      { title: 'Build & Test', description: 'Implementation with extensive testing using real data and edge cases.' },
      { title: 'Roll Out', description: 'Phased deployment with user training and parallel operation during transition.' },
    ],
    deliverables: [
      'Automated workflow system',
      'Process documentation and mapping',
      'Integration adapters',
      'Monitoring dashboard',
      'User training and runbooks',
      'ROI analysis report',
    ],
    faq: [
      { question: 'What kinds of processes can be automated?', answer: 'Almost any repetitive, rule-based process — invoice processing, employee onboarding, report generation, customer notifications, data synchronisation, approval workflows, and more.' },
      { question: 'How do you measure the ROI of automation?', answer: 'We measure time saved, error reduction, processing speed improvement, and cost per transaction. We provide a detailed ROI analysis before and after implementation.' },
      { question: 'Will automation replace our team members?', answer: 'Automation handles repetitive tasks so your team can focus on strategic, creative, and relationship-building work. It augments capacity rather than replacing people.' },
    ],
    relatedServices: ['enterprise-software', 'cloud-solutions', 'digital-transformation'],
    cta: {
      title: 'Stop doing manually what software can do better.',
      description: 'Let us identify your automation opportunities and build the solution.',
      buttonLabel: 'Request a Process Audit',
      buttonHref: '/contact?service=business-automation',
    },
    seo: {
      title: 'Business Process Automation',
      description: 'Intelligent business automation solutions. Eliminate manual processes, reduce errors, and scale operations efficiently.',
      keywords: ['business automation', 'workflow automation', 'process automation', 'RPA'],
    },
  },
  {
    id: 'digital-transformation',
    slug: 'digital-transformation',
    name: serviceNames['digital-transformation'],
    shortDescription:
      'Strategic technology adoption that modernises operations, culture, and customer experience.',
    longDescription:
      'Digital transformation is not a technology project — it is a business strategy. We partner with leadership teams to assess digital maturity, define a transformation roadmap, and execute across technology, processes, and people. The goal is sustained competitive advantage, not just new tools.',
    icon: 'RefreshCcw',
    benefits: [
      'Clear digital strategy aligned with business objectives',
      'Modernised customer and employee experiences',
      'Data-driven decision making across the organisation',
      'Reduced technical debt and operational risk',
      'New revenue streams through digital channels',
      'Cultural shift towards innovation and agility',
    ],
    features: [
      { title: 'Digital Maturity Assessment', description: 'Comprehensive evaluation of your current technology, processes, and capabilities.' },
      { title: 'Transformation Roadmap', description: 'Phased plan with clear milestones, dependencies, and success metrics.' },
      { title: 'Change Management', description: 'Training, communication, and adoption strategies to bring your team along.' },
      { title: 'Technology Modernisation', description: 'Legacy system replacement, cloud migration, and architecture modernisation.' },
    ],
    techStack: ['React', 'Node.js', 'AWS', 'Azure', 'Kubernetes', 'Terraform', 'Power BI'],
    process: [
      { title: 'Assess', description: 'Digital maturity assessment, stakeholder interviews, and competitive benchmarking.' },
      { title: 'Strategise', description: 'Define vision, set priorities, and build a phased transformation roadmap.' },
      { title: 'Execute', description: 'Technology implementation, process redesign, and organisational change management.' },
      { title: 'Sustain', description: 'Measure outcomes, iterate on feedback, and embed continuous improvement.' },
    ],
    deliverables: [
      'Digital maturity assessment report',
      'Transformation roadmap and business case',
      'Technology architecture recommendations',
      'Change management playbook',
      'Implementation across prioritised workstreams',
      'Post-transformation review and next-phase planning',
    ],
    faq: [
      { question: 'How long does a digital transformation take?', answer: 'Transformation is a multi-year journey, but we structure it in 90-day phases with tangible outcomes at each stage. You will see value within the first quarter.' },
      { question: 'Do you only handle the technology side?', answer: 'No. True transformation requires changes to processes, roles, and culture. We address all three — but we lead with technology because that is where we add the most value.' },
      { question: 'What if our team resists the change?', answer: 'Resistance is normal. We include change management as a core workstream — with stakeholder engagement, training, feedback loops, and gradual rollout to build confidence and adoption.' },
    ],
    relatedServices: ['enterprise-software', 'cloud-solutions', 'business-automation'],
    cta: {
      title: 'Lead your industry with a clear digital strategy.',
      description: 'Let us help you define the transformation your business needs.',
      buttonLabel: 'Start Your Assessment',
      buttonHref: '/contact?service=digital-transformation',
    },
    seo: {
      title: 'Digital Transformation Services',
      description: 'Strategic digital transformation consulting and implementation. Modernise operations, culture, and customer experience for sustained advantage.',
      keywords: ['digital transformation', 'enterprise modernisation', 'digital strategy', 'technology consulting'],
    },
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    name: serviceNames['digital-marketing'],
    shortDescription:
      'We help businesses connect campaigns, landing pages and enquiry tracking.',
    longDescription:
      'Give each campaign a focused destination and track the actions visitors take, so your team can see which messages bring relevant enquiries.',
    icon: 'Megaphone',
    benefits: [
      'Campaign landing pages built to convert',
      'Conversion tracking across channels',
      'Campaign reporting and attribution',
      'Integration with your enquiry workflow',
    ],
    features: [
      { title: 'Campaign Landing Pages', description: 'Focused pages built to match each campaign\u2019s message and audience.' },
      { title: 'Conversion Tracking', description: 'Follow visitor actions from ad click to form submission.' },
      { title: 'Campaign Reporting', description: 'Clear reports that show which campaigns bring relevant enquiries.' },
      { title: 'Multi-Channel Attribution', description: 'Understand which combination of channels drives results.' },
    ],
    techStack: ['React', 'Next.js', 'Google Analytics', 'Google Tag Manager', 'Meta Ads'],
    process: [
      { title: 'Audit', description: 'Review existing campaigns, landing pages and tracking setup.' },
      { title: 'Strategy', description: 'Define campaign goals, audiences and measurement plan.' },
      { title: 'Build', description: 'Create landing pages, tracking events and reporting dashboards.' },
      { title: 'Optimise', description: 'Test, refine and report on campaign performance.' },
    ],
    deliverables: [
      'Campaign landing pages',
      'Tracking and analytics setup',
      'Campaign performance reports',
      'Optimisation recommendations',
    ],
    faq: [
      { question: 'Do you run ad campaigns?', answer: 'We build the pages, tracking and reporting. We can manage campaigns or work alongside your existing marketing team or agency.' },
      { question: 'Which platforms do you support?', answer: 'Google Ads, Meta (Facebook/Instagram), LinkedIn, and email campaigns. We also integrate with CRM and lead management tools.' },
    ],
    relatedServices: ['web-applications', 'business-automation'],
    cta: {
      title: 'Connect your campaigns to real enquiries.',
      description: 'Let us build landing pages and tracking that show which messages work.',
      buttonLabel: 'Discuss Digital Marketing',
      buttonHref: '/contact?service=digital-marketing',
    },
    seo: {
      title: 'Digital Marketing Services',
      description: 'Campaign landing pages, conversion tracking and reporting. Connect your marketing to real business enquiries.',
      keywords: ['digital marketing', 'campaign landing pages', 'conversion tracking', 'marketing analytics'],
    },
  },
]

/**
 * Get a service by its slug.
 */
export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug) || null
}

/**
 * Get all services as summary cards (for grids).
 */
export function getServiceSummaries() {
  return services.map(({ id, slug, name, shortDescription, icon }) => ({
    id,
    slug,
    name,
    shortDescription,
    icon,
  }))
}
