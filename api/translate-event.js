const languageNames = { en: 'English', uk: 'Ukrainian', ru: 'Russian' };

const send = (res, status, payload) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { error: 'Method not allowed.' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return send(res, 503, { error: 'AI translation is not configured yet. Add OPENAI_API_KEY to the hosting environment.' });
  }

  const { title, summary, details, serviceStops } = req.body || {};
  if (
    typeof title !== 'string' || title.length > 300 ||
    typeof summary !== 'string' || summary.length > 3000 ||
    typeof details !== 'string' || details.length > 12000 ||
    !Array.isArray(serviceStops) || serviceStops.length > 30 ||
    serviceStops.some((stop) => typeof stop !== 'string' || stop.length > 200)
  ) {
    return send(res, 400, { error: 'Please provide valid Turkish event text.' });
  }

  try {
    const aiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: 'Translate Turkish outdoor adventure event content accurately into English, Ukrainian, and Russian. Preserve names of people, brands, places, route names, numbers, dates, emojis, bullet formatting, and safety meaning. Return only JSON shaped as {"en":{"title":"","summary":"","details":"","serviceStops":[]},"uk":{"title":"","summary":"","details":"","serviceStops":[]},"ru":{"title":"","summary":"","details":"","serviceStops":[]}}.'
          },
          { role: 'user', content: JSON.stringify({ title, summary, details, serviceStops }) }
        ]
      })
    });
    const payload = await aiResponse.json();
    if (!aiResponse.ok) {
      return send(res, 502, { error: payload.error?.message || 'The translation service could not complete the request.' });
    }

    const content = payload.choices?.[0]?.message?.content;
    const translations = JSON.parse(content || '{}');
    for (const code of Object.keys(languageNames)) {
      const localized = translations[code];
      if (
        !localized || typeof localized.title !== 'string' ||
        typeof localized.summary !== 'string' || typeof localized.details !== 'string' ||
        !Array.isArray(localized.serviceStops) || localized.serviceStops.some((stop) => typeof stop !== 'string')
      ) {
        throw new Error(`Incomplete ${languageNames[code]} translation.`);
      }
    }

    return send(res, 200, { translations });
  } catch (error) {
    return send(res, 502, { error: error instanceof Error ? error.message : 'AI translation failed.' });
  }
}
