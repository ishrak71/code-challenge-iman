// packages
import styled, { keyframes } from 'styled-components'

// local
import { COLORS } from '@/constants'

const gradientShift = keyframes`
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`

export const PageWrapper = styled.div`
  height: calc(100vh - 64px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  background: linear-gradient(-45deg, ${COLORS.background.gradient.join(', ')});
  background-size: 400% 400%;
  animation: ${gradientShift} 20s ease infinite;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse at 15% 40%, ${COLORS.glow.indigo} 0%, transparent 55%),
      radial-gradient(ellipse at 85% 15%, ${COLORS.glow.purple} 0%, transparent 50%),
      radial-gradient(ellipse at 50% 85%, ${COLORS.glow.blue}   0%, transparent 50%);
    pointer-events: none;
  }
`

export const Content = styled.div`
  position: relative;
  width: 100%;
  max-width: 520px;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Greeting = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: ${COLORS.text.primary};
  margin: 0 0 8px;
  letter-spacing: -0.5px;
  text-align: center;
`

export const Subtitle = styled.p`
  font-size: 14px;
  color: ${COLORS.text.subtitle};
  margin: 0 0 40px;
  text-align: center;
`

export const EmptyState = styled.div`
  margin-top: 48px;
  text-align: center;
  color: ${COLORS.text.muted};
  font-size: 14px;
`
