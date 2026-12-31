export const NOTICES = { created: 'Позицію додано.', updated: 'Зміни збережено.', deleted: 'Позицію видалено.', unchanged: 'Змін немає.' } as const;
export type NoticeKey = keyof typeof NOTICES;
export function readNotice(raw: string | null): NoticeKey | null {
  return raw !== null && Object.prototype.hasOwnProperty.call(NOTICES, raw) ? (raw as NoticeKey) : null;
}
