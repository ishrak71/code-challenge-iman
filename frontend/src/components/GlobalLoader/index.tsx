/**
 * GlobalLoader
 *
 * Fixed top-of-viewport progress bar that automatically activates whenever
 * any TanStack Query fetch or mutation is in flight across the entire app.
 *
 * @props - none
 */

// packages
import type { FC } from 'react'
import { useIsFetching, useIsMutating } from '@tanstack/react-query'

// same folder
import { Bar } from './styled'

const GlobalLoader: FC = () => {
  const fetching = useIsFetching()
  const mutating = useIsMutating()

  return <Bar $active={fetching > 0 || mutating > 0} />
}

export default GlobalLoader
