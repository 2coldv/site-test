import type {ReactNode} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {TopNav, TopNavHeading, TopNavItem, TopNavMenu} from '@astryxdesign/core/TopNav';
import {Center} from '@astryxdesign/core/Center';
import {VStack} from '@astryxdesign/core/Stack';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Divider} from '@astryxdesign/core/Divider';
import {u} from '../site';
import type {NavKey} from '../site';

// Page frame shared by every page: the top navigation, the content, the footer.
export function Shell({nav, children}: {nav: NavKey; children: ReactNode}) {
  return (
    <AppShell
      height="auto"
      variant="surface"
      contentPadding={0}
      topNav={
        <TopNav
          label="Site navigation"
          // As on the live site, the name sits in the nav on every page but Home.
          heading={nav === 'home' ? undefined : <TopNavHeading heading="Chanseung Lee" headingHref={u('')} />}
          startContent={
            <>
              <TopNavItem label="Home" href={u('')} isSelected={nav === 'home'} />
              <TopNavItem label="Experience" href={u('experience/')} isSelected={nav === 'experience'} />
              <TopNavItem
                label="Research Interests"
                href={u('research-interests/')}
                isSelected={nav === 'research'}
              />
              <TopNavMenu
                label="Projects"
                items={[
                  {title: 'Research projects', href: u('projects/research/')},
                  {title: 'Academic projects', href: u('projects/academic/')},
                ]}
              />
              <TopNavItem label="Notes" href={u('notes/')} isSelected={nav === 'notes'} />
              <TopNavItem label="Publications" href={u('publications/')} isSelected={nav === 'publications'} />
              <TopNavItem label="Contact" href={u('contact/')} isSelected={nav === 'contact'} />
            </>
          }
        />
      }>
      {children}
      <Center axis="horizontal">
        <VStack gap={6} width="100%" maxWidth={932} paddingInline={4} paddingBlock={8}>
          <Divider />
          <Text type="supporting" color="secondary" justify="center" display="block">
            © Copyright 2026 Chanseung Lee.
          </Text>
        </VStack>
      </Center>
    </AppShell>
  );
}

// The 900px text column every Astryx-built page sits in.
export function Page({title, gap = 6, children}: {title?: string; gap?: 4 | 6 | 8; children: ReactNode}) {
  return (
    <Center axis="horizontal">
      <VStack gap={gap} width="100%" maxWidth={932} paddingInline={4} paddingBlockStart={10}>
        {title ? (
          <Heading level={1} type="display-3">
            {title}
          </Heading>
        ) : null}
        {children}
      </VStack>
    </Center>
  );
}
