// TypeScript ticketing utility library (build variant 2)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-ticketing-token-123'

export interface TicketingOptions {
  name: string
  tags?: any // 'any' weakens typing (smell)
}

export function createTicketing(opts: TicketingOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
