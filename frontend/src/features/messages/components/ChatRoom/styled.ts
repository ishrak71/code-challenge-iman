// packages
import styled from 'styled-components'

// local
import { COLORS } from '@/constants'

export const Panel = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 320px;
  z-index: 200;
  background: rgba(13, 13, 26, 0.85);
  backdrop-filter: blur(24px) saturate(160%);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
  border: 1px solid ${COLORS.glass.border};
  border-radius: 16px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (max-width: 480px) {
    width: calc(100vw - 32px);
    right: 16px;
    bottom: 16px;
  }
`

export const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  cursor: pointer;
  border-bottom: 1px solid ${COLORS.glass.border};
  user-select: none;

  &:hover {
    background: rgba(255, 255, 255, 0.04);
  }
`

export const PanelTitle = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${COLORS.text.primary};
`

export const ToggleIcon = styled.span<{ $open: boolean }>`
  color: ${COLORS.text.dim};
  font-size: 11px;
  transition: transform 0.2s ease;
  transform: ${({ $open }) => ($open ? 'rotate(0deg)' : 'rotate(180deg)')};
`

export const StatusDot = styled.span<{ $connected: boolean }>`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ $connected }) => ($connected ? '#22c55e' : '#ef4444')};
  display: inline-block;
  margin-right: 6px;
  flex-shrink: 0;
  box-shadow: 0 0 ${({ $connected }) => ($connected ? '6px #22c55e' : '0px transparent')};
  transition: background 0.3s, box-shadow 0.3s;
`

export const MessageList = styled.div`
  flex: 1;
  height: 260px;
  overflow-y: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  &::-webkit-scrollbar { width: 4px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.15);
    border-radius: 2px;
  }
`

export const MessageRow = styled.div<{ $own: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: ${({ $own }) => ($own ? 'flex-end' : 'flex-start')};
`

export const SenderName = styled.span`
  font-size: 10px;
  color: ${COLORS.text.dim};
  margin-bottom: 3px;
  padding: 0 4px;
`

export const Bubble = styled.div<{ $own: boolean }>`
  max-width: 220px;
  padding: 8px 12px;
  border-radius: ${({ $own }) => ($own ? '12px 12px 2px 12px' : '12px 12px 12px 2px')};
  background: ${({ $own }) =>
    $own
      ? `linear-gradient(135deg, ${COLORS.brand.primary}, ${COLORS.brand.secondary})`
      : 'rgba(255, 255, 255, 0.08)'};
  color: ${COLORS.text.primary};
  font-size: 13px;
  line-height: 1.4;
  word-break: break-word;
  border: ${({ $own }) => ($own ? 'none' : `1px solid ${COLORS.glass.borderInput}`)};
`

export const Timestamp = styled.span`
  font-size: 9px;
  color: ${COLORS.text.muted};
  margin-top: 3px;
  padding: 0 4px;
`

export const EmptyChat = styled.p`
  text-align: center;
  color: ${COLORS.text.muted};
  font-size: 12px;
  margin: auto;
`

export const InputRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-top: 1px solid ${COLORS.glass.border};
`

export const ChatInput = styled.input`
  flex: 1;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid ${COLORS.glass.borderInput};
  border-radius: 8px;
  color: ${COLORS.text.primary};
  font-size: 13px;
  padding: 7px 10px;
  outline: none;
  font-family: inherit;

  &::placeholder { color: ${COLORS.text.placeholder}; }

  &:focus {
    border-color: ${COLORS.glass.borderActive};
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
  }
`

export const SendBtn = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: linear-gradient(135deg, ${COLORS.brand.primary}, ${COLORS.brand.secondary});
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  flex-shrink: 0;
  transition: opacity 0.15s;

  &:disabled { opacity: 0.4; cursor: not-allowed; }
  &:not(:disabled):hover { opacity: 0.85; }
`
