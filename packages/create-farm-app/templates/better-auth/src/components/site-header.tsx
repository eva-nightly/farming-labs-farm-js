interface HeaderUser {
  email: string;
  name: string;
}

interface SiteHeaderProps {
  user: HeaderUser | null;
}

// @uxid packages/create-farm-app/templates/better-auth/src/components/site-header::SiteHeader
export function SiteHeader({ user }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <a /* @uxid packages/create-farm-app/templates/better-auth/src/components/site-header::SiteHeader-3.link */ className="brand" href="/" aria-label="FARMJS Better Auth Starter home">
        <span className="brand-mark" aria-hidden="true">
          F
        </span>
        <span>
          <strong>FARMJS</strong>
          <small>Better Auth Starter</small>
        </span>
      </a>

      <nav className="header-nav" aria-label="Primary navigation">
        <a /* @uxid packages/create-farm-app/templates/better-auth/src/components/site-header::SiteHeader-3.link-2 */ href="https://farmjs.dev">Docs</a>
        {user ? (
          <a /* @uxid packages/create-farm-app/templates/better-auth/src/components/site-header::SiteHeader-3.link-3 */ className="header-account" href="/dashboard">
            <span className="avatar" aria-hidden="true">
              {(user.name || user.email).slice(0, 1).toUpperCase()}
            </span>
            <span className="account-copy">
              <small>Signed in</small>
              <strong>{user.name || user.email}</strong>
            </span>
          </a>
        ) : (
          <>
            <a /* @uxid packages/create-farm-app/templates/better-auth/src/components/site-header::SiteHeader-3.link-4 */ href="/sign-in">Sign in</a>
            <a /* @uxid packages/create-farm-app/templates/better-auth/src/components/site-header::SiteHeader-3.link-5 */ className="button button-small button-primary" href="/sign-up">
              Get started
            </a>
          </>
        )}
      </nav>
    </header>
  );
}
