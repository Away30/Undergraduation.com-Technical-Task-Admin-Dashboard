import {
  Student,
  Interaction,
  Communication,
  InternalNote,
  Task,
  ApplicationStatus,
  InteractionType,
  CommunicationType,
  TaskType,
  TaskStatus
} from '../../../shared/types';

const FIRST_NAMES = [
  'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason',
  'Isabella', 'William', 'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia',
  'Lucas', 'Harper', 'Henry', 'Evelyn', 'Alexander', 'Abigail', 'Michael',
  'Emily', 'Daniel', 'Elizabeth', 'Jacob', 'Sofia', 'Logan', 'Avery', 'Jackson'
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller',
  'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez',
  'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez',
  'Lewis', 'Robinson', 'Walker'
];

const COUNTRIES = [
  'United States', 'Canada', 'United Kingdom', 'Australia', 'India',
  'Singapore', 'China', 'South Korea', 'Japan', 'Germany', 'France',
  'Netherlands', 'Sweden', 'Brazil', 'Mexico', 'South Africa'
];

const GRADES = ['9th', '10th', '11th', '12th'];

const APPLICATION_STATUSES: ApplicationStatus[] = ['Exploring', 'Shortlisting', 'Applying', 'Submitted'];

const INTERACTION_TYPES: InteractionType[] = [
  'login', 'logout', 'ai_question', 'document_upload', 'profile_update', 'page_view', 'feature_usage'
];

const COMMUNICATION_TYPES: CommunicationType[] = ['email', 'sms', 'phone_call', 'in_app_message'];

const TASK_TYPES: TaskType[] = ['follow_up_call', 'send_email', 'document_review', 'meeting_scheduled', 'general'];

const TASK_STATUSES: TaskStatus[] = ['pending', 'in_progress', 'completed', 'overdue'];

const STAFF_MEMBERS = ['Sarah Johnson', 'Mike Chen', 'Emily Rodriguez', 'David Kim', 'Lisa Wang'];

function randomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function randomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generateEmail(firstName: string, lastName: string): string {
  const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com'];
  return `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${randomElement(domains)}`;
}

function generatePhone(): string {
  return `+1${Math.floor(Math.random() * 9000000000 + 1000000000)}`;
}

export function generateMockStudent(): Omit<Student, 'id'> {
  const firstName = randomElement(FIRST_NAMES);
  const lastName = randomElement(LAST_NAMES);
  const createdAt = randomDate(new Date(2024, 0, 1), new Date());
  const lastActive = randomDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), new Date());

  return {
    email: generateEmail(firstName, lastName),
    firstName,
    lastName,
    phone: Math.random() > 0.3 ? generatePhone() : undefined,
    grade: randomElement(GRADES),
    country: randomElement(COUNTRIES),
    applicationStatus: randomElement(APPLICATION_STATUSES),
    lastActive,
    createdAt,
    updatedAt: lastActive,
    metadata: {
      loginCount: Math.floor(Math.random() * 50) + 1,
      totalSessionTime: Math.floor(Math.random() * 1000) + 10,
      documentUploads: Math.floor(Math.random() * 5),
      aiQuestionsAsked: Math.floor(Math.random() * 20),
      profileCompleteness: Math.floor(Math.random() * 40) + 60
    }
  };
}

export function generateMockInteraction(studentId: string): Omit<Interaction, 'id'> {
  const type = randomElement(INTERACTION_TYPES);
  const timestamp = randomDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), new Date());

  const descriptions: Record<InteractionType, string[]> = {
    login: ['User logged in to the platform'],
    logout: ['User logged out of the platform'],
    ai_question: [
      'Asked about college application requirements',
      'Inquired about scholarship opportunities',
      'Requested essay writing tips',
      'Asked about university rankings'
    ],
    document_upload: [
      'Uploaded transcript',
      'Uploaded essay draft',
      'Uploaded recommendation letter',
      'Uploaded test scores'
    ],
    profile_update: [
      'Updated contact information',
      'Added extracurricular activities',
      'Updated academic information',
      'Completed profile section'
    ],
    page_view: [
      'Viewed university details page',
      'Browsed scholarship database',
      'Checked application timeline',
      'Visited essay prompts section'
    ],
    feature_usage: [
      'Used college matching tool',
      'Generated application timeline',
      'Used essay analyzer',
      'Accessed mentor chat'
    ]
  };

  return {
    studentId,
    type,
    description: randomElement(descriptions[type]),
    timestamp,
    metadata: type === 'ai_question' ? {
      question: 'What are the requirements for Stanford University?',
      category: 'admissions'
    } : undefined
  };
}

export function generateMockCommunication(studentId: string): Omit<Communication, 'id'> {
  const type = randomElement(COMMUNICATION_TYPES);
  const direction = Math.random() > 0.7 ? 'inbound' : 'outbound';
  const timestamp = randomDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), new Date());

  const subjects = [
    'Welcome to University Guidance Program',
    'Your College Application Timeline',
    'Essay Review Feedback',
    'Scholarship Opportunities',
    'University Recommendation Update'
  ];

  const contents: Record<CommunicationType, string[]> = {
    email: [
      'Thank you for joining our program. We\'re here to help you with your college applications.',
      'Your essay has been reviewed. Please check the feedback section.',
      'We found some great scholarship opportunities that match your profile.',
      'Reminder: Your application deadline is approaching.'
    ],
    sms: [
      'Hi! Just checking in on your college prep progress.',
      'Don\'t forget to submit your essay draft by Friday.',
      'Your mentor is available for a call this week.',
      'New scholarship alert! Check your dashboard.'
    ],
    phone_call: [
      'Discussed college application strategy and timeline',
      'Reviewed essay drafts and provided feedback',
      'Answered questions about university requirements',
      'Scheduled follow-up meeting for next week'
    ],
    in_app_message: [
      'Your profile completeness has improved! Keep going.',
      'New feature available: AI Essay Analyzer',
      'Your university matches have been updated',
      'Reminder: Complete your application checklist'
    ]
  };

  return {
    studentId,
    type,
    direction,
    subject: type === 'email' ? randomElement(subjects) : undefined,
    content: randomElement(contents[type]),
    timestamp,
    createdBy: direction === 'outbound' ? randomElement(STAFF_MEMBERS) : undefined,
    metadata: type === 'email' ? {
      emailId: `msg_${Math.random().toString(36).substr(2, 9)}`
    } : undefined
  };
}

export function generateMockNote(studentId: string): Omit<InternalNote, 'id'> {
  const notes = [
    'Student is highly motivated and asks great questions',
    'Needs help with essay structure and content',
    'Very responsive to communication, good candidate for early outreach',
    'Parents are very involved in the process',
    'Interested in STEM programs, focus on technical schools',
    'Strong academic performance but needs guidance on extracurriculars',
    'Considering gap year options, provide relevant resources',
    'Financial aid is a primary concern for family'
  ];

  const tags = [
    ['high-potential', 'responsive'],
    ['needs-support', 'essay-help'],
    ['parent-involvement'],
    ['stem-focus', 'technical'],
    ['financial-aid', 'scholarship'],
    ['gap-year', 'planning'],
    ['extracurricular', 'guidance']
  ];

  return {
    studentId,
    content: randomElement(notes),
    createdBy: randomElement(STAFF_MEMBERS),
    createdAt: randomDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), new Date()),
    updatedAt: new Date(),
    tags: randomElement(tags),
    priority: randomElement(['low', 'medium', 'high'])
  };
}

export function generateMockTask(studentId: string): Omit<Task, 'id'> {
  const tasks: Record<TaskType, { titles: string[], descriptions: string[] }> = {
    follow_up_call: {
      titles: ['Follow up call scheduled', 'Check-in call', 'Weekly progress call'],
      descriptions: ['Schedule call to discuss application progress', 'Check on essay writing progress', 'Review university shortlist']
    },
    send_email: {
      titles: ['Send welcome email', 'Share scholarship info', 'Essay feedback email'],
      descriptions: ['Send personalized welcome message', 'Share relevant scholarship opportunities', 'Provide detailed essay feedback']
    },
    document_review: {
      titles: ['Review essay draft', 'Check transcript', 'Validate test scores'],
      descriptions: ['Review and provide feedback on essay', 'Verify academic transcripts', 'Confirm standardized test scores']
    },
    meeting_scheduled: {
      titles: ['Parent meeting', 'Counselor session', 'College fair prep'],
      descriptions: ['Meeting with student and parents', 'One-on-one counseling session', 'Prepare for upcoming college fair']
    },
    general: {
      titles: ['Research universities', 'Update profile', 'Send resources'],
      descriptions: ['Research additional university options', 'Help update student profile', 'Send relevant application resources']
    }
  };

  const type = randomElement(TASK_TYPES);
  const taskData = tasks[type];
  const createdAt = randomDate(new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), new Date());
  const dueDate = randomDate(new Date(), new Date(Date.now() + 14 * 24 * 60 * 60 * 1000));

  return {
    studentId,
    title: randomElement(taskData.titles),
    description: randomElement(taskData.descriptions),
    type,
    status: randomElement(TASK_STATUSES),
    assignedTo: randomElement(STAFF_MEMBERS),
    dueDate,
    createdAt,
    completedAt: Math.random() > 0.7 ? randomDate(createdAt, new Date()) : undefined
  };
}