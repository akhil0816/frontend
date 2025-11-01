// Sample data for ongoing events

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  organizer: string;
  image: string;
  registrationLink?: string;
}

export const events: Event[] = [
  {
    id: 'event1',
    title: 'Annual Tech Symposium',
    date: '2025-05-15',
    time: '10:00 AM - 4:00 PM',
    location: 'Main Auditorium',
    description: 'Join us for the annual technology symposium featuring keynote speakers from leading tech companies and innovative project presentations by students.',
    organizer: 'Computer Science Department',
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    registrationLink: '#register'
  },
  {
    id: 'event2',
    title: 'Cultural Fest - Rhythms 2025',
    date: '2025-04-10',
    time: '5:00 PM - 9:00 PM',
    location: 'Open Air Theatre',
    description: 'Experience the vibrant cultural diversity through dance, music, and theatrical performances at our annual cultural festival.',
    organizer: 'Cultural Committee',
    image: 'https://images.pexels.com/photos/2263436/pexels-photo-2263436.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    registrationLink: '#register'
  },
  {
    id: 'event3',
    title: 'Hackathon 2025',
    date: '2025-05-25',
    time: '9:00 AM - 9:00 PM',
    location: 'Innovation Hub',
    description: '24-hour coding challenge to build innovative solutions for real-world problems. Open to all students with attractive prizes for winners.',
    organizer: 'Robotics Club & Computer Science Department',
    image: 'https://images.pexels.com/photos/7096/people-woman-coffee-meeting.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    registrationLink: '#register'
  },
  {
    id: 'event4',
    title: 'Photography Workshop',
    date: '2025-04-18',
    time: '2:00 PM - 5:00 PM',
    location: 'Camera Club Hall',
    description: 'Learn professional photography techniques from industry experts. Bring your own camera for hands-on practice sessions.',
    organizer: 'Camera Club',
    image: 'https://images.pexels.com/photos/1181772/pexels-photo-1181772.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    registrationLink: '#register'
  },
  {
    id: 'event5',
    title: 'Literature Fest - Words Matter',
    date: '2025-04-22',
    time: '11:00 AM - 3:00 PM',
    location: 'Central Library',
    description: 'A celebration of literary arts featuring poetry readings, book discussions, and writing competitions.',
    organizer: 'Literary Club',
    image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    registrationLink: '#register'
  }
];