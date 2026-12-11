import { EventTranslations, LocalizedEventContent } from '../types/event';

type EventText = Pick<LocalizedEventContent, 'title' | 'summary' | 'details' | 'serviceStops'>;

export const translateEventContent = async (source: EventText): Promise<EventTranslations> => {
  const response = await fetch('/api/translate-event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(source)
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || 'Event translation is unavailable.');
  }

  return result.translations as EventTranslations;
};
