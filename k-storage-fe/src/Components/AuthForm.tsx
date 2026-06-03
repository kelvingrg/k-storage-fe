import type { ReactNode } from 'react'

type AuthFormProps = {
  title: string
  subtitle: string
  buttonLabel: string
  showName?: boolean
  children?: ReactNode
}

function AuthForm({
  title,
  subtitle,
  buttonLabel,
  showName = false,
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
              <input type="text" name="name" placeholder="Enter your name" />
            </label>
          )}

          <label>
            Email
            <input type="email" name="email" placeholder="Enter your email" />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
            />
          </label>

          <button type="submit">{buttonLabel}</button>
        </form>

        {children ? <div className="auth-switch">{children}</div> : null}
      </div>
    </section>
  )
}

export default AuthForm
