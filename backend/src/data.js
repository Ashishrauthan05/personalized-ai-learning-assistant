export const dashboardSeed = {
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

export const introQuiz = {
  id: 'intro-cs',
  title: 'Computer science foundations',
  subtitle: 'A quick check on core ideas',
  estimatedMinutes: 5,
  questions: [
    {
      id: 'q-algorithm',
      topicId: 'algorithms',
      prompt: 'What does an algorithm describe?',
      options: [
        { id: 'a', text: 'A computer’s physical parts' },
        { id: 'b', text: 'A sequence of steps for solving a problem' },
        { id: 'c', text: 'A type of programming language' },
        { id: 'd', text: 'A place to store files' }
      ],
      correctOptionId: 'b',
      explanation: 'An algorithm is a clear sequence of steps that solves a problem or completes a task.'
    },
    {
      id: 'q-binary',
      topicId: 'data-binary',
      prompt: 'Which two digits are used in the binary number system?',
      options: [
        { id: 'a', text: '0 and 1' },
        { id: 'b', text: '1 and 2' },
        { id: 'c', text: '0 through 9' },
        { id: 'd', text: 'A and B' }
      ],
      correctOptionId: 'a',
      explanation: 'Binary represents information with two digits: 0 and 1.'
    },
    {
      id: 'q-variable',
      topicId: 'programming-basics',
      prompt: 'What is a variable commonly used for in a program?',
      options: [
        { id: 'a', text: 'To give a value a name so a program can use it' },
        { id: 'b', text: 'To turn off the computer' },
        { id: 'c', text: 'To draw a web page automatically' },
        { id: 'd', text: 'To connect a keyboard' }
      ],
      correctOptionId: 'a',
      explanation: 'A variable is a named place for a value that a program may read or update.'
    },
    {
      id: 'q-loop',
      topicId: 'programming-basics',
      prompt: 'What is the main purpose of a loop?',
      options: [
        { id: 'a', text: 'To repeat a set of instructions' },
        { id: 'b', text: 'To permanently delete a program' },
        { id: 'c', text: 'To rename a computer' },
        { id: 'd', text: 'To store a web address' }
      ],
      correctOptionId: 'a',
      explanation: 'A loop repeats instructions, often until a condition is met or for a set number of times.'
    },
    {
      id: 'q-web',
      topicId: 'web-foundations',
      prompt: 'In a basic web page, what is HTML mainly used to describe?',
      options: [
        { id: 'a', text: 'The page structure and content' },
        { id: 'b', text: 'The computer’s battery level' },
        { id: 'c', text: 'The internet connection speed' },
        { id: 'd', text: 'A database password' }
      ],
      correctOptionId: 'a',
      explanation: 'HTML gives web content its structure, such as headings, paragraphs, and links.'
    }
  ]
};

export const demoNotes = [
  {
    title: 'Intro CS demo notes',
    section: 'Algorithms',
    keywords: ['algorithm', 'steps', 'problem', 'solve', 'sequence'],
    answer: 'An algorithm is a clear sequence of steps for solving a problem. A useful way to design one is to state the goal, break the work into smaller steps, and check the result with an example.'
  },
  {
    title: 'Intro CS demo notes',
    section: 'Variables',
    keywords: ['variable', 'store', 'value', 'name', 'data type'],
    answer: 'A variable is a name a program uses to refer to a value. For example, a variable named score could hold the number 8. The value may change while the program runs.'
  },
  {
    title: 'Intro CS demo notes',
    section: 'Binary data',
    keywords: ['binary', 'bit', 'zero', 'one', 'computer data'],
    answer: 'Binary uses the digits 0 and 1. A single binary digit is called a bit. Computers represent many kinds of information by storing and processing patterns of bits.'
  },
  {
    title: 'Intro CS demo notes',
    section: 'Loops and conditions',
    keywords: ['loop', 'repeat', 'condition', 'if', 'iteration'],
    answer: 'A loop repeats a block of instructions. A condition can decide whether the loop should continue. When writing a loop, make sure there is a clear way for it to stop.'
  },
  {
    title: 'Intro CS demo notes',
    section: 'Web foundations',
    keywords: ['html', 'web', 'page', 'browser', 'structure'],
    answer: 'HTML describes the structure and content of a web page. CSS controls much of its visual style, while JavaScript can add behavior such as responding to a button click.'
  }
];
