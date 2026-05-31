// packages
import styled from 'styled-components'

// local
import { COLORS } from '@/constants'

export const Card = styled.div`
  width: 100%;
  max-width: 520px;
  margin-top: 24px;
  background: ${COLORS.glass.bg};
  backdrop-filter: blur(28px) saturate(160%);
  -webkit-backdrop-filter: blur(28px) saturate(160%);
  border: 1px solid ${COLORS.glass.border};
  border-radius: 20px;
  padding: 36px 40px;
  box-shadow:
    0 24px 64px ${COLORS.shadow.card},
    inset 0 1px 0 ${COLORS.glass.inset};

  @media (max-width: 480px) {
    padding: 24px 20px;
  }
`

export const CityName = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${COLORS.text.primary};
  margin: 0 0 2px;
`

export const CityRegion = styled.p`
  font-size: 13px;
  color: ${COLORS.text.description};
  margin: 0 0 28px;
`

export const WeatherEmoji = styled.div`
  font-size: 72px;
  line-height: 1;
  margin-bottom: 16px;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3));
`

export const Description = styled.p`
  font-size: 16px;
  color: ${COLORS.text.subtitle};
  margin: 0 0 12px;
  text-transform: capitalize;
`

export const Temperature = styled.div`
  font-size: 72px;
  font-weight: 800;
  color: ${COLORS.text.primary};
  line-height: 1;
  letter-spacing: -3px;
  margin-bottom: 8px;

  span {
    font-size: 36px;
    font-weight: 400;
    letter-spacing: 0;
    color: ${COLORS.text.subtitle};
  }
`

export const FeelsLike = styled.p`
  font-size: 14px;
  color: ${COLORS.text.description};
  margin: 0 0 28px;
`

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${COLORS.glass.borderInput};
  margin: 0 0 24px;
`

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
`

export const Stat = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${COLORS.glass.border};
  border-radius: 12px;
  padding: 14px 16px;
`

export const StatLabel = styled.p`
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: ${COLORS.text.dim};
  margin: 0 0 4px;
`

export const StatValue = styled.p`
  font-size: 20px;
  font-weight: 700;
  color: ${COLORS.text.primary};
  margin: 0;
`

export const SkeletonWrap = styled.div`
  width: 100%;
  max-width: 520px;
  margin-top: 24px;
`
