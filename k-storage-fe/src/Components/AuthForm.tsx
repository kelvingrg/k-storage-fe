import type { ChangeEvent, MouseEvent, ReactNode } from 'react'
import '../assets/css/auth.scss'

type AuthFormProps = {
  title: string
  subtitle: string
  doLogin?: (event: MouseEvent<HTMLButtonElement>) => void
  buttonLabel: string
  showName?: boolean
  name?: string
  email?: string
  password?: string
  onNameChange?: (event: ChangeEvent<HTMLInputElement>) => void
  onEmailChange?: (event: ChangeEvent<HTMLInputElement>) => void
  onPasswordChange?: (event: ChangeEvent<HTMLInputElement>) => void
  children?: ReactNode
}

function AuthForm({
  title,
  subtitle,
  doLogin,
  buttonLabel,
  showName = false,
  name,
  email,
  password,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  children,
}: AuthFormProps) {
  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>{title}</h1>
        <p>{subtitle}</p>

        <form className="auth-form">
          {showName && (
            <label>
              Full Name
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={name ?? undefined}
                onChange={onNameChange}
              />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={email ?? undefined}
              onChange={onEmailChange}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={password ?? undefined}
              onChange={onPasswordChange}
            />
          </label>

          <button type="button" onClick={doLogin}>
            {buttonLabel}
          </button>
        </form>

        {children ? <div className="auth-switch">{children}</div> : null}
      </div>
    </section>
  )
}

export default AuthForm
