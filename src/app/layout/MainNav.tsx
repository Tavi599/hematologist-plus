import { Group, Menu, UnstyledButton } from '@mantine/core'
import { useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, useLocation } from 'react-router'

import classes from './AppLayout.module.css'
import { fitCount } from './nav-fit'

const GAP = 4

export interface NavItem {
  to: string
  label: string
}

/**
 * The sections in a row: as many as the header has room for, and the rest behind a "more"
 * button, so that no section is ever cut off at the edge. The widths come from an invisible
 * copy of the whole row, which also follows a change of language or font.
 */
export function MainNav({ items }: { items: readonly NavItem[] }) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const navRef = useRef<HTMLElement>(null)
  const measureRef = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(items.length)

  useLayoutEffect(() => {
    const nav = navRef.current
    const measure = measureRef.current
    if (!nav || !measure) return
    const update = () => {
      const available = nav.getBoundingClientRect().width
      // Not laid out: on a phone the row is hidden and the menu stands in for it.
      if (available === 0) return
      const widths = Array.from(measure.children, (el) => el.getBoundingClientRect().width)
      const more = widths.pop() ?? 0
      setCount(fitCount(widths, GAP, more, available))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(nav)
    observer.observe(measure)
    return () => observer.disconnect()
  }, [items.length])

  const hidden = items.slice(count)
  const isCurrent = (item: NavItem) => pathname.startsWith(item.to)
  const more = `${t('nav.more')} ▾`

  return (
    <nav aria-label="main" className={classes.nav} ref={navRef}>
      <div ref={measureRef} className={classes.measure} style={{ gap: GAP }} aria-hidden>
        {items.map((item) => (
          <span key={item.to} className={classes.link}>
            {item.label}
          </span>
        ))}
        <span className={classes.link}>{more}</span>
      </div>
      <Group gap={GAP} wrap="nowrap">
        {items.slice(0, count).map((item) => (
          <NavLink key={item.to} to={item.to} className={classes.link}>
            {item.label}
          </NavLink>
        ))}
        {hidden.length > 0 && (
          <Menu position="bottom-end">
            <Menu.Target>
              <UnstyledButton
                className={hidden.some(isCurrent) ? `${classes.link} active` : classes.link}
              >
                {more}
              </UnstyledButton>
            </Menu.Target>
            <Menu.Dropdown className={classes.dropdown}>
              {hidden.map((item) => (
                <Menu.Item
                  key={item.to}
                  component={Link}
                  to={item.to}
                  fw={isCurrent(item) ? 700 : undefined}
                  aria-current={isCurrent(item) ? 'page' : undefined}
                >
                  {item.label}
                </Menu.Item>
              ))}
            </Menu.Dropdown>
          </Menu>
        )}
      </Group>
    </nav>
  )
}
