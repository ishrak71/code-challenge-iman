// packages
import styled, { keyframes } from 'styled-components'

// local
import { COLORS } from '@/constants'

const slide = keyframes`
  0%   { transform: translateX(-200%) scaleX(0.4); }
  100% { transform: translateX(300%) scaleX(0.6); }
`

export const Bar = styled.div<{ $active: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 9999;
  overflow: hidden;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transition: opacity 0.25s ease;
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 45%;
    height: 100%;
    background: linear-gradient(90deg, ${COLORS.brand.primary}, ${COLORS.brand.secondary}, ${COLORS.brand.sky});
    border-radius: 0 2px 2px 0;
    animation: ${slide} 1.1s ease-in-out infinite;
  }
`
