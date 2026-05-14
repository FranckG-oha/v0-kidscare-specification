// Mock data for Digital Sanctuary childcare app

export interface Child {
  id: string
  name: string
  classroom: string
  avatar: string
  status: 'present' | 'absent' | 'pickup'
  age: string
  allergies?: string[]
}

export interface Parent {
  id: string
  name: string
  email: string
  avatar: string
  children: string[]
}

export interface DailyReport {
  id: string
  childId: string
  date: string
  mood: 'happy' | 'calm' | 'tired' | 'energetic'
  meals: {
    breakfast?: { rating: number; notes?: string }
    lunch?: { rating: number; notes?: string }
    snack?: { rating: number; notes?: string }
  }
  nap?: {
    start: string
    end: string
    duration: string
  }
  diapers: number
  teacherNote?: string
  teacherName?: string
  activities: Activity[]
}

export interface Activity {
  id: string
  time: string
  type: 'meal' | 'art' | 'outdoor' | 'learning' | 'nap' | 'reminder' | 'note'
  title: string
  description?: string
  image?: string
  important?: boolean
}

export interface Message {
  id: string
  senderId: string
  senderName: string
  senderRole: string
  senderAvatar: string
  content: string
  timestamp: string
  read: boolean
  image?: string
  imageName?: string
}

export interface Conversation {
  id: string
  educator: {
    id: string
    name: string
    role: string
    avatar: string
    online: boolean
  }
  messages: Message[]
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
}

export interface CalendarEvent {
  id: string
  title: string
  date: string
  startTime?: string
  endTime?: string
  type: 'school' | 'classroom' | 'parent'
  description?: string
  rsvpRequired?: boolean
  rsvpStatus?: 'going' | 'not-going' | 'pending'
  location?: string
}

export interface AuthorizedContact {
  id: string
  name: string
  relationship: string
  avatar: string
  hasQrCode: boolean
}

export interface Notification {
  id: string
  type: 'report' | 'message' | 'event' | 'reminder' | 'payment'
  title: string
  description: string
  time: string
  read: boolean
  actionLabel?: string
  senderAvatar?: string
}

// Current parent user
export const currentParent: Parent = {
  id: 'p1',
  name: 'Marie',
  email: 'marie@example.com',
  avatar: '/avatars/parent-marie.jpg',
  children: ['c1', 'c2']
}

// Children
export const children: Child[] = [
  {
    id: 'c1',
    name: 'Lea',
    classroom: 'Sunflower Room',
    avatar: '/avatars/child-lea.jpg',
    status: 'present',
    age: '3 years',
    allergies: ['Nuts', 'Dairy']
  },
  {
    id: 'c2',
    name: 'Noah',
    classroom: 'Butterfly Room',
    avatar: '/avatars/child-noah.jpg',
    status: 'present',
    age: '2 years'
  }
]

// Today's activities for Lea
export const todayActivities: Activity[] = [
  {
    id: 'a1',
    time: '12:30 PM',
    type: 'meal',
    title: 'Ate all of her vegetables!',
    description: 'Lea really enjoyed the roasted carrots today.'
  },
  {
    id: 'a2',
    time: '2:00 PM',
    type: 'reminder',
    title: 'Please pack extra wipes tomorrow.',
    important: true
  },
  {
    id: 'a3',
    time: '10:30 AM',
    type: 'art',
    title: 'Finger Painting Fun!',
    description: 'Lea enjoyed finger painting today. She mixed colors to create a bright sunshine.',
    image: '/activities/finger-painting.jpg'
  }
]

// Daily report
export const dailyReport: DailyReport = {
  id: 'dr1',
  childId: 'c1',
  date: '2023-10-24',
  mood: 'happy',
  meals: {
    breakfast: { rating: 3, notes: 'Ate well' },
    lunch: { rating: 3, notes: 'Loved the carrots' },
    snack: { rating: 2, notes: 'Had some fruit' }
  },
  nap: {
    start: '12:30',
    end: '14:15',
    duration: '1h 45m'
  },
  diapers: 3,
  teacherNote: 'Lea was very enthusiastic during morning story time. She actively participated and even helped hand out the picture books to her friends!',
  teacherName: 'Marie D.',
  activities: todayActivities
}

// Conversations
export const conversations: Conversation[] = [
  {
    id: 'conv1',
    educator: {
      id: 'e1',
      name: 'Mme Johnson',
      role: 'Sunflower Class Lead Educator',
      avatar: '/avatars/educator-johnson.jpg',
      online: true
    },
    messages: [
      {
        id: 'm1',
        senderId: 'e1',
        senderName: 'Mme Johnson',
        senderRole: 'Sunflower Class Lead Educator',
        senderAvatar: '/avatars/educator-johnson.jpg',
        content: 'Hello! I wanted to share this beautiful drawing that Leo made during the morning session. He was so focused on the details of the garden today!',
        timestamp: '2:14 PM',
        read: true,
        image: '/messages/leo-drawing.jpg',
        imageName: 'Leo_Garden.jpg'
      },
      {
        id: 'm2',
        senderId: 'p1',
        senderName: 'Marie',
        senderRole: 'Parent',
        senderAvatar: '/avatars/parent-marie.jpg',
        content: 'It looks wonderful! Thank you so much for sharing these moments. He talked about the "giant sunflowers" all the way home yesterday.',
        timestamp: '2:30 PM',
        read: true
      }
    ],
    lastMessage: 'It looks wonderful! Thank you so much...',
    lastMessageTime: '2:30 PM',
    unreadCount: 0
  }
]

// Calendar events
export const calendarEvents: CalendarEvent[] = [
  {
    id: 'ev1',
    title: 'Parent meeting',
    date: '2023-10-10',
    startTime: '6:00 PM',
    endTime: '7:30 PM',
    type: 'school',
    description: 'Quarterly parent-teacher meeting'
  },
  {
    id: 'ev2',
    title: 'Spring Festival',
    date: '2023-10-20',
    type: 'school',
    description: 'Join us for a day of games, food, and family fun on the main campus field.',
    rsvpRequired: true,
    rsvpStatus: 'pending'
  },
  {
    id: 'ev3',
    title: 'Art Show Opening',
    date: '2023-10-25',
    startTime: '3:00 PM',
    endTime: '4:00 PM',
    type: 'classroom',
    location: 'Classroom 3A'
  },
  {
    id: 'ev4',
    title: 'Picture Day',
    date: '2023-10-12',
    type: 'school'
  },
  {
    id: 'ev5',
    title: 'Field Trip - Pumpkin Patch',
    date: '2023-10-14',
    type: 'classroom',
    rsvpRequired: true,
    rsvpStatus: 'going'
  },
  {
    id: 'ev6',
    title: 'Halloween Party',
    date: '2023-10-20',
    type: 'parent',
    rsvpRequired: true
  },
  {
    id: 'ev7',
    title: 'No School - Staff Development',
    date: '2023-10-21',
    type: 'school'
  }
]

// Authorized contacts
export const authorizedContacts: AuthorizedContact[] = [
  {
    id: 'ac1',
    name: 'Sophie',
    relationship: 'Aunt',
    avatar: '/avatars/contact-sophie.jpg',
    hasQrCode: true
  },
  {
    id: 'ac2',
    name: 'Mohamed',
    relationship: 'Uncle',
    avatar: '/avatars/contact-mohamed.jpg',
    hasQrCode: true
  }
]

// Notifications
export const notifications: Notification[] = [
  {
    id: 'n1',
    type: 'report',
    title: 'Daily report ready',
    description: "Lea's daily report is available. She had an excellent afternoon!",
    time: '5:00 PM',
    read: false,
    actionLabel: 'View report',
    senderAvatar: '/avatars/child-lea.jpg'
  },
  {
    id: 'n2',
    type: 'message',
    title: 'New message',
    description: 'Mme Johnson: "Hello, please remember to bring extra wipes for Lea tomorrow, thank you!"',
    time: '11:00 AM',
    read: false,
    actionLabel: 'Reply',
    senderAvatar: '/avatars/educator-johnson.jpg'
  },
  {
    id: 'n3',
    type: 'event',
    title: 'Invitation: Parent-teacher meeting',
    description: 'The mid-semester meeting will take place Thursday the 15th from 6-7PM. Please confirm your attendance.',
    time: 'Yesterday, 2:30 PM',
    read: true,
    actionLabel: 'Accept'
  },
  {
    id: 'n4',
    type: 'reminder',
    title: 'New weekly program',
    description: "Next week's activity schedule is available. Theme: The colors of autumn.",
    time: 'Yesterday, 9:00 AM',
    read: true
  }
]

// Health snapshot
export const healthSnapshot = {
  lastNap: { time: '1:15 PM', duration: '45m' },
  mood: 'Energetic',
  lastMeal: 'Lunch - Ate well'
}

// Weather (for outdoor activity suggestions)
export const weather = {
  temperature: 68,
  condition: 'Partly Cloudy',
  suggestion: 'Perfect weather for afternoon outdoor play in the sensory garden.'
}

// Quick stats for home
export const quickStats = [
  { icon: 'utensils', label: 'Lunch: Ate well' },
  { icon: 'image', label: '2 new photos' },
  { icon: 'file-text', label: 'Daily report ready' }
]

// Weekly meal menu
export const weeklyMenu = [
  {
    day: 'Monday',
    date: 23,
    meal: 'Spaghetti Bolognese',
    description: 'Whole wheat pasta with hidden vegetable sauce',
    allergens: ['Gluten', 'Nuts (Leo\'s Allergy)'],
    snack: 'Fresh Fruit & Yogurt'
  },
  {
    day: 'Tuesday',
    date: 24,
    meal: 'Chicken Risotto',
    description: 'With creamed spinach and sweet potatoes',
    allergens: ['Dairy (Allergy)', 'Soy Free'],
    snack: 'Fresh Fruit Medley',
    isToday: true
  },
  {
    day: 'Wednesday',
    date: 25,
    meal: 'Turkey Meatballs',
    description: 'Served with fluffy couscous and roasted zucchini',
    allergens: ['Gluten', 'Egg'],
    snack: 'Oat Clusters'
  },
  {
    day: 'Thursday',
    date: 26,
    meal: 'Mild Vegetable Korma',
    description: 'Fragrant basmati rice with cauliflower & peas',
    allergens: ['Dairy Free', 'Vegan Option'],
    snack: 'Mini Cornbread'
  }
]

// Payment info
export const paymentInfo = {
  currentInvoice: {
    amount: 320.00,
    currency: '€',
    dueDate: 'April 30'
  },
  breakdown: [
    {
      childName: 'Leo',
      program: 'Pre-K Program',
      items: [
        { label: 'Base Tuition', amount: 250.00 },
        { label: 'Meals (April)', amount: 40.00 }
      ],
      subtotal: 290.00
    },
    {
      childName: 'Mia',
      program: 'After School Art',
      items: [
        { label: 'Art Supplies', amount: 15.00 },
        { label: 'Workshop Fee', amount: 15.00 }
      ],
      subtotal: 30.00
    }
  ],
  recentHistory: [
    { label: 'March Tuition', date: 'Mar 2, 2024', amount: 305.00, status: 'paid' },
    { label: 'Spring Field Trip Fee', date: 'Feb 15, 2024', amount: 25.00, status: 'paid' },
    { label: 'February Tuition', date: 'Feb 1, 2024', amount: 280.00, status: 'paid' }
  ]
}

// Gallery photos
export const galleryPhotos = [
  { id: 'g1', src: '/gallery/painting.jpg', children: ['Leo'], activity: 'Art Time' },
  { id: 'g2', src: '/gallery/outdoor.jpg', children: ['Maya'], activity: 'Outdoor Play' },
  { id: 'g3', src: '/gallery/reading.jpg', children: ['Leo', 'Maya'], activity: 'Story Time' },
  { id: 'g4', src: '/gallery/blocks.jpg', children: ['Maya'], activity: 'Building Blocks' },
  { id: 'g5', src: '/gallery/snack.jpg', children: ['Leo'], activity: 'Snack Time' }
]
