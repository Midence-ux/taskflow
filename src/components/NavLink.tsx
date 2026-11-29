import { Link } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'

type NavLinkProps = Pick<LinkProps, 'to'> & {
  label: string
  exact?: boolean
}

export default function NavLink({ to, label, exact = false }: NavLinkProps) {
  return (
    <Link
      to={to}
      className="nav-link"
      activeProps={{ className: 'nav-link is-active' }}
      activeOptions={{ exact }}
    >
      {label}
    </Link>
  )
}