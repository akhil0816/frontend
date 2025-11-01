// Sample data for college clubs

export interface Club {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  foundedYear: string;
  meetingSchedule: string;
  location: string;
  president: string;
  email: string;
  logo: string;
  coverImage: string;
  images: string[];
  achievements: string[];
  upcomingEvents: {
    title: string;
    date: string;
  }[];
}

export const clubs: Club[] = [
  {
    id: 'camera',
    name: 'Camera Club',
    shortDescription: 'Capturing moments and creating memories through photography.',
    fullDescription: 'The Camera Club at MLRIT is dedicated to promoting the art and craft of photography. Our club provides a platform for photography enthusiasts to learn, share, and improve their skills. We organize regular workshops, photo walks, and exhibitions to showcase the talent of our members. Whether you\'re a beginner or an experienced photographer, our club welcomes everyone with a passion for capturing moments through the lens.',
    foundedYear: '2010',
    meetingSchedule: 'Every Saturday, 2:00 PM',
    location: 'Visual Arts Building, Room 204',
    president: 'Rajesh Kumar',
    email: 'camera@mlrit.edu',
    logo: 'https://images.pexels.com/photos/1983037/pexels-photo-1983037.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    coverImage: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/1497430/pexels-photo-1497430.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/4048182/pexels-photo-4048182.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    achievements: [
      'Won first place in the Inter-College Photography Competition 2024',
      'Published a photography book featuring works by club members',
      'Organized a successful charity photo exhibition raising funds for education'
    ],
    upcomingEvents: [
      { title: 'Night Photography Workshop', date: '2025-04-18' },
      { title: 'Annual Photo Exhibition', date: '2025-05-10' }
    ]
  },
  {
    id: 'scope',
    name: 'Scope Club',
    shortDescription: 'Expanding horizons through research and innovation.',
    fullDescription: 'The Scope Club focuses on academic research, innovation, and intellectual development. We provide students with opportunities to engage in research projects, participate in academic conferences, and develop critical thinking skills. Our club organizes research seminars, workshops on research methodologies, and academic writing sessions. We collaborate with faculty members and industry experts to guide students in their research endeavors and help them publish their work in reputed journals.',
    foundedYear: '2012',
    meetingSchedule: 'Every Wednesday, 4:00 PM',
    location: 'Research Center, Room 105',
    president: 'Priya Sharma',
    email: 'scope@mlrit.edu',
    logo: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    coverImage: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/4126724/pexels-photo-4126724.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/8199562/pexels-photo-8199562.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    achievements: [
      'Published 15 research papers in international journals',
      'Received research grant of ₹10 lakhs from government agencies',
      'Organized National Conference on Emerging Technologies'
    ],
    upcomingEvents: [
      { title: 'Research Methodology Workshop', date: '2025-04-25' },
      { title: 'Academic Writing Seminar', date: '2025-05-05' }
    ]
  },
  {
    id: 'squad',
    name: 'Squad Club',
    shortDescription: 'Building teamwork, leadership, and community service.',
    fullDescription: 'The Squad Club is dedicated to developing leadership skills, promoting teamwork, and encouraging community service among students. We organize various activities that help students build their confidence, communication skills, and ability to work in teams. Our initiatives include leadership workshops, team-building exercises, and community outreach programs. We believe in the power of collective action and strive to make a positive impact on our campus and the surrounding community through our service projects.',
    foundedYear: '2015',
    meetingSchedule: 'Every Friday, 3:00 PM',
    location: 'Student Activity Center, Room 301',
    president: 'Arjun Reddy',
    email: 'squad@mlrit.edu',
    logo: 'https://images.pexels.com/photos/3228766/pexels-photo-3228766.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    coverImage: 'https://images.pexels.com/photos/6202861/pexels-photo-6202861.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/6146929/pexels-photo-6146929.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/6146931/pexels-photo-6146931.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/7551443/pexels-photo-7551443.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3184327/pexels-photo-3184327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    achievements: [
      'Organized blood donation camps collecting over 500 units',
      'Led campus cleanliness drives involving 300+ volunteers',
      'Conducted leadership workshops for 1000+ students'
    ],
    upcomingEvents: [
      { title: 'Leadership Development Workshop', date: '2025-04-20' },
      { title: 'Community Service Day', date: '2025-05-15' }
    ]
  },
  {
    id: 'ewb',
    name: 'EWB Club',
    shortDescription: 'Engineers Without Borders - Designing solutions for global challenges.',
    fullDescription: 'Engineers Without Borders (EWB) at MLRIT is committed to designing and implementing sustainable engineering projects that address local and global challenges. Our club brings together students from various engineering disciplines to work on real-world problems related to water, energy, infrastructure, and more. We collaborate with communities, NGOs, and other stakeholders to develop appropriate technologies and solutions. Through our projects, members gain hands-on experience while making a meaningful impact on society.',
    foundedYear: '2013',
    meetingSchedule: 'Every Monday, 5:00 PM',
    location: 'Engineering Block, Room E204',
    president: 'Sundar Pichai',
    email: 'ewb@mlrit.edu',
    logo: 'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    coverImage: 'https://images.pexels.com/photos/159751/book-address-book-learning-read-159751.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3862353/pexels-photo-3862353.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/7550303/pexels-photo-7550303.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    achievements: [
      'Implemented water purification systems in 5 rural villages',
      'Designed and built solar-powered lighting for underprivileged schools',
      'Received national recognition for sustainable engineering solutions'
    ],
    upcomingEvents: [
      { title: 'Sustainable Design Workshop', date: '2025-04-22' },
      { title: 'Project Implementation Visit', date: '2025-05-20' }
    ]
  },
  {
    id: 'literary',
    name: 'Literary Club',
    shortDescription: 'Promoting reading, writing, and literary appreciation.',
    fullDescription: 'The Literary Club at MLRIT is a haven for book lovers, writers, and literary enthusiasts. We foster a culture of reading, creative writing, and critical thinking through various activities such as book discussions, writing workshops, poetry slams, and literary competitions. Our club provides a platform for students to express themselves through words, develop their writing skills, and appreciate literary works from different genres and cultures. We also publish an annual literary magazine featuring original works by our members.',
    foundedYear: '2008',
    meetingSchedule: 'Every Tuesday, 4:30 PM',
    location: 'Central Library, Discussion Room',
    president: 'Meera Iyer',
    email: 'literary@mlrit.edu',
    logo: 'https://images.pexels.com/photos/904620/pexels-photo-904620.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    coverImage: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/6980429/pexels-photo-6980429.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/7601416/pexels-photo-7601416.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/3184633/pexels-photo-3184633.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    achievements: [
      'Published 10 editions of the annual literary magazine "Inkwell"',
      'Organized successful literary festivals featuring renowned authors',
      'Won multiple awards in inter-college writing competitions'
    ],
    upcomingEvents: [
      { title: 'Creative Writing Workshop', date: '2025-04-15' },
      { title: 'Poetry Slam Competition', date: '2025-05-08' }
    ]
  },
  {
    id: 'robotics',
    name: 'Robotics Club',
    shortDescription: 'Building the future through robotics and automation.',
    fullDescription: 'The Robotics Club at MLRIT is dedicated to exploring the exciting field of robotics and automation. We provide hands-on experience in designing, building, and programming robots. Our activities include workshops on robotics fundamentals, project-based learning, and participation in robotics competitions. The club has state-of-the-art equipment and resources for students to experiment with various aspects of robotics such as mechanical design, electronics, programming, and artificial intelligence. We encourage innovation and problem-solving through challenging robotics projects.',
    foundedYear: '2011',
    meetingSchedule: 'Every Thursday, 5:30 PM',
    location: 'Innovation Lab, Tech Building',
    president: 'Karthik Raman',
    email: 'robotics@mlrit.edu',
    logo: 'https://images.pexels.com/photos/2085831/pexels-photo-2085831.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    coverImage: 'https://images.pexels.com/photos/8566456/pexels-photo-8566456.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/1251822/pexels-photo-1251822.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/5726593/pexels-photo-5726593.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/6153354/pexels-photo-6153354.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/8566477/pexels-photo-8566477.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    achievements: [
      'Won 1st place in National Robotics Championship 2024',
      'Developed an autonomous rescue robot for disaster management',
      'Published research papers on robotics innovations'
    ],
    upcomingEvents: [
      { title: 'Robotics Workshop for Beginners', date: '2025-04-30' },
      { title: 'Inter-College Robotics Competition', date: '2025-05-25' }
    ]
  },
  {
    id: 'nss',
    name: 'NSS Club',
    shortDescription: 'National Service Scheme - Serving the community, developing leadership.',
    fullDescription: 'The National Service Scheme (NSS) unit at MLRIT is committed to community service and social development. We engage students in various service activities that benefit society while developing their personality through community work. Our initiatives include health camps, environmental conservation drives, educational programs for underprivileged children, and disaster relief efforts. The NSS unit provides students with opportunities to understand social issues, develop empathy, and contribute to nation-building through voluntary service. We follow the NSS motto of "Not Me, But You" in all our endeavors.',
    foundedYear: '2007',
    meetingSchedule: 'Every Saturday, 10:00 AM',
    location: 'NSS Office, Administrative Block',
    president: 'Ravi Kishore',
    email: 'nss@mlrit.edu',
    logo: 'https://images.pexels.com/photos/6197116/pexels-photo-6197116.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    coverImage: 'https://images.pexels.com/photos/6197117/pexels-photo-6197117.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    images: [
      'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/6197095/pexels-photo-6197095.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/6197094/pexels-photo-6197094.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      'https://images.pexels.com/photos/6197114/pexels-photo-6197114.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
    ],
    achievements: [
      'Planted 10,000+ trees through environmental conservation drives',
      'Conducted literacy programs benefiting 5000+ underprivileged children',
      'Received Best NSS Unit Award at the state level'
    ],
    upcomingEvents: [
      { title: 'Blood Donation Camp', date: '2025-04-12' },
      { title: 'Rural Immersion Program', date: '2025-05-18' }
    ]
  }
];