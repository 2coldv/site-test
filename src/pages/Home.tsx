import type {SVGProps} from 'react';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Avatar} from '@astryxdesign/core/Avatar';
import {HStack, VStack, StackItem} from '@astryxdesign/core/Stack';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {MetadataList, MetadataListItem} from '@astryxdesign/core/MetadataList';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {DocumentTextIcon, EnvelopeIcon} from '@heroicons/react/24/outline';
import {Shell, Page} from '../components/Shell';
import {CV, EMAIL, LINKEDIN, img} from '../site';

const profile = img('profile-800.webp');

// LinkedIn mark, drawn in the current text color like the other two icons.
function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

const COURSEWORK = [
  'Semiconductor Engineering',
  'Semiconductor Fabrication',
  'Physical Electronics',
  'Fourier Optics',
  'Electromagnetism',
  'Quantum Mechanics',
  'Experiments for Quantum Information',
];

const SKILLS: Array<{label: string; items: string[]}> = [
  {
    label: 'Simulation',
    items: [
      'Ansys Lumerical FDTD',
      'Lumerical FDE',
      'Lumerical MODE',
      'COMSOL Multiphysics',
      'Silvaco TCAD',
      'Sentaurus TCAD',
      'LTspice',
    ],
  },
  {label: 'Fabrication', items: ['Thermal evaporator', 'Maskless photolithography']},
  {label: 'Characterization', items: ['Ellipsometer', 'Probe station']},
];

// Wide screens: label in a left column. Phones: label above its items.
const LABEL_WIDE = {position: 'start' as const, width: 180};
const LABEL_NARROW = {position: 'top' as const};

function HomeLinks() {
  return (
    <HStack gap={1} vAlign="center">
      <IconButton
        label="CV"
        tooltip="CV"
        variant="ghost"
        size="lg"
        href={CV}
        target="_blank"
        rel="noopener"
        icon={<Icon icon={DocumentTextIcon} color="accent" />}
      />
      <IconButton
        label="Email"
        tooltip={EMAIL}
        variant="ghost"
        size="lg"
        href={`mailto:${EMAIL}`}
        icon={<Icon icon={EnvelopeIcon} color="accent" />}
      />
      <IconButton
        label="LinkedIn"
        tooltip="LinkedIn"
        variant="ghost"
        size="lg"
        href={LINKEDIN}
        target="_blank"
        rel="external nofollow noopener"
        icon={<Icon icon={LinkedInIcon} color="accent" />}
      />
    </HStack>
  );
}

export default function Home() {
  const isNarrow = useMediaQuery('(max-width: 640px)');
  const label = isNarrow ? LABEL_NARROW : LABEL_WIDE;

  const name = (
    <Heading level={1} type="display-3" justify={isNarrow ? 'center' : 'start'}>
      <Text type="inherit" weight="bold">
        Chanseung
      </Text>{' '}
      Lee
    </Heading>
  );
  const subtitle = (
    <Text color="secondary" justify={isNarrow ? 'center' : 'start'} display="block">
      Integrated Photonics · Quantum Computing · Nonlinear Optics
    </Text>
  );
  const intro = (
    <VStack gap={3}>
      <Text as="p" type="large">
        Hello, I’m a senior at Kyung Hee University, South Korea, interested in integrated
        photonics, photonic quantum computing, and optical I/O. I started my research at KAIST
        in Prof. Donguk Nam’s{' '}
        <Link href="https://donguknam.com/" target="_blank" rel="external nofollow noopener" type="inherit">
          Q-SPIN Lab
        </Link>
        .
      </Text>
      <Text as="p" type="large">
        I aim to build scalable, manufacturable photonic chips for quantum computing and
        optical I/O in AI hardware.
      </Text>
    </VStack>
  );

  return (
    <Shell nav="home">
      <Page gap={isNarrow ? 6 : 8}>
          {isNarrow ? (
            <VStack gap={4}>
              <VStack gap={1} hAlign="center">
                {name}
                {subtitle}
              </VStack>
              <VStack gap={2} hAlign="center">
                <Avatar src={profile} name="Chanseung Lee" size={144} tooltip={false} />
                <HomeLinks />
              </VStack>
              {intro}
            </VStack>
          ) : (
            <HStack gap={8} vAlign="center">
              <StackItem size="fill">
                <VStack gap={4} maxWidth={640}>
                  <VStack gap={1}>
                    <HStack gap={3} vAlign="center">
                      {name}
                      <HomeLinks />
                    </HStack>
                    {subtitle}
                  </VStack>
                  {intro}
                </VStack>
              </StackItem>
              <Avatar src={profile} name="Chanseung Lee" size={180} tooltip={false} />
            </HStack>
          )}

          <Divider />

          <VStack gap={3}>
            <Heading level={2}>Education</Heading>
            <Text as="p">
              <Text weight="medium">Kyung Hee University</Text> · Mar 2023 – Feb 2027 (expected)
            </Text>
            <Text as="p" color="secondary">
              B.S. in Applied Physics and B.Eng. in Electronic Engineering (double major)
            </Text>
            <MetadataList label={label}>
              <MetadataListItem label="Relevant coursework">
                {COURSEWORK.join(' · ')}
              </MetadataListItem>
            </MetadataList>
          </VStack>

          <Divider />

          <VStack gap={3}>
            <Heading level={2}>Skills</Heading>
            <MetadataList label={label}>
              {SKILLS.map(row => (
                <MetadataListItem key={row.label} label={row.label}>
                  {row.items.join(' · ')}
                </MetadataListItem>
              ))}
            </MetadataList>
          </VStack>

          <Divider />

          <VStack gap={3}>
            <Heading level={2}>Outside the lab</Heading>
            <Text as="p">
              Away from the lab, I love to keep moving! I swim, go for runs, and play
              basketball with friends whenever I can. I’m also a big café person, so if you
              know a good spot, I’d love to hear about it!
            </Text>
          </VStack>

      </Page>
    </Shell>
  );
}
