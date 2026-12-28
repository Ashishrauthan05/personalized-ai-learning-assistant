export const demoDashboard = {
  learnerName: 'Student',
  courseName: 'Introduction to Computer Science',
  weeklyGoalMinutes: 240,
  weeklyMinutes: 185,
  streakDays: 5,
  quizzesTaken: 3,
  averageScore: 84,
  weeklyActivity: [
    { day: 'Mon', minutes: 24 },
    { day: 'Tue', minutes: 36 },
    { day: 'Wed', minutes: 18 },
    { day: 'Thu', minutes: 42 },
    { day: 'Fri', minutes: 29 },
    { day: 'Sat', minutes: 36 },
    { day: 'Sun', minutes: 0 }
  ],
  topics: [
    { id: 'programming-basics', name: 'Programming basics', category: 'Foundations', mastery: 78, completed: 5, total: 7, color: 'sage' },
    { id: 'algorithms', name: 'Algorithms', category: 'Problem solving', mastery: 62, completed: 3, total: 6, color: 'lavender' },
    { id: 'data-binary', name: 'Data & binary', category: 'How computers work', mastery: 86, completed: 4, total: 5, color: 'peach' },
    { id: 'web-foundations', name: 'Web foundations', category: 'Building for the web', mastery: 54, completed: 2, total: 5, color: 'blue' }
  ],
  recentActivity: [
    { title: 'Binary numbers', detail: 'Completed a lesson', time: 'Yesterday', type: 'lesson' },
    { title: 'Algorithms quiz', detail: 'Scored 80%', time: '2 days ago', type: 'quiz' },
    { title: 'Variables & data types', detail: 'Reviewed flashcards', time: '3 days ago', type: 'cards' }
  ],
  recommendation: {
    title: 'Practice loops and conditions',
    detail: 'A short practice set can strengthen your programming basics.',
    duration: '12 min',
    topicId: 'programming-basics'
  }
};

export const flashcards = [
  { front: 'What is an algorithm?', back: 'A clear sequence of steps for solving a problem.' },
  { front: 'What is a variable?', back: 'A named place a program uses to refer to a value.' },
  { front: 'What does binary use?', back: 'The two digits 0 and 1. A single binary digit is called a bit.' },
  { front: 'What is a loop used for?', back: 'Repeating a block of instructions until a condition is met or a set number of repetitions is reached.' },
  { front: 'What does HTML describe?', back: 'The structure and content of a web page.' }
];
