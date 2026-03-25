export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  avatar: string;
  postsCount: number;
  followersCount: number;
  followingCount: number;
  isFollowing: boolean;
  joinDate: string;
  role: "admin" | "user";
}

export interface Story {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  seen: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  location?: string;
  image: string;
  caption: string;
  likes: number;
  liked: boolean;
  bookmarked: boolean;
  comments: Comment[];
  timestamp: string;
  likedBy: { username: string; avatar: string }[];
}

export interface Notification {
  id: string;
  type: "like" | "comment" | "follow" | "mention";
  userId: string;
  username: string;
  avatar: string;
  text: string;
  postImage?: string;
  timestamp: string;
  read: boolean;
  group: "today" | "week" | "earlier";
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export const SAMPLE_USERS: User[] = [
  {
    id: "u1",
    username: "aurora.lens",
    displayName: "Aurora Chen",
    bio: "✨ Capturing golden hours & city lights | 📍 San Francisco | Film + Digital",
    avatar: "https://i.pravatar.cc/150?img=1",
    postsCount: 248,
    followersCount: 12400,
    followingCount: 892,
    isFollowing: true,
    joinDate: "2022-03-15",
    role: "user",
  },
  {
    id: "u2",
    username: "marcos.vibes",
    displayName: "Marcos Rivera",
    bio: "🌊 Surf | 🏄 Adventure | 🌴 Bali → LA → anywhere with good waves",
    avatar: "https://i.pravatar.cc/150?img=2",
    postsCount: 134,
    followersCount: 8900,
    followingCount: 512,
    isFollowing: false,
    joinDate: "2021-07-20",
    role: "user",
  },
  {
    id: "u3",
    username: "nova.eats",
    displayName: "Nova Kim",
    bio: "🍜 Food stylist & photographer | Recipe testing daily | Seoul 🇰🇷",
    avatar: "https://i.pravatar.cc/150?img=3",
    postsCount: 421,
    followersCount: 34200,
    followingCount: 1100,
    isFollowing: true,
    joinDate: "2020-11-05",
    role: "user",
  },
  {
    id: "u4",
    username: "theo.frame",
    displayName: "Theo Williams",
    bio: "🎞️ Street photography | Leica M6 | Finding beauty in the mundane",
    avatar: "https://i.pravatar.cc/150?img=4",
    postsCount: 89,
    followersCount: 5600,
    followingCount: 340,
    isFollowing: false,
    joinDate: "2023-01-10",
    role: "user",
  },
  {
    id: "u5",
    username: "luna.creates",
    displayName: "Luna Patel",
    bio: "🎨 Digital artist & illustrator | Open for commissions | Mumbai ✨",
    avatar: "https://i.pravatar.cc/150?img=5",
    postsCount: 312,
    followersCount: 22100,
    followingCount: 780,
    isFollowing: true,
    joinDate: "2021-04-22",
    role: "user",
  },
  {
    id: "u6",
    username: "ryder.outdoors",
    displayName: "Ryder Moss",
    bio: "🏔️ Hiking | 🧗 Climbing | 🌲 PNW based | Leave no trace",
    avatar: "https://i.pravatar.cc/150?img=6",
    postsCount: 176,
    followersCount: 9800,
    followingCount: 420,
    isFollowing: false,
    joinDate: "2022-08-30",
    role: "user",
  },
  {
    id: "u7",
    username: "sofia.style",
    displayName: "Sofia Andrade",
    bio: "👗 Fashion | Minimal aesthetic | Thrift finds | São Paulo 🇧🇷",
    avatar: "https://i.pravatar.cc/150?img=7",
    postsCount: 567,
    followersCount: 48300,
    followingCount: 2100,
    isFollowing: true,
    joinDate: "2020-05-14",
    role: "admin",
  },
  {
    id: "u8",
    username: "kai.travels",
    displayName: "Kai Nakamura",
    bio: "✈️ 50+ countries | Travel photographer | Tokyo 🗾",
    avatar: "https://i.pravatar.cc/150?img=8",
    postsCount: 893,
    followersCount: 156000,
    followingCount: 1580,
    isFollowing: false,
    joinDate: "2019-12-01",
    role: "user",
  },
];

export const SAMPLE_STORIES: Story[] = [
  {
    id: "s1",
    userId: "u1",
    username: "aurora.lens",
    avatar: "https://i.pravatar.cc/150?img=1",
    seen: false,
  },
  {
    id: "s2",
    userId: "u3",
    username: "nova.eats",
    avatar: "https://i.pravatar.cc/150?img=3",
    seen: false,
  },
  {
    id: "s3",
    userId: "u5",
    username: "luna.creates",
    avatar: "https://i.pravatar.cc/150?img=5",
    seen: true,
  },
  {
    id: "s4",
    userId: "u7",
    username: "sofia.style",
    avatar: "https://i.pravatar.cc/150?img=7",
    seen: false,
  },
  {
    id: "s5",
    userId: "u2",
    username: "marcos.vibes",
    avatar: "https://i.pravatar.cc/150?img=2",
    seen: false,
  },
  {
    id: "s6",
    userId: "u8",
    username: "kai.travels",
    avatar: "https://i.pravatar.cc/150?img=8",
    seen: true,
  },
];

export const SAMPLE_POSTS: Post[] = [
  {
    id: "p1",
    userId: "u1",
    username: "aurora.lens",
    avatar: "https://i.pravatar.cc/150?img=1",
    location: "Golden Gate Bridge, SF",
    image: "https://picsum.photos/seed/pixelgram1/600/600",
    caption:
      "That golden hour magic never gets old 🌅 Three hours waiting for the perfect light, but worth every second. #GoldenHour #SanFrancisco #Photography #UrbanLandscape",
    likes: 2847,
    liked: false,
    bookmarked: false,
    timestamp: "3 hours ago",
    likedBy: [
      { username: "nova.eats", avatar: "https://i.pravatar.cc/150?img=3" },
      { username: "luna.creates", avatar: "https://i.pravatar.cc/150?img=5" },
    ],
    comments: [
      {
        id: "c1",
        userId: "u3",
        username: "nova.eats",
        avatar: "https://i.pravatar.cc/150?img=3",
        text: "Absolutely breathtaking shot! The colors are insane 🔥",
        timestamp: "2h",
      },
      {
        id: "c2",
        userId: "u5",
        username: "luna.creates",
        avatar: "https://i.pravatar.cc/150?img=5",
        text: "This is going in my inspiration folder immediately",
        timestamp: "1h",
      },
      {
        id: "c3",
        userId: "u8",
        username: "kai.travels",
        avatar: "https://i.pravatar.cc/150?img=8",
        text: "SF never looked better. Miss it!",
        timestamp: "45m",
      },
    ],
  },
  {
    id: "p2",
    userId: "u3",
    username: "nova.eats",
    avatar: "https://i.pravatar.cc/150?img=3",
    location: "Gwangjang Market, Seoul",
    image: "https://picsum.photos/seed/pixelgram2/600/600",
    caption:
      "Bibimbap at 7am hits differently when you watch the halmeoni make it fresh 🍚✨ The secret is in the gochujang ratio. #SeoulFood #KoreanCuisine #FoodPhotography #Bibimbap",
    likes: 5632,
    liked: true,
    bookmarked: true,
    timestamp: "5 hours ago",
    likedBy: [
      { username: "aurora.lens", avatar: "https://i.pravatar.cc/150?img=1" },
      { username: "sofia.style", avatar: "https://i.pravatar.cc/150?img=7" },
    ],
    comments: [
      {
        id: "c4",
        userId: "u7",
        username: "sofia.style",
        avatar: "https://i.pravatar.cc/150?img=7",
        text: "My mouth is literally watering right now",
        timestamp: "3h",
      },
      {
        id: "c5",
        userId: "u1",
        username: "aurora.lens",
        avatar: "https://i.pravatar.cc/150?img=1",
        text: "Book me a flight NOW 🛫",
        timestamp: "2h",
      },
    ],
  },
  {
    id: "p3",
    userId: "u2",
    username: "marcos.vibes",
    avatar: "https://i.pravatar.cc/150?img=2",
    location: "Uluwatu, Bali",
    image: "https://picsum.photos/seed/pixelgram3/600/600",
    caption:
      "Morning swell was pumping 🌊 4ft barrels at dawn with zero crowd. Days like this make the 4am alarm worth it. #Surfing #Bali #MorningSwell #SurfLife",
    likes: 1943,
    liked: false,
    bookmarked: false,
    timestamp: "8 hours ago",
    likedBy: [
      { username: "ryder.outdoors", avatar: "https://i.pravatar.cc/150?img=6" },
      { username: "kai.travels", avatar: "https://i.pravatar.cc/150?img=8" },
    ],
    comments: [
      {
        id: "c6",
        userId: "u6",
        username: "ryder.outdoors",
        avatar: "https://i.pravatar.cc/150?img=6",
        text: "Those barrels look perfect, stoked for you!",
        timestamp: "5h",
      },
    ],
  },
  {
    id: "p4",
    userId: "u5",
    username: "luna.creates",
    avatar: "https://i.pravatar.cc/150?img=5",
    location: "Mumbai, India",
    image: "https://picsum.photos/seed/pixelgram4/600/600",
    caption:
      "New illustration series dropping next week 🎨 This one took 40+ hours. Characters inspired by Mumbai street life at night. What do you think — warm palette or keep it cool? #DigitalArt #Illustration #MumbaiNights",
    likes: 8901,
    liked: true,
    bookmarked: false,
    timestamp: "12 hours ago",
    likedBy: [
      { username: "aurora.lens", avatar: "https://i.pravatar.cc/150?img=1" },
      { username: "theo.frame", avatar: "https://i.pravatar.cc/150?img=4" },
    ],
    comments: [
      {
        id: "c7",
        userId: "u4",
        username: "theo.frame",
        avatar: "https://i.pravatar.cc/150?img=4",
        text: "The linework on this is extraordinary",
        timestamp: "8h",
      },
      {
        id: "c8",
        userId: "u1",
        username: "aurora.lens",
        avatar: "https://i.pravatar.cc/150?img=1",
        text: "Warm palette!! The orange tones in your work are signature",
        timestamp: "6h",
      },
    ],
  },
  {
    id: "p5",
    userId: "u8",
    username: "kai.travels",
    avatar: "https://i.pravatar.cc/150?img=8",
    location: "Shibuya Crossing, Tokyo",
    image: "https://picsum.photos/seed/pixelgram5/600/600",
    caption:
      "The world's busiest crossing at 11pm — thousands of people, zero collisions. There's a rhythm to chaos here that I've never found anywhere else 🗼 #Tokyo #Shibuya #NightPhotography #Japan",
    likes: 24300,
    liked: false,
    bookmarked: true,
    timestamp: "1 day ago",
    likedBy: [
      { username: "theo.frame", avatar: "https://i.pravatar.cc/150?img=4" },
      { username: "aurora.lens", avatar: "https://i.pravatar.cc/150?img=1" },
    ],
    comments: [
      {
        id: "c9",
        userId: "u4",
        username: "theo.frame",
        avatar: "https://i.pravatar.cc/150?img=4",
        text: "The exposure time you must have used here — incredible",
        timestamp: "20h",
      },
      {
        id: "c10",
        userId: "u3",
        username: "nova.eats",
        avatar: "https://i.pravatar.cc/150?img=3",
        text: "Tokyo is calling my name again 😭",
        timestamp: "15h",
      },
    ],
  },
  {
    id: "p6",
    userId: "u6",
    username: "ryder.outdoors",
    avatar: "https://i.pravatar.cc/150?img=6",
    location: "Mount Rainier, WA",
    image: "https://picsum.photos/seed/pixelgram6/600/600",
    caption:
      "14,411ft above sea level and feeling everything 🏔️ Summit attempt #3 — finally made it. The wildflower meadows on the way up were something out of a dream. #MtRainier #Hiking #PNW #Summit",
    likes: 3210,
    liked: false,
    bookmarked: false,
    timestamp: "2 days ago",
    likedBy: [
      { username: "marcos.vibes", avatar: "https://i.pravatar.cc/150?img=2" },
      { username: "kai.travels", avatar: "https://i.pravatar.cc/150?img=8" },
    ],
    comments: [
      {
        id: "c11",
        userId: "u2",
        username: "marcos.vibes",
        avatar: "https://i.pravatar.cc/150?img=2",
        text: "Third attempt paid off!! Congrats legend 🙌",
        timestamp: "1d",
      },
    ],
  },
  {
    id: "p7",
    userId: "u7",
    username: "sofia.style",
    avatar: "https://i.pravatar.cc/150?img=7",
    location: "São Paulo, Brazil",
    image: "https://picsum.photos/seed/pixelgram7/600/600",
    caption:
      "This entire look is thrifted for under R$80 💚 Sustainability doesn't have to be expensive. GRWM in stories! #ThriftFinds #SustainableFashion #SaoPauloStyle #OOTD",
    likes: 12800,
    liked: true,
    bookmarked: true,
    timestamp: "2 days ago",
    likedBy: [
      { username: "luna.creates", avatar: "https://i.pravatar.cc/150?img=5" },
      { username: "nova.eats", avatar: "https://i.pravatar.cc/150?img=3" },
    ],
    comments: [
      {
        id: "c12",
        userId: "u5",
        username: "luna.creates",
        avatar: "https://i.pravatar.cc/150?img=5",
        text: "Under R$80?! You have to share the shops 😩",
        timestamp: "1d",
      },
      {
        id: "c13",
        userId: "u3",
        username: "nova.eats",
        avatar: "https://i.pravatar.cc/150?img=3",
        text: "The bag!! Where is it from??",
        timestamp: "22h",
      },
    ],
  },
  {
    id: "p8",
    userId: "u4",
    username: "theo.frame",
    avatar: "https://i.pravatar.cc/150?img=4",
    location: "Brooklyn, New York",
    image: "https://picsum.photos/seed/pixelgram8/600/600",
    caption:
      "The way afternoon light splits through fire escape ladders on Myrtle Ave — a new favorite corner. Shooting on Kodak Portra 400 lately and the grain is everything 🎞️ #StreetPhotography #FilmPhotography #Brooklyn #NYC",
    likes: 4567,
    liked: false,
    bookmarked: false,
    timestamp: "3 days ago",
    likedBy: [
      { username: "aurora.lens", avatar: "https://i.pravatar.cc/150?img=1" },
      { username: "kai.travels", avatar: "https://i.pravatar.cc/150?img=8" },
    ],
    comments: [
      {
        id: "c14",
        userId: "u1",
        username: "aurora.lens",
        avatar: "https://i.pravatar.cc/150?img=1",
        text: "Portra 400 is just unbeatable for this kind of light",
        timestamp: "2d",
      },
      {
        id: "c15",
        userId: "u8",
        username: "kai.travels",
        avatar: "https://i.pravatar.cc/150?img=8",
        text: "Film photography twitter/ig is the best corner of the internet",
        timestamp: "2d",
      },
    ],
  },
];

export const SAMPLE_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    type: "like",
    userId: "u3",
    username: "nova.eats",
    avatar: "https://i.pravatar.cc/150?img=3",
    text: "liked your photo.",
    postImage: "https://picsum.photos/seed/pixelgram1/100/100",
    timestamp: "2m ago",
    read: false,
    group: "today",
  },
  {
    id: "n2",
    type: "follow",
    userId: "u8",
    username: "kai.travels",
    avatar: "https://i.pravatar.cc/150?img=8",
    text: "started following you.",
    timestamp: "15m ago",
    read: false,
    group: "today",
  },
  {
    id: "n3",
    type: "comment",
    userId: "u5",
    username: "luna.creates",
    avatar: "https://i.pravatar.cc/150?img=5",
    text: 'commented: "This is stunning, the light is perfect!"',
    postImage: "https://picsum.photos/seed/pixelgram1/100/100",
    timestamp: "1h ago",
    read: false,
    group: "today",
  },
  {
    id: "n4",
    type: "mention",
    userId: "u7",
    username: "sofia.style",
    avatar: "https://i.pravatar.cc/150?img=7",
    text: "mentioned you in a comment.",
    postImage: "https://picsum.photos/seed/pixelgram7/100/100",
    timestamp: "3h ago",
    read: true,
    group: "today",
  },
  {
    id: "n5",
    type: "like",
    userId: "u2",
    username: "marcos.vibes",
    avatar: "https://i.pravatar.cc/150?img=2",
    text: "liked your photo.",
    postImage: "https://picsum.photos/seed/pixelgram4/100/100",
    timestamp: "1d ago",
    read: true,
    group: "week",
  },
  {
    id: "n6",
    type: "follow",
    userId: "u4",
    username: "theo.frame",
    avatar: "https://i.pravatar.cc/150?img=4",
    text: "started following you.",
    timestamp: "2d ago",
    read: true,
    group: "week",
  },
  {
    id: "n7",
    type: "comment",
    userId: "u6",
    username: "ryder.outdoors",
    avatar: "https://i.pravatar.cc/150?img=6",
    text: 'commented: "Amazing composition, love the depth!"',
    postImage: "https://picsum.photos/seed/pixelgram3/100/100",
    timestamp: "4d ago",
    read: true,
    group: "week",
  },
  {
    id: "n8",
    type: "like",
    userId: "u1",
    username: "aurora.lens",
    avatar: "https://i.pravatar.cc/150?img=1",
    text: "and 47 others liked your photo.",
    postImage: "https://picsum.photos/seed/pixelgram5/100/100",
    timestamp: "1w ago",
    read: true,
    group: "earlier",
  },
];

export const SAMPLE_CONVERSATIONS: Conversation[] = [
  {
    id: "cv1",
    userId: "u3",
    username: "nova.eats",
    avatar: "https://i.pravatar.cc/150?img=3",
    lastMessage: "That recipe looks incredible btw 🔥",
    lastMessageTime: "2m",
    unreadCount: 3,
    messages: [
      {
        id: "m1",
        senderId: "me",
        text: "Hey! Love your Seoul content",
        timestamp: "10:30 AM",
        read: true,
      },
      {
        id: "m2",
        senderId: "u3",
        text: "Thank you so much! It was such an amazing trip",
        timestamp: "10:32 AM",
        read: true,
      },
      {
        id: "m3",
        senderId: "me",
        text: "What camera do you shoot with?",
        timestamp: "10:35 AM",
        read: true,
      },
      {
        id: "m4",
        senderId: "u3",
        text: "Sony A7IV mostly! But for food I also use a macro lens",
        timestamp: "10:36 AM",
        read: true,
      },
      {
        id: "m5",
        senderId: "u3",
        text: "That recipe looks incredible btw 🔥",
        timestamp: "10:40 AM",
        read: false,
      },
    ],
  },
  {
    id: "cv2",
    userId: "u7",
    username: "sofia.style",
    avatar: "https://i.pravatar.cc/150?img=7",
    lastMessage: "We should definitely collab on this!",
    lastMessageTime: "1h",
    unreadCount: 1,
    messages: [
      {
        id: "m6",
        senderId: "u7",
        text: "Hey!! Loved your latest shots",
        timestamp: "Yesterday",
        read: true,
      },
      {
        id: "m7",
        senderId: "me",
        text: "Thank you! Big fan of your aesthetic too",
        timestamp: "Yesterday",
        read: true,
      },
      {
        id: "m8",
        senderId: "u7",
        text: "We should definitely collab on this!",
        timestamp: "1h ago",
        read: false,
      },
    ],
  },
  {
    id: "cv3",
    userId: "u8",
    username: "kai.travels",
    avatar: "https://i.pravatar.cc/150?img=8",
    lastMessage: "Tokyo in March is peak season, highly recommend",
    lastMessageTime: "3h",
    unreadCount: 0,
    messages: [
      {
        id: "m9",
        senderId: "me",
        text: "Planning a trip to Japan, any tips?",
        timestamp: "3h ago",
        read: true,
      },
      {
        id: "m10",
        senderId: "u8",
        text: "Tokyo in March is peak season, highly recommend",
        timestamp: "3h ago",
        read: true,
      },
    ],
  },
  {
    id: "cv4",
    userId: "u1",
    username: "aurora.lens",
    avatar: "https://i.pravatar.cc/150?img=1",
    lastMessage: "The golden gate shot came out amazing!",
    lastMessageTime: "1d",
    unreadCount: 0,
    messages: [
      {
        id: "m11",
        senderId: "u1",
        text: "The golden gate shot came out amazing!",
        timestamp: "1d ago",
        read: true,
      },
      {
        id: "m12",
        senderId: "me",
        text: "Right?! Waited 3 hours for that light haha",
        timestamp: "1d ago",
        read: true,
      },
    ],
  },
  {
    id: "cv5",
    userId: "u5",
    username: "luna.creates",
    avatar: "https://i.pravatar.cc/150?img=5",
    lastMessage: "Check out my new piece when you get a sec",
    lastMessageTime: "2d",
    unreadCount: 0,
    messages: [
      {
        id: "m13",
        senderId: "u5",
        text: "Check out my new piece when you get a sec",
        timestamp: "2d ago",
        read: true,
      },
      {
        id: "m14",
        senderId: "me",
        text: "Just saw it, the linework is INSANE 😍",
        timestamp: "2d ago",
        read: true,
      },
    ],
  },
];
