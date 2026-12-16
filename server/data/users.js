// Mock users. Every password is "password123" (bcrypt hashes, cost 10).
const users = [
  {
    id: 1,
    name: 'Aleksa Milić',
    email: 'test@gmail.com',
    passwordHash:
      '$2b$10$6N/PKhUyE3B/EtPtohpLHu3auhldgT4bQStk6aYLDEpou2rj6cJQK',
    avatarUrl: 'https://placehold.co/200x200?text=AM',
    createdAt: '2026-09-14T10:21:00.000Z',
  },
  {
    id: 2,
    name: 'Mina Jović',
    email: 'mina@recipehub.test',
    passwordHash:
      '$2b$10$3BWaYFJMEHW50MR6uqR84uM3PNUDKPXeQFd7zD5WyBxzLVAYlcUJm',
    avatarUrl: 'https://placehold.co/200x200?text=MJ',
    createdAt: '2026-09-20T15:02:00.000Z',
  },
  {
    id: 3,
    name: 'Luka Petrović',
    email: 'luka@recipehub.test',
    passwordHash:
      '$2b$10$WEbg0wpRNGBoRksxJJ0aNOlUcefDp7KHRI2KYgv4irvArDuUEpdra',
    avatarUrl: 'https://placehold.co/200x200?text=LP',
    createdAt: '2026-10-03T08:45:00.000Z',
  },
  {
    id: 4,
    name: 'Sara Nikolić',
    email: 'sara@recipehub.test',
    passwordHash:
      '$2b$10$zvM66rLKdZU7REJBLFGgVO9bhCZox5qiMePtqc/IW6D.IVh8g3fey',
    avatarUrl: null,
    createdAt: '2026-10-27T19:30:00.000Z',
  },
  {
    id: 5,
    name: 'Marko Ilić',
    email: 'marko@recipehub.test',
    passwordHash:
      '$2b$10$rB9shLvRqDiT27rU20ubbO5YFFVr/hz9Ty6nWzN02F07s8g.ylxm6',
    avatarUrl: 'https://placehold.co/200x200?text=MI',
    createdAt: '2026-11-18T12:10:00.000Z',
  },
];

export default users;
