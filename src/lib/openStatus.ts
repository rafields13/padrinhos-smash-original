// Horário de funcionamento: Ter–Dom, 18h00 às 22h30. Segunda fechada.
const OPEN_DAYS = new Set<number>([0, 2, 3, 4, 5, 6]); // 0=Dom, 1=Seg, ..., 6=Sáb
const OPEN_TIME_MIN = 18 * 60;
const CLOSE_TIME_MIN = 22 * 60 + 30;

const WEEKDAY_LABELS = [
  'domingo',
  'segunda',
  'terça',
  'quarta',
  'quinta',
  'sexta',
  'sábado',
];

export interface OpenStatus {
  isOpen: boolean;
  label: string;
}

export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  if (OPEN_DAYS.has(day) && minutes >= OPEN_TIME_MIN && minutes < CLOSE_TIME_MIN) {
    return { isOpen: true, label: 'Aberto agora · até 22h30' };
  }

  // Fechado, mas ainda vai abrir hoje
  if (OPEN_DAYS.has(day) && minutes < OPEN_TIME_MIN) {
    return { isOpen: false, label: 'Fechado · abre hoje às 18h' };
  }

  // Procura o próximo dia aberto (1 a 7 dias à frente)
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (day + offset) % 7;
    if (OPEN_DAYS.has(nextDay)) {
      const when = offset === 1 ? 'amanhã' : WEEKDAY_LABELS[nextDay];
      return { isOpen: false, label: `Fechado · abre ${when} às 18h` };
    }
  }

  return { isOpen: false, label: 'Fechado' };
}
