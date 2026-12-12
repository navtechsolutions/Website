/**
 * Centralized Career & Internship Portal Configuration
 * --------------------------------------------------------------------------
 * Update `applicationFormUrl` below when your official internship Google Form
 * or external application portal link is ready to accept applications.
 * Leave as an empty string ("") while applications are not yet open.
 */

export const CAREER_CONFIG = {
  // Replace the empty string below with your official Google Form URL (e.g. "https://forms.gle/your-form-id")
  applicationFormUrl: 'https://forms.gle/mZKFT7pDcQvvo6fx5',

  programDuration: '3 Months',

  // Message shown gracefully when applicationFormUrl has not been added yet
  unconfiguredNotice:
    'The official internship application link will be published here once the next 3-month batch opens. In the meantime, you can reach our team through the Contact page for general inquiries.',
};

export const INTERNSHIP_BATCHES = [
  {
    id: 'summer',
    name: 'Summer Internship',
    seasonTag: 'Seasonal Batch',
    iconName: 'Sun',
    accentKey: 'summer',
    duration: '3 Months (Apr-Jun)',
    shortDescription:
      'An opportunity to learn, develop practical skills and gain project experience during the summer season.',
    learnings: [
      'Hands-on exploration of real-world software, web, or IoT project modules',
      'Structured problem-solving exercises alongside collaborative team workflows',
      'Building technical confidence through guided implementation tasks',
    ],
    formatNote: '3-Month structured learning & project cohort',
  },
  {
    id: 'winter',
    name: 'Winter Internship',
    seasonTag: 'Seasonal Batch',
    iconName: 'Snowflake',
    accentKey: 'winter',
    duration: '3 Months (Jan-Mar)',
    shortDescription:
      'Explore new technologies, improve your technical knowledge and work on practical assignments.',
    learnings: [
      'Exposure to modern tools, telemetry fundamentals, and technical workflows',
      'Working through practical engineering assignments and code/design reviews',
      'Developing clarity on industry-grade implementation practices',
    ],
    formatNote: '3-Month structured learning & project cohort',
  },
  {
    id: 'spring',
    name: 'Mid-Year Internship',
    seasonTag: 'Seasonal Batch',
    iconName: 'Sprout',
    accentKey: 'spring',
    duration: '3 Months (Jul-Sep)',
    shortDescription:
      'Start a new learning journey, develop your abilities and gain experience through real-world projects.',
    learnings: [
      'Bridging academic concepts with practical application and problem decomposition',
      'Contributing iteratively to active project components in a supportive setting',
      'Strengthening debugging, documentation, and technical communication skills',
    ],
    formatNote: '3-Month structured learning & project cohort',
  },
  {
    id: 'fall',
    name: 'Fall Internship',
    seasonTag: 'Seasonal Batch',
    iconName: 'Leaf',
    accentKey: 'fall',
    duration: '3 Months (Oct-Dec)',
    shortDescription:
      'Strengthen your technical skills, collaborate with a team and work on meaningful projects.',
    learnings: [
      'Collaborating smoothly in a team-oriented project environment',
      'Deepening core technical proficiency across modern development stacks',
      'Practicing clean engineering habits and systematic troubleshooting',
    ],
    formatNote: '3-Month structured learning & project cohort',
  },
];

export const INTERNSHIP_BENEFITS = [
  {
    id: 'practical-experience',
    iconName: 'FolderGit2',
    title: 'Practical Project Experience',
    description:
      'Apply academic fundamentals to structured real-world assignments and see how connected technology solutions are built.',
  },
  {
    id: 'technical-skills',
    iconName: 'Wrench',
    title: 'Technical Skill Development',
    description:
      'Strengthen your core engineering foundations, logical structuring, and day-to-day technical execution abilities.',
  },
  {
    id: 'modern-tech',
    iconName: 'Cpu',
    title: 'Learning Modern Technologies',
    description:
      'Explore modern web technologies, fleet management concepts, and IoT telematics systems in an active technology environment.',
  },
  {
    id: 'team-collaboration',
    iconName: 'Users',
    title: 'Team Collaboration',
    description:
      'Participate in collaborative discussions, share ideas openly, and learn how technical teams coordinate work together.',
  },
  {
    id: 'problem-solving',
    iconName: 'Lightbulb',
    title: 'Problem-Solving Experience',
    description:
      'Develop analytical thinking by breaking down technical tasks, debugging edge cases, and iterating toward reliable outcomes.',
  },
  {
    id: 'professional-growth',
    iconName: 'TrendingUp',
    title: 'Professional Development',
    description:
      'Build workplace readiness, structured communication, and collaborative habits over the course of a focused 3-month internship.',
  },
];
