import type { Assignment, Employee, Site, Weekday } from '../types/types.ts';
import { parseTime } from '../utils/time.ts';

const MON_FRI: Weekday[] = [1, 2, 3, 4, 5];
const MON_WED_FRI: Weekday[] = [1, 3, 5];
const TUE_THU: Weekday[] = [2, 4];

export const employees: Employee[] = [
  {
    id: 'c1',
    name: 'Työntekijä A.',
    workdays: MON_FRI,
    shiftStart: parseTime('8:00'),
    shiftEnd: parseTime('16:00'),
  },
  {
    id: 'c2',
    name: 'Työntekijä B.',
    workdays: MON_FRI,
    shiftStart: parseTime('8:00'),
    shiftEnd: parseTime('16:00'),
  },
  {
    id: 'c3',
    name: 'Työntekijä C.',
    workdays: MON_FRI,
    shiftStart: parseTime('8:00'),
    shiftEnd: parseTime('16:00'),
  },
  {
    id: 'c4',
    name: 'Työntekijä D.',
    workdays: MON_FRI,
    shiftStart: parseTime('8:00'),
    shiftEnd: parseTime('16:00'),
  },
  {
    id: 'c5',
    name: 'Työntekijä E.',
    workdays: MON_FRI,
    shiftStart: parseTime('8:00'),
    shiftEnd: parseTime('16:00'),
  },
];

export const sites: Site[] = [
  {
    id: 's1',
    name: 'Toimisto',
    address: 'Kauppakatu',
    type: 'toimisto',
  },
  {
    id: 's2',
    name: 'As Oy Panimonkulma',
    address: 'Koivukatu',
    type: 'porraskäytävä',
  },
  {
    id: 's3',
    name: 'Päiväkoti',
    address: 'Päiväkodintie',
    type: 'päiväkoti',
  },
  {
    id: 's4',
    name: 'Hammaslääkäriasema',
    address: 'Rantakatu',
    type: 'terveydenhuolto',
  },
  {
    id: 's5',
    name: 'Kuntosali',
    address: 'Urheilutie',
    type: 'liikunta',
  },
  {
    id: 's6',
    name: 'Ravintola',
    address: 'Myllykatu',
    type: 'ravintola',
  },
  {
    id: 's7',
    name: 'As Oy Merikulma',
    address: 'Merikatu',
    type: 'porraskäytävä',
  },
  {
    id: 's8',
    name: 'Kirjasto',
    address: 'Itäkatu',
    type: 'julkinen',
  },
  {
    id: 's9',
    name: 'Logistiikkakeskus',
    address: 'Teollisuustie',
    type: 'teollisuus',
  },
  {
    id: 's10',
    name: 'Lääkärikeskus',
    address: 'Aallonkatu',
    type: 'terveydenhuolto',
  },
  {
    id: 's11',
    name: 'Koulu',
    address: 'Mäntyläntie',
    type: 'koulu',
  },
  {
    id: 's12',
    name: 'Autoliike',
    address: 'Moottorikatu',
    type: 'liiketila',
  },
  {
    id: 's13',
    name: 'As Oy Puistola',
    address: 'Puistokatu',
    type: 'porraskäytävä',
  },
  {
    id: 's14',
    name: 'Tilitoimisto',
    address: 'Pankkikatu',
    type: 'toimisto',
  },
  {
    id: 's15',
    name: 'Kauneushoitola',
    address: 'Kirkkokatu',
    type: 'liiketila',
  },
  {
    id: 's16',
    name: 'Liikekeskus',
    address: 'Torikatu',
    type: 'liiketila',
  },
];

type ScheduleRow = {
  employeeId: string;
  siteId: string;
  days: Weekday[];
  start: string;
  end: string;
  notes?: string;
};

// weekly schedule in a compact form; expanded below into individual assignments per weekday.
const schedule: ScheduleRow[] = [
  // Työntekijä A. (8–16)
  {
    employeeId: 'c1',
    siteId: 's1',
    days: MON_FRI,
    start: '8:00',
    end: '10:00',
    notes: 'Avain vartijalta aulasta',
  },
  {
    employeeId: 'c1',
    siteId: 's4',
    days: MON_WED_FRI,
    start: '10:30',
    end: '12:30',
    notes: 'Vastaanottohuoneet desinfioidaan',
  },
  {
    employeeId: 'c1',
    siteId: 's2',
    days: TUE_THU,
    start: '10:30',
    end: '13:00',
  },
  {
    employeeId: 'c1',
    siteId: 's10',
    days: MON_FRI,
    start: '13:30',
    end: '15:45',
  },

  // Työntekijä B. (8–16)
  {
    employeeId: 'c2',
    siteId: 's6',
    days: MON_FRI,
    start: '8:00',
    end: '9:30',
    notes: 'Valmis ennen kuin keittiö aukeaa',
  },
  {
    employeeId: 'c2',
    siteId: 's5',
    days: MON_WED_FRI,
    start: '10:00',
    end: '12:00',
  },
  {
    employeeId: 'c2',
    siteId: 's12',
    days: MON_WED_FRI,
    start: '12:30',
    end: '15:00',
  },
  {
    employeeId: 'c2',
    siteId: 's9',
    days: [2],
    start: '10:00',
    end: '14:00',
    notes: 'Lattianpesukone varastossa',
  },
  { employeeId: 'c2', siteId: 's5', days: [2], start: '14:30', end: '16:00' },
  { employeeId: 'c2', siteId: 's7', days: [4], start: '10:00', end: '12:00' },
  { employeeId: 'c2', siteId: 's9', days: [4], start: '12:30', end: '15:30' },

  // Työntekijä C. (8–16)
  {
    employeeId: 'c3',
    siteId: 's11',
    days: MON_FRI,
    start: '8:00',
    end: '11:00',
  },
  {
    employeeId: 'c3',
    siteId: 's8',
    days: MON_WED_FRI,
    start: '11:30',
    end: '13:00',
  },
  {
    employeeId: 'c3',
    siteId: 's13',
    days: TUE_THU,
    start: '11:30',
    end: '13:30',
  },
  {
    employeeId: 'c3',
    siteId: 's3',
    days: MON_FRI,
    start: '14:00',
    end: '16:00',
    notes: 'Vain hajusteettomat aineet',
  },

  // Työntekijä D. (9–17)
  {
    employeeId: 'c4',
    siteId: 's14',
    days: MON_FRI,
    start: '9:00',
    end: '11:00',
  },
  {
    employeeId: 'c4',
    siteId: 's9',
    days: MON_WED_FRI,
    start: '11:30',
    end: '14:00',
  },
  {
    employeeId: 'c4',
    siteId: 's15',
    days: TUE_THU,
    start: '11:30',
    end: '13:30',
  },
  {
    employeeId: 'c4',
    siteId: 's16',
    days: MON_FRI,
    start: '14:30',
    end: '16:00',
    notes: 'Yleiset tilat ja WC:t',
  },
];

export const assignments: Assignment[] = schedule.flatMap((row) =>
  row.days.map((weekday) => ({
    id: `a-${row.employeeId}-${row.siteId}-${weekday}-${row.start.replace(':', '')}`,
    employeeId: row.employeeId,
    siteId: row.siteId,
    weekday,
    start: parseTime(row.start),
    end: parseTime(row.end),
    ...(row.notes ? { notes: row.notes } : {}),
  })),
);
