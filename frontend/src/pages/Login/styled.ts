// packages
import styled, { keyframes } from 'styled-components'

// local
import { COLORS } from '@/constants'

const gradientShift = keyframes`
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`

export const Background = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(-45deg, ${COLORS.background.gradient.join(', ')});
  background-size: 400% 400%;
  animation: ${gradientShift} 14s ease infinite;
  padding: 16px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse at 20% 50%, ${COLORS.glow.indigo} 0%, transparent 60%),
      radial-gradient(ellipse at 80% 20%, ${COLORS.glow.purple} 0%, transparent 55%),
      radial-gradient(ellipse at 60% 80%, ${COLORS.glow.blue}   0%, transparent 50%);
    pointer-events: none;
  }
`

export const GlassCard = styled.div`
  position: relative;
  width: 100%;
  max-width: 420px;
  background: ${COLORS.glass.bg};
  backdrop-filter: blur(28px) saturate(160%);
  -webkit-backdrop-filter: blur(28px) saturate(160%);
  border: 1px solid ${COLORS.glass.border};
  border-radius: 20px;
  padding: 48px 44px;
  box-shadow:
    0 24px 64px ${COLORS.shadow.card},
    inset 0 1px 0 ${COLORS.glass.inset};

  @media (max-width: 480px) {
    padding: 32px 24px;
    border-radius: 16px;
  }
`
