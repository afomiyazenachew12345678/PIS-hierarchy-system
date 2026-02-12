import { Employee } from './models/types';
import { Department } from './models/types';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Chief Executive Officer',
    department: Department.OPERATIONS,
    managerId: null,
    email: 'sarah.chen@pis-corp.com',
    avatar: 'https://picsum.photos/seed/sarah/200',
    joinDate: '2020-01-15',
    bio: 'Visionary leader with 15+ years of experience in tech scaling.'
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    role: 'VP of Engineering',
    department: Department.ENGINEERING,
    managerId: '1',
    email: 'm.rodriguez@pis-corp.com',
    avatar: 'https://picsum.photos/seed/michael/200',
    joinDate: '2020-03-10'
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Chief Design Officer',
    department: Department.DESIGN,
    managerId: '1',
    email: 'emily.w@pis-corp.com',
    avatar: 'https://picsum.photos/seed/emily/200',
    joinDate: '2020-02-20'
  },
  {
    id: '4',
    name: 'David Kim',
    role: 'Engineering Manager',
    department: Department.ENGINEERING,
    managerId: '2',
    email: 'david.k@pis-corp.com',
    avatar: 'https://picsum.photos/seed/david/200',
    joinDate: '2021-05-12'
  },
  {
    id: '5',
    name: 'Jessica Lee',
    role: 'Senior Product Designer',
    department: Department.DESIGN,
    managerId: '3',
    email: 'jessica.l@pis-corp.com',
    avatar: 'https://picsum.photos/seed/jessica/200',
    joinDate: '2021-08-30'
  },
  {
    id: '6',
    name: 'Alex Thompson',
    role: 'Backend Developer',
    department: Department.ENGINEERING,
    managerId: '4',
    email: 'alex.t@pis-corp.com',
    avatar: 'https://picsum.photos/seed/alex/200',
    joinDate: '2022-11-05'
  },
  {
    id: '7',
    name: 'Sophia Martinez',
    role: 'Frontend Developer',
    department: Department.ENGINEERING,
    managerId: '4',
    email: 'sophia.m@pis-corp.com',
    avatar: 'https://picsum.photos/seed/sophia/200',
    joinDate: '2023-01-20'
  }
];
