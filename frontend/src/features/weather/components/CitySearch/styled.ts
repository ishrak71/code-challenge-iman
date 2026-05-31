// packages
import styled from 'styled-components'

// local
import { COLORS } from '@/constants'

export const Wrapper = styled.div`
  width: 100%;
  max-width: 520px;

  .ant-select-selector {
    background: ${COLORS.glass.bg} !important;
    border: 1px solid ${COLORS.glass.borderInput} !important;
    border-radius: 12px !important;
    height: 52px !important;
    padding: 0 16px !important;
    color: ${COLORS.text.primary} !important;
    backdrop-filter: blur(12px);
  }

  .ant-select-selection-search-input {
    height: 50px !important;
    color: ${COLORS.text.primary} !important;
  }

  .ant-select-selection-placeholder {
    color: ${COLORS.text.placeholder} !important;
    line-height: 50px !important;
  }

  .ant-select-selection-item {
    line-height: 50px !important;
    color: ${COLORS.text.primary} !important;
  }

  .ant-select-arrow {
    color: ${COLORS.text.dim};
  }

  &:hover .ant-select-selector {
    border-color: ${COLORS.glass.borderHover} !important;
  }

  .ant-select-focused .ant-select-selector {
    border-color: ${COLORS.glass.borderActive} !important;
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15) !important;
  }
`

export const SearchLabel = styled.p`
  font-size: 13px;
  color: ${COLORS.text.description};
  margin: 0 0 8px 4px;
`
