'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavigationItemProps {
  children: string
  path: string
}

export default function NavigationItem({ children, path }: NavigationItemProps) {
  const pathname = usePathname()

  return (
    <li>
      <Link aria-current={pathname === path} href={path}>
        {children}
      </Link>
    </li>
  )
}
