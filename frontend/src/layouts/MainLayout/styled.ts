// packages
import styled from 'styled-components'

// local
import { COLORS } from '@/constants'

export const Nav = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  background: rgba(13, 13, 26, 0.75);
  backdrop-filter: blur(16px) saturate(160%);
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  border-bottom: 1px solid ${COLORS.glass.border};

  @media (max-width: 480px) {
    padding: 0 16px;
  }
`

export const Logo = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: ${COLORS.text.primary};
  letter-spacing: -0.3px;
`

export const UserRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const UserName = styled.span`
  font-size: 13px;
  color: ${COLORS.text.subtitle};

  @media (max-width: 400px) {
    display: none;
  }
`
