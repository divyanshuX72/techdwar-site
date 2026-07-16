/**
 * TechDwar Technologies — Services Catalog
 *
 * Complete service data model. Each service is structured for
 * consumption by Hero, FeatureGrid, ProcessTimeline, FAQ, and SEO components.
 *
 * Icon names reference Lucide React icon components.
 */

export const services = [
  {
    id: 'web-applications',
    slug: 'web-applications',
    name: 'Web Applications',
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
    name: 'Mobile Development',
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
    id: 'enterprise-software',
    slug: 'enterprise-software',
    name: 'Enterprise Software',
    shortDescription:
      'Mission-critical software systems designed for operational complexity and organisational scale.',
    longDescription:
      'We build the software that runs your business — ERP modules, CRM platforms, inventory management, HR systems, and custom internal tools. These are systems designed for hundreds of concurrent users, complex permission models, audit trails, and regulatory compliance.',
    icon: 'Building2',
    benefits: [
      'Handles complex multi-department workflows',
      'Role-based access control and audit logging',
      'Integration with ERP, CRM, and legacy systems',
      'Built for regulatory compliance (GDPR, HIPAA, SOC 2)',
      'Scales from 10 to 10,000 concurrent users',
      'Comprehensive reporting and business intelligence',
    ],
    features: [
      { title: 'Workflow Automation', description: 'Automated approval chains, task routing, and SLA enforcement across departments.' },
      { title: 'Audit Trails', description: 'Complete activity logging with tamper-evident records for compliance and accountability.' },
      { title: 'Custom Reporting', description: 'Drag-and-drop report builders, scheduled exports, and executive dashboards.' },
      { title: 'System Integration', description: 'Connectors for SAP, Salesforce, QuickBooks, and custom legacy systems.' },
    ],
    techStack: ['Java', 'Spring Boot', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
    process: [
      { title: 'Audit', description: 'We analyse existing workflows, pain points, and data structures.' },
      { title: 'Blueprint', description: 'System architecture, data models, integration mapping, and security design.' },
      { title: 'Implementation', description: 'Modular development with phased rollout and user acceptance testing.' },
      { title: 'Migration', description: 'Data migration, user training, and parallel-run validation.' },
    ],
    deliverables: [
      'Enterprise application with admin console',
      'Database schema and migration scripts',
      'Integration adapters and middleware',
      'User training documentation',
      'Security audit report',
      'SLA-backed maintenance contract',
    ],
    faq: [
      { question: 'Can you integrate with our legacy systems?', answer: 'Yes. We have extensive experience building adapters for legacy ERP, CRM, and accounting systems. We design clean integration layers that isolate your new system from legacy dependencies.' },
      { question: 'How do you handle data migration?', answer: 'We follow a structured migration process: data audit, cleansing, transformation, test migration, validation, and final cutover. We run parallel systems until stakeholders approve the new environment.' },
      { question: 'What about compliance requirements?', answer: 'We design for compliance from day one. Whether you need GDPR, HIPAA, or SOC 2, we implement the necessary controls, logging, and documentation as part of the core architecture.' },
    ],
    relatedServices: ['cloud-solutions', 'business-automation', 'web-applications'],
    cta: {
      title: 'Modernise your enterprise operations.',
      description: 'Let us build the system that scales with your organisation.',
      buttonLabel: 'Schedule a Consultation',
      buttonHref: '/contact?service=enterprise-software',
    },
    seo: {
      title: 'Enterprise Software Development',
      description: 'Custom enterprise software for complex workflows, compliance, and scale. ERP, CRM, and internal tools built to your specifications.',
      keywords: ['enterprise software', 'custom ERP', 'business software', 'enterprise development'],
    },
  },
  {
    id: 'cloud-solutions',
    slug: 'cloud-solutions',
    name: 'Cloud Solutions',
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
    name: 'Business Automation',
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
    name: 'Digital Transformation',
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
