// packages
import styled from 'styled-components'
import { Alert, Button, Input } from 'antd'

// local
import { COLORS } from '@/constants'

export const Header = styled.div`
  text-align: center;
  margin-bottom: 36px;
`

export const LogoCircle = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.9), rgba(168, 85, 247, 0.9));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  box-shadow: 0 4px 20px ${COLORS.shadow.brand};
`

export const StyledAlert = styled(Alert)`
  margin-bottom: 20px;
  background: ${COLORS.error.bg} !important;
  border: 1px solid ${COLORS.error.border} !important;
  border-radius: 10px !important;
  color: ${COLORS.error.text} !important;

  .ant-alert-message {
    color: ${COLORS.error.text};
  }
`

export const StyledInput = styled(Input)`
  background: ${COLORS.glass.bg} !important;
  border: 1px solid ${COLORS.glass.borderInput} !important;
  border-radius: 10px !important;
  color: ${COLORS.text.primary} !important;
  height: 46px;

  &:hover,
  &:focus {
    background: ${COLORS.glass.bgHover} !important;
  }

  input {
    background: transparent !important;
    color: ${COLORS.text.primary} !important;
  }
`

export const StyledPasswordInput = styled(Input.Password)`
  background: ${COLORS.glass.bg} !important;
  border: 1px solid ${COLORS.glass.borderInput} !important;
  border-radius: 10px !important;
  height: 46px;

  &:hover,
  &:focus-within {
    background: ${COLORS.glass.bgHover} !important;
  }

  input {
    background: transparent !important;
    color: ${COLORS.text.primary} !important;
  }

  .ant-input-password-icon {
    color: ${COLORS.text.dim};
  }
`

export const SubmitButton = styled(Button)`
  height: 46px;
  border-radius: 10px !important;
  font-weight: 600;
  font-size: 15px;
  background: linear-gradient(135deg, ${COLORS.brand.primary}, ${COLORS.brand.secondary}) !important;
  border: none !important;
  box-shadow: 0 4px 20px ${COLORS.shadow.button} !important;
  letter-spacing: 0.2px;

  &:hover {
    background: linear-gradient(135deg, ${COLORS.brand.primaryHover}, ${COLORS.brand.secondaryHover}) !important;
    box-shadow: 0 6px 24px ${COLORS.shadow.buttonHover} !important;
  }
`

export const PrefixIcon = styled.span`
  color: ${COLORS.text.dim};
`

export const DemoNote = styled.p`
  margin: 16px 0 0;
  text-align: center;
  font-size: 12px;
  color: ${COLORS.text.muted};
  font-style: italic;
  letter-spacing: 0.1px;
`
