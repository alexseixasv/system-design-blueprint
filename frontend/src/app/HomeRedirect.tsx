import { Navigate } from 'react-router-dom'

/** Default entry: jump into the first masterclass module. */
export function HomeRedirect() {
  return <Navigate to="/masterclass/module-01" replace />
}
