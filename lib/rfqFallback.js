// When a quote submission fails the visitor must still be able to reach the trade desk. The raw PostgREST
// body (e.g. {"code":"42501",...}) is never shown; instead a plain message plus a mailto: that carries
// what they typed, so one click sends the enquiry by email.
export const RFQ_DESK_EMAIL = 'export@egyptglobe.com'

export function rfqFailureMessage(status) {
  return status === 429
    ? 'Too many requests from your network just now — please wait a minute and try again, or email the export desk.'
    : 'We could not send your request just now. Your details are still in the form — please try again, or email the export desk and we will reply the same working day.'
}

export function rfqMailto(f = {}) {
  const lines = [
    ['Company', f.company], ['Contact', f.contact], ['Email', f.email], ['Phone', f.phone], ['Country', f.country],
    ['Commodity', f.commodity], ['Quantity', [f.quantity, f.unit].filter(Boolean).join(' ')],
    ['Incoterm', f.incoterm], ['Destination port', f.dest_port], ['Notes', f.message],
  ].filter(([, v]) => v && String(v).trim()).map(([k, v]) => `${k}: ${String(v).trim()}`)
  const subject = `Quote request${f.commodity ? ' — ' + String(f.commodity).trim() : ''}`
  return `mailto:${RFQ_DESK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}
