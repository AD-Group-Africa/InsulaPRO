import { useEffect, useState, type ReactNode, type MouseEvent } from 'react'

export function normalizePath(raw: string): string {
  let path = raw.replace(/^#/, '') || '/'
  try { path = decodeURIComponent(path) } catch { /* keep raw path if it is not valid encoding */ }
  if (path.length > 1) path = path.replace(/\/+$/, '')
  return path.startsWith('/') ? path : '/' + path
}

export function useRoute(): string {
  const [path, setPath] = useState(() => normalizePath(window.location.hash))
  useEffect(() => {
    const on = () => { setPath(normalizePath(window.location.hash)); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return path
}

export function Link({ to, children, className, ...rest }: { to: string; children: ReactNode; className?: string } & Record<string, unknown>) {
  const go = (e: MouseEvent) => { e.preventDefault(); window.location.hash = to }
  return <a href={'#' + to} onClick={go} className={className} {...rest}>{children}</a>
}

export const navigate = (to: string) => { window.location.hash = to }
