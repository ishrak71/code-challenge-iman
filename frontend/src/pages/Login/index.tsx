/**
 * LoginPage
 *
 * Full-screen aero glass login page with an animated dark gradient background.
 * Wraps LoginForm inside an Ant Design ConfigProvider scoped to a dark glass theme.
 *
 * @props - none
 */

// packages
import type { FC } from 'react'
import { ConfigProvider, theme } from 'antd'

// local
import LoginForm from '@/features/auth/components/LoginForm'
import { COLORS } from '@/constants'

// same folder
import { Background, GlassCard } from './styled'

const LoginPage: FC = () => {
  return (
    <Background>
      <GlassCard>
        <ConfigProvider
          theme={{
            algorithm: theme.darkAlgorithm,
            token: {
              colorBgContainer:    COLORS.glass.bg,
              colorBorder:         COLORS.glass.borderInput,
              colorText:           COLORS.text.primary,
              colorTextPlaceholder: COLORS.text.placeholder,
              colorTextDescription: COLORS.text.description,
              colorError:          COLORS.error.base,
              borderRadius: 10,
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            },
            components: {
              Input: {
                activeBg:          COLORS.glass.bgHover,
                hoverBg:           COLORS.glass.bgHover,
                activeBorderColor: COLORS.glass.borderActive,
                hoverBorderColor:  COLORS.glass.borderHover,
              },
              Form: {
                labelColor:      COLORS.text.label,
                itemMarginBottom: 16,
              },
            },
          }}
        >
          <LoginForm />
        </ConfigProvider>
      </GlassCard>
    </Background>
  )
}

export default LoginPage
