import type { Access, FieldAccess } from 'payload'

export const authenticated: Access = ({ req: { user } }) => Boolean(user)
export const anyone: Access = () => true
export const authenticatedField: FieldAccess = ({ req: { user } }) => Boolean(user)

/** Published docs for the public, everything for logged-in editors. */
export const authenticatedOrPublished: Access = ({ req: { user } }) => {
  if (user) return true
  return { _status: { equals: 'published' } }
}
