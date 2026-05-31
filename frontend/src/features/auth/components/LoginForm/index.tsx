/**
 * LoginForm
 *
 * Email and password form for user authentication. On submit it fires the
 * login mutation, stores the access token in a cookie, then navigates to "/".
 * Displays an inline error alert on invalid credentials.
 *
 * @props - none
 */

// packages
import type { FC } from 'react'
import { Form, Typography } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

// same folder
import { useLogin } from '../../hooks/useAuth'
import type { LoginPayload } from '../../types'
import {
  Header,
  LogoCircle,
  StyledAlert,
  StyledInput,
  StyledPasswordInput,
  SubmitButton,
  PrefixIcon,
  DemoNote,
} from './styled'

const { Title, Text } = Typography

const LoginForm: FC = () => {
  const navigate = useNavigate()
  const { mutate: login, isPending, error } = useLogin()

  const onFinish = (values: LoginPayload): void => {
    login(values, {
      onSuccess: () => navigate('/'),
    })
  }

  const errorMessage = error
    ? ((error as { response?: { data?: { message?: string } } }).response?.data?.message ?? 'Login failed. Please try again.')
    : null

  return (
    <div>
      <Header>
        <LogoCircle>
          <LockOutlined style={{ fontSize: 22, color: '#fff' }} />
        </LogoCircle>
        <Title level={3} style={{ color: '#fff', margin: 0, fontWeight: 700, letterSpacing: '-0.5px' }}>
          Welcome back
        </Title>
        <Text style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14 }}>
          Sign in to your account
        </Text>
      </Header>

      {errorMessage && (
        <StyledAlert message={errorMessage} type="error" showIcon closable />
      )}

      <Form layout="vertical" onFinish={onFinish} requiredMark={false} size="large">
        <Form.Item
          name="email"
          rules={[
            { required: true, message: 'Please enter your email' },
            { type: 'email', message: 'Enter a valid email address' },
          ]}
        >
          <StyledInput
            prefix={<PrefixIcon><UserOutlined /></PrefixIcon>}
            placeholder="Email address"
            autoComplete="email"
          />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[{ required: true, message: 'Please enter your password' }]}
          style={{ marginBottom: 24 }}
        >
          <StyledPasswordInput
            prefix={<PrefixIcon><LockOutlined /></PrefixIcon>}
            placeholder="Password"
            autoComplete="current-password"
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0 }}>
          <SubmitButton type="primary" htmlType="submit" loading={isPending} block>
            {isPending ? 'Signing in…' : 'Sign in'}
          </SubmitButton>
        </Form.Item>
      </Form>

      <DemoNote>*For the demo purpose: any email/password can access</DemoNote>
    </div>
  )
}

export default LoginForm
