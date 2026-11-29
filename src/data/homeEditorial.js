export const deliveryStages = [
  { title: 'Discovery', output: 'Workflow map and agreed scope', description: 'Map the workflow together.' },
  { title: 'Design', output: 'Clickable prototype', description: 'Try a clickable prototype.' },
  { title: 'Development', output: 'Working software for review', description: 'Review working software.' },
  { title: 'Launch & handover', output: 'Release checklist and operating notes', description: 'Get release notes and a walkthrough.' },
]
export const engineeringStack = [
  ['React', 'Interface', 'Carries your selected service or product into the enquiry form.'],
  ['Vite', 'Build', 'Builds separate page files, so visiting Home doesn’t download the contact form.'],
  ['Node.js', 'API', 'Validates consultation and product-demo enquiries on the server.'],
  ['SQLite', 'Storage', 'Keeps a record of each accepted enquiry and its reference.'],
]

export const insights = [
  { topic: 'Discovery', title: 'How to brief a software team', body: 'Bring one real example of the job you want to improve. Write down who starts it, where information comes from and what counts as finished. A redacted form or spreadsheet often explains the problem more clearly than a list of features.' },
  { topic: 'Automation', title: 'Choosing the first task to automate', body: 'Look for a task that repeats often and follows rules someone can explain. Note what happens when a field is missing or a person needs to approve the next step. Those exceptions help define where a human decision belongs.' },
  { topic: 'Handover', title: 'What to ask for before launch', body: 'Ask who owns the domain, where data is stored and how to get help after release. Have a member of your team practise a common task using the operating notes. Any step they need help with belongs in the handover.' },
]

export const homeQuestions = [
  { question: 'Can we start with an existing spreadsheet or application?', answer: 'Yes. Describe how it is used today, which information needs to carry over and what your team wants to change. Use a sample with personal or confidential information removed.' },
  { question: 'How do we get a project estimate?', answer: 'Book a consultation and outline the workflow, number of user roles, existing integrations and any target launch date. These details help define a scope the team can estimate.' },
  { question: 'When will we know the delivery timeline?', answer: 'During discovery, we map the work, integrations and review dates. That gives us a basis for agreeing milestones before development begins.' },
  { question: 'How is support handled after launch?', answer: 'Agree who handles support requests, which environments need monitoring and how urgent fixes will be prioritised. Document that arrangement alongside any ongoing maintenance scope.' },
]
