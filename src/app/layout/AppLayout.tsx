import { AppShell, Burger, Container, Group, Menu, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useTranslation } from 'react-i18next'
import { Link, Outlet, useLocation } from 'react-router'

import { GlobalSearch } from '../../features/search/GlobalSearch'
import { useSessionUser } from '../../lib/auth'
import { useInteractionAccess } from '../../lib/interaction-records'
import { routes } from '../routes'
import { LayoutToggle, PaletteMenu } from './AppearanceControls'
import classes from './AppLayout.module.css'
import { HistoryButtons } from './HistoryButtons'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MainNav } from './MainNav'
import { SessionBadge } from './SessionBadge'
import { ThemeToggle } from './ThemeToggle'
import { PwaUpdatePrompt } from './PwaUpdatePrompt'

export function AppLayout() {
  const { t } = useTranslation()
  const [menuOpened, menu] = useDisclosure(false)
  const { pathname } = useLocation()
  const { user } = useSessionUser()
  const checksInteractions = useInteractionAccess(user).data === true

  const navItems = [
    { to: routes.calculator, label: t('nav.calculator') },
    { to: routes.freeSheet, label: t('nav.freeSheet') },
    { to: routes.emergencies, label: t('nav.emergencies') },
    { to: routes.guides, label: t('nav.guides') },
    { to: routes.need, label: t('nav.need') },
    { to: routes.library, label: t('nav.library') },
    { to: routes.diseases, label: t('nav.diseases') },
    { to: routes.drugs, label: t('nav.drugs') },
    // Only for the readers named in the database, until the checker is polished.
    ...(checksInteractions ? [{ to: routes.interactions, label: t('nav.interactions') }] : []),
    { to: routes.scores, label: t('nav.scores') },
    { to: routes.antibacterials, label: t('nav.antibacterials') },
    { to: routes.antifungalsAntivirals, label: t('nav.antifungalsAntivirals') },
    { to: routes.handbook, label: t('nav.handbook') },
    { to: routes.sources, label: t('nav.sources') },
    { to: routes.proposals, label: t('nav.proposals') },
  ]

  return (
    <AppShell header={{ height: 48 }} footer={{ height: { base: 52, sm: 32 } }} padding="sm">
      <AppShell.Header>
        <Container size="xl" h="100%">
          <Group h="100%" justify="space-between" wrap="nowrap">
            <Group gap="lg" wrap="nowrap" className={classes.navGroup}>
              <HistoryButtons />
              <Text fw={700} size="lg" visibleFrom="sm" className={classes.brand}>
                {t('app.name')}
              </Text>
              {/* On a phone the sections do not fit in a row: a menu shows them all, with
                  the current one named beside it, instead of a bar cut off at the edge. */}
              <Menu opened={menuOpened} onChange={menu.toggle} position="bottom-start">
                <Menu.Target>
                  <Group
                    gap={6}
                    wrap="nowrap"
                    hiddenFrom="sm"
                    miw={0}
                    style={{ cursor: 'pointer' }}
                  >
                    <Burger size="sm" opened={menuOpened} aria-label={t('nav.menu')} />
                    {/* Shortened rather than run under the buttons on the right. */}
                    <Text fw={600} size="sm" truncate="end">
                      {navItems.find((item) => pathname.startsWith(item.to))?.label ??
                        t('app.name')}
                    </Text>
                  </Group>
                </Menu.Target>
                <Menu.Dropdown className={classes.dropdown}>
                  {navItems.map((item) => (
                    <Menu.Item key={item.to} component={Link} to={item.to}>
                      {item.label}
                    </Menu.Item>
                  ))}
                </Menu.Dropdown>
              </Menu>
              <MainNav items={navItems} />
            </Group>
            <Group gap="xs" wrap="nowrap">
              <GlobalSearch />
              <SessionBadge />
              <LayoutToggle />
              <PaletteMenu />
              <ThemeToggle />
              <LanguageSwitcher />
            </Group>
          </Group>
        </Container>
      </AppShell.Header>

      <AppShell.Main>
        <Container size="xl">
          <Outlet />
        </Container>
      </AppShell.Main>

      <AppShell.Footer>
        <Container size="xl" h="100%">
          <Group h="100%" align="center">
            <Text size="xs" c="dimmed">
              {t('app.disclaimer')}
            </Text>
          </Group>
        </Container>
      </AppShell.Footer>

      <PwaUpdatePrompt />
    </AppShell>
  )
}
