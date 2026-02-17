export interface Business {
  id: string
  name: string
  category: string
  location: string
  testimonyScore: number
  testimonies: number
  description: string
  verified: boolean
  ownerId: string
  ownerName: string
  phone: string
  email: string
  website?: string
  address: string
  hours?: string
  services: string[]
  images: string[]
  churchUnit?: string
  ethicsPledgeSigned: boolean
  mobileMoneyAccepted: string[]
}

export const mockBusinesses: Business[] = [
  {
    id: "1",
    name: "Grace Catering Services",
    category: "Food & Hospitality",
    location: "Harare",
    testimonyScore: 4.8,
    testimonies: 24,
    description:
      "Professional catering for church events, weddings, and corporate functions. We specialize in traditional Zimbabwean cuisine and international dishes.",
    verified: true,
    ownerId: "1",
    ownerName: "Grace Mutasa",
    phone: "+263 77 123 4567",
    email: "grace@gracecatering.co.zw",
    website: "www.gracecatering.co.zw",
    address: "123 Samora Machel Ave, Harare",
    hours: "Mon-Sat: 8AM-6PM",
    services: ["Event Catering", "Wedding Catering", "Corporate Catering", "Traditional Cuisine"],
    images: ["/catering-food-service.jpg"],
    churchUnit: "Harare Central Circuit",
    ethicsPledgeSigned: true,
    mobileMoneyAccepted: ["EcoCash", "OneMoney", "InnBucks"],
  },
  {
    id: "2",
    name: "Faithful IT Solutions",
    category: "Technology",
    location: "Bulawayo",
    testimonyScore: 4.9,
    testimonies: 18,
    description: "Web development, IT support, and digital transformation services for businesses and churches.",
    verified: true,
    ownerId: "2",
    ownerName: "Tendai Moyo",
    phone: "+263 77 234 5678",
    email: "info@faithfulit.co.zw",
    address: "45 Fife Street, Bulawayo",
    hours: "Mon-Fri: 8AM-5PM",
    services: ["Web Development", "IT Support", "Cloud Solutions", "Digital Marketing"],
    images: ["/technology-office-computers.jpg"],
    churchUnit: "Bulawayo West Circuit",
    ethicsPledgeSigned: true,
    mobileMoneyAccepted: ["EcoCash", "OneMoney"],
  },
  {
    id: "3",
    name: "Hope Construction",
    category: "Construction",
    location: "Mutare",
    testimonyScore: 4.7,
    testimonies: 31,
    description: "Residential and commercial construction with integrity. Building homes and churches across Zimbabwe.",
    verified: true,
    ownerId: "3",
    ownerName: "Farai Chikwanha",
    phone: "+263 77 345 6789",
    email: "contact@hopeconstruction.co.zw",
    address: "78 Herbert Chitepo St, Mutare",
    hours: "Mon-Sat: 7AM-5PM",
    services: ["Residential Construction", "Commercial Building", "Renovations", "Church Building"],
    images: ["/construction-building-site.jpg"],
    churchUnit: "Mutare District",
    ethicsPledgeSigned: true,
    mobileMoneyAccepted: ["EcoCash"],
  },
  {
    id: "4",
    name: "Blessed Hands Tailoring",
    category: "Fashion & Apparel",
    location: "Harare",
    testimonyScore: 4.6,
    testimonies: 15,
    description:
      "Custom clothing, alterations, and church choir robes. Quality craftsmanship with attention to detail.",
    verified: false,
    ownerId: "4",
    ownerName: "Rudo Ncube",
    phone: "+263 77 456 7890",
    email: "blessedhands@gmail.com",
    address: "12 Kwame Nkrumah Ave, Harare",
    hours: "Mon-Sat: 9AM-6PM",
    services: ["Custom Tailoring", "Alterations", "Choir Robes", "Traditional Wear"],
    images: ["/tailoring-sewing-fashion.jpg"],
    churchUnit: "Harare East Circuit",
    ethicsPledgeSigned: true,
    mobileMoneyAccepted: ["EcoCash", "OneMoney", "InnBucks"],
  },
  {
    id: "5",
    name: "Kingdom Bookkeeping",
    category: "Financial Services",
    location: "Gweru",
    testimonyScore: 5.0,
    testimonies: 12,
    description:
      "Accounting and bookkeeping services for small businesses and churches. Honest and reliable financial management.",
    verified: true,
    ownerId: "5",
    ownerName: "Chipo Madziva",
    phone: "+263 77 567 8901",
    email: "info@kingdombookkeeping.co.zw",
    address: "34 Main Street, Gweru",
    hours: "Mon-Fri: 8AM-5PM",
    services: ["Bookkeeping", "Tax Preparation", "Financial Consulting", "Payroll Services"],
    images: ["/accounting-office-financial.jpg"],
    churchUnit: "Gweru Circuit",
    ethicsPledgeSigned: true,
    mobileMoneyAccepted: ["EcoCash", "OneMoney"],
  },
  {
    id: "6",
    name: "Covenant Transport",
    category: "Transportation",
    location: "Masvingo",
    testimonyScore: 4.5,
    testimonies: 28,
    description: "Reliable transport services for events and logistics. Safe and comfortable travel for church groups.",
    verified: false,
    ownerId: "6",
    ownerName: "Tapiwa Sibanda",
    phone: "+263 77 678 9012",
    email: "covenant.transport@gmail.com",
    address: "56 Robert Mugabe Way, Masvingo",
    hours: "Available 24/7",
    services: ["Event Transport", "Church Trips", "Logistics", "Airport Transfers"],
    images: ["/bus-transport-vehicle.jpg"],
    churchUnit: "Masvingo Circuit",
    ethicsPledgeSigned: false,
    mobileMoneyAccepted: ["EcoCash"],
  },
]

export const categories = [
  "All Categories",
  "Food & Hospitality",
  "Technology",
  "Construction",
  "Fashion & Apparel",
  "Financial Services",
  "Transportation",
  "Education",
  "Healthcare",
  "Agriculture",
  "Retail",
  "Professional Services",
]

export const locations = ["All Locations", "Harare", "Bulawayo", "Mutare", "Gweru", "Masvingo", "Chitungwiza", "Kwekwe"]

export interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  type: string
  attendees: number
  maxAttendees?: number
  description: string
  organizer: string
  organizerId: string
  isOnline: boolean
  meetingLink?: string
  image?: string
  tags: string[]
}

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Business Networking Breakfast",
    date: "2025-11-15",
    time: "08:00 AM",
    location: "Harare Conference Center",
    type: "Networking",
    attendees: 45,
    maxAttendees: 100,
    description:
      "Join us for our monthly networking breakfast where UMC business owners and professionals connect, share insights, and build meaningful relationships. This event features a keynote speaker on business growth strategies and plenty of time for networking.",
    organizer: "Harare Business Fellowship",
    organizerId: "1",
    isOnline: false,
    tags: ["Networking", "Business", "Breakfast"],
  },
  {
    id: "2",
    title: "Digital Marketing Workshop",
    date: "2025-11-20",
    time: "02:00 PM",
    location: "Online (Zoom)",
    type: "Workshop",
    attendees: 78,
    maxAttendees: 150,
    description:
      "Learn effective digital marketing strategies for your business in this comprehensive 3-hour workshop. Topics include social media marketing, SEO basics, email marketing, and content creation. Perfect for small business owners looking to expand their online presence.",
    organizer: "UMC Digital Ministry",
    organizerId: "2",
    isOnline: true,
    meetingLink: "https://zoom.us/j/example",
    tags: ["Workshop", "Digital Marketing", "Online"],
  },
  {
    id: "3",
    title: "Youth Entrepreneurship Summit",
    date: "2025-11-25",
    time: "09:00 AM",
    location: "Bulawayo Methodist Church",
    type: "Conference",
    attendees: 120,
    maxAttendees: 200,
    description:
      "A full-day summit designed to empower young entrepreneurs with skills, mentorship, and resources. Features panel discussions with successful young business owners, workshops on business planning, and networking opportunities with potential mentors and investors.",
    organizer: "UMC Youth Ministry",
    organizerId: "3",
    isOnline: false,
    tags: ["Youth", "Entrepreneurship", "Conference"],
  },
  {
    id: "4",
    title: "Financial Literacy Seminar",
    date: "2025-12-02",
    time: "10:00 AM",
    location: "Mutare District Office",
    type: "Seminar",
    attendees: 32,
    maxAttendees: 50,
    description:
      "Understanding business finance, budgeting, and investment strategies. This seminar covers essential financial management skills for small business owners, including bookkeeping basics, tax planning, and accessing business loans.",
    organizer: "Kingdom Bookkeeping",
    organizerId: "5",
    isOnline: false,
    tags: ["Finance", "Education", "Business"],
  },
  {
    id: "5",
    title: "Women in Business Forum",
    date: "2025-12-08",
    time: "01:00 PM",
    location: "Gweru Community Hall",
    type: "Forum",
    attendees: 56,
    maxAttendees: 80,
    description:
      "Celebrating and supporting women entrepreneurs in the UMC. This forum features inspiring stories from successful women business owners, panel discussions on overcoming challenges, and networking opportunities. Childcare provided.",
    organizer: "UMC Women's Fellowship",
    organizerId: "4",
    isOnline: false,
    tags: ["Women", "Business", "Empowerment"],
  },
  {
    id: "6",
    title: "Annual Business Expo",
    date: "2025-12-15",
    time: "08:00 AM",
    location: "Harare International Conference Centre",
    type: "Expo",
    attendees: 250,
    maxAttendees: 500,
    description:
      "The largest gathering of UMC businesses in Zimbabwe! Showcase your products and services, discover new suppliers and partners, attend workshops and seminars, and connect with hundreds of fellow UMC entrepreneurs. Exhibition booths available for booking.",
    organizer: "UMC Business Network",
    organizerId: "1",
    isOnline: false,
    tags: ["Expo", "Networking", "Business"],
  },
]

export const eventTypes = [
  "All Types",
  "Networking",
  "Workshop",
  "Conference",
  "Seminar",
  "Forum",
  "Expo",
  "Training",
  "Webinar",
]

export interface Message {
  id: string
  senderId: string
  senderName: string
  recipientId: string
  recipientName: string
  content: string
  timestamp: string
  read: boolean
}

export interface Conversation {
  id: string
  participantId: string
  participantName: string
  lastMessage: string
  timestamp: string
  unread: number
}

export interface Discussion {
  id: string
  title: string
  category: string
  author: string
  authorId: string
  content: string
  replies: number
  views: number
  lastActivity: string
  tags: string[]
  isPinned?: boolean
}

export interface Reply {
  id: string
  discussionId: string
  author: string
  authorId: string
  content: string
  timestamp: string
  likes: number
}

export const mockConversations: Conversation[] = [
  {
    id: "1",
    participantId: "2",
    participantName: "Tendai Moyo",
    lastMessage: "Thanks for connecting! Looking forward to collaborating.",
    timestamp: "2025-11-03T10:30:00",
    unread: 2,
  },
  {
    id: "2",
    participantId: "3",
    participantName: "Rudo Ncube",
    lastMessage: "The event was great! Let's plan another one soon.",
    timestamp: "2025-11-02T15:45:00",
    unread: 0,
  },
  {
    id: "3",
    participantId: "4",
    participantName: "Farai Chikwanha",
    lastMessage: "I can help with that project. When can we meet?",
    timestamp: "2025-11-01T09:20:00",
    unread: 1,
  },
]

export const mockMessages: Message[] = [
  {
    id: "1",
    senderId: "2",
    senderName: "Tendai Moyo",
    recipientId: "1",
    recipientName: "Current User",
    content: "Hi! I saw your business listing and would love to discuss a potential collaboration.",
    timestamp: "2025-11-03T10:15:00",
    read: true,
  },
  {
    id: "2",
    senderId: "1",
    senderName: "Current User",
    recipientId: "2",
    recipientName: "Tendai Moyo",
    content: "That sounds great! What did you have in mind?",
    timestamp: "2025-11-03T10:20:00",
    read: true,
  },
  {
    id: "3",
    senderId: "2",
    senderName: "Tendai Moyo",
    recipientId: "1",
    recipientName: "Current User",
    content: "Thanks for connecting! Looking forward to collaborating.",
    timestamp: "2025-11-03T10:30:00",
    read: false,
  },
]

export const mockDiscussions: Discussion[] = [
  {
    id: "1",
    title: "Best practices for ethical business in Zimbabwe",
    category: "Business Ethics",
    author: "Nyasha Mutasa",
    authorId: "5",
    content:
      "I've been thinking about how we can maintain strong ethical standards while running profitable businesses in Zimbabwe. What practices have worked for you?",
    replies: 15,
    views: 234,
    lastActivity: "30 min ago",
    tags: ["Ethics", "Business", "Best Practices"],
    isPinned: true,
  },
  {
    id: "2",
    title: "How to balance faith and profit?",
    category: "Faith & Business",
    author: "Kudzi Takawira",
    authorId: "6",
    content:
      "Sometimes I struggle with balancing my faith values with the need to make a profit. How do you navigate this?",
    replies: 28,
    views: 456,
    lastActivity: "2 hours ago",
    tags: ["Faith", "Business", "Values"],
  },
  {
    id: "3",
    title: "Digital marketing strategies for small businesses",
    category: "Marketing",
    author: "Tendai Moyo",
    authorId: "2",
    content:
      "What digital marketing strategies have been most effective for your small business? Let's share what works!",
    replies: 22,
    views: 389,
    lastActivity: "5 hours ago",
    tags: ["Marketing", "Digital", "Social Media"],
  },
  {
    id: "4",
    title: "Accessing business loans and funding",
    category: "Finance",
    author: "Chipo Madziva",
    authorId: "5",
    content: "Has anyone successfully accessed business loans or funding in Zimbabwe? What was your experience?",
    replies: 19,
    views: 512,
    lastActivity: "1 day ago",
    tags: ["Finance", "Funding", "Loans"],
  },
  {
    id: "5",
    title: "Mentorship opportunities for young entrepreneurs",
    category: "Mentorship",
    author: "Grace Mutasa",
    authorId: "1",
    content: "I'm looking to mentor young entrepreneurs. How can we create a structured mentorship program within UMC?",
    replies: 12,
    views: 278,
    lastActivity: "2 days ago",
    tags: ["Mentorship", "Youth", "Entrepreneurship"],
  },
]

export const mockReplies: Reply[] = [
  {
    id: "1",
    discussionId: "1",
    author: "Tendai Moyo",
    authorId: "2",
    content:
      "Great question! I always start by ensuring transparency with my clients. Being upfront about pricing and timelines has built trust.",
    timestamp: "2025-11-03T09:30:00",
    likes: 8,
  },
  {
    id: "2",
    discussionId: "1",
    author: "Rudo Ncube",
    authorId: "3",
    content:
      "I agree with Tendai. Also, I make it a point to give back to the community through our church. It keeps me grounded.",
    timestamp: "2025-11-03T10:15:00",
    likes: 12,
  },
  {
    id: "3",
    discussionId: "1",
    author: "Farai Chikwanha",
    authorId: "4",
    content:
      "One thing that has helped me is having an accountability partner from church who I can discuss business decisions with.",
    timestamp: "2025-11-03T11:00:00",
    likes: 6,
  },
]

export const discussionCategories = [
  "All Categories",
  "Business Ethics",
  "Faith & Business",
  "Marketing",
  "Finance",
  "Mentorship",
  "Technology",
  "Leadership",
  "General Discussion",
]

export interface ChurchUnit {
  id: string
  name: string
  type: "Conference" | "District" | "Circuit" | "Society"
  parentId?: string
  members: number
}

export const mockChurchHierarchy: ChurchUnit[] = [
  { id: "1", name: "Zimbabwe Conference", type: "Conference", members: 50000 },
  { id: "2", name: "Harare District", type: "District", parentId: "1", members: 15000 },
  { id: "3", name: "Bulawayo District", type: "District", parentId: "1", members: 12000 },
  { id: "4", name: "Mutare District", type: "District", parentId: "1", members: 8000 },
  { id: "5", name: "Harare Central Circuit", type: "Circuit", parentId: "2", members: 3000 },
  { id: "6", name: "Harare East Circuit", type: "Circuit", parentId: "2", members: 2500 },
  { id: "7", name: "Bulawayo West Circuit", type: "Circuit", parentId: "3", members: 2800 },
  { id: "8", name: "Gweru Circuit", type: "Circuit", parentId: "1", members: 2200 },
  { id: "9", name: "Masvingo Circuit", type: "Circuit", parentId: "1", members: 1800 },
]

export interface BusinessTestimony {
  id: string
  businessId: string
  authorId: string
  authorName: string
  title: string
  content: string
  score: number
  date: string
  helpful: number
  verified: boolean
}

export const mockBusinessTestimonies: BusinessTestimony[] = [
  {
    id: "1",
    businessId: "1",
    authorId: "2",
    authorName: "Tendai Moyo",
    title: "Excellent Service with Integrity",
    content:
      "Grace Catering provided exceptional service for our church conference. The food was delicious, delivery was on time, and they went above and beyond to accommodate our needs. Truly a blessing to work with!",
    score: 5,
    date: "2025-10-28",
    helpful: 12,
    verified: true,
  },
  {
    id: "2",
    businessId: "1",
    authorId: "3",
    authorName: "Farai Chikwanha",
    title: "Professional and Faith-Centered",
    content:
      "Used their services for a wedding. Not only was the food amazing, but their team prayed with us before the event. This is what faith-aligned business looks like!",
    score: 5,
    date: "2025-10-15",
    helpful: 8,
    verified: true,
  },
]

export interface VendorApplication {
  id: string
  eventId: string
  businessId: string
  businessName: string
  status: "pending" | "approved" | "rejected"
  boothPreference?: string
  productsOffered: string[]
  applicationDate: string
}

export const mockVendorApplications: VendorApplication[] = [
  {
    id: "1",
    eventId: "6",
    businessId: "1",
    businessName: "Grace Catering Services",
    status: "approved",
    boothPreference: "Food Court Area",
    productsOffered: ["Traditional Meals", "Snacks", "Beverages"],
    applicationDate: "2025-10-20",
  },
  {
    id: "2",
    eventId: "6",
    businessId: "4",
    businessName: "Blessed Hands Tailoring",
    status: "approved",
    boothPreference: "Fashion Section",
    productsOffered: ["Church Attire", "Traditional Wear", "Accessories"],
    applicationDate: "2025-10-22",
  },
]

export interface TravelShare {
  id: string
  eventId: string
  type: "transport" | "accommodation"
  offeredBy: string
  offererId: string
  from: string
  to?: string
  date: string
  capacity: number
  available: number
  cost?: string
  description: string
}

export const mockTravelShares: TravelShare[] = [
  {
    id: "1",
    eventId: "6",
    type: "transport",
    offeredBy: "Tapiwa Sibanda",
    offererId: "6",
    from: "Masvingo",
    to: "Harare",
    date: "2025-12-15",
    capacity: 15,
    available: 8,
    cost: "$5 per person",
    description: "Comfortable bus leaving at 6 AM, returning same day at 6 PM",
  },
  {
    id: "2",
    eventId: "6",
    type: "accommodation",
    offeredBy: "Grace Mutasa",
    offererId: "1",
    from: "Harare",
    date: "2025-12-14",
    capacity: 4,
    available: 2,
    description: "Spare rooms available for out-of-town attendees, near conference venue",
  },
]

export interface Devotional {
  id: string
  title: string
  author: string
  authorId: string
  date: string
  scripture: string
  content: string
  reflection: string
  prayer: string
  category: string
  views: number
  likes: number
}

export const mockDevotionals: Devotional[] = [
  {
    id: "1",
    title: "Faith in Business",
    author: "Rev. John Mutasa",
    authorId: "7",
    date: "2025-11-03",
    scripture: "Proverbs 16:3 - Commit to the LORD whatever you do, and he will establish your plans.",
    content:
      "In the marketplace, we often face pressure to compromise our values for profit. But God calls us to a higher standard. When we commit our business endeavors to Him, trusting in His guidance rather than worldly wisdom, He promises to establish our plans.",
    reflection:
      "Consider today: Are there areas in your business where you're tempted to cut corners? How can you recommit these areas to God's standards?",
    prayer:
      "Lord, help me to honor You in every business decision. Give me wisdom to choose integrity over profit, and faith to trust that You will provide. Amen.",
    category: "Business Ethics",
    views: 234,
    likes: 45,
  },
  {
    id: "2",
    title: "Stewardship and Success",
    author: "Pastor Grace Moyo",
    authorId: "8",
    date: "2025-11-02",
    scripture: "1 Peter 4:10 - Each of you should use whatever gift you have received to serve others.",
    content:
      "True success in business isn't measured by profit alone, but by how we steward the resources and opportunities God has given us. We are called to use our businesses as platforms for service, blessing our communities and advancing God's kingdom.",
    reflection:
      "How is your business serving others beyond just providing goods or services? What opportunities do you have to bless your community?",
    prayer:
      "Father, remind me that everything I have comes from You. Help me to be a faithful steward, using my business to serve others and glorify Your name. Amen.",
    category: "Stewardship",
    views: 189,
    likes: 38,
  },
]
