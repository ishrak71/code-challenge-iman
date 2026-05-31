/**
 * PageLoader
 *
 * Full-screen centered spinner used as the Suspense fallback while a
 * lazy-loaded page chunk is being downloaded.
 *
 * @props - none
 */

// packages
import type { FC } from 'react'
import { Spin } from 'antd'

// same folder
import { Wrapper } from './styled'

const PageLoader: FC = () => {
  return (
    <Wrapper>
      <Spin size="large" />
    </Wrapper>
  )
}

export default PageLoader
