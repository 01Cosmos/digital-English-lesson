export interface Endpoint {
  kind: 'keyword' | 'card'
  id: string
}

export function isEndpoint(value: unknown): value is Endpoint {
  return typeof value === 'object' && value !== null && 'kind' in value && 'id' in value
}

export const endpointKey = ({ kind, id }: Endpoint) => `${kind}:${id}`
