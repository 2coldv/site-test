import {HStack, VStack, StackItem} from '@astryxdesign/core/Stack';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {useMediaQuery} from '@astryxdesign/core/hooks';
import {Shell, Page} from '../components/Shell';
import {img, u} from '../site';

const PROJECTS = [
  {
    href: 'projects/qfc/',
    image: 'project-qfc-mode.png',
    alt: 'Simulated 1950 nm pump mode of the TFLN-on-SiN waveguide',
    title: 'On-Chip Quantum Frequency Conversion in TFLN-on-SiN Waveguides',
    meta: 'SNU, Q-SPIN Lab · with SAIT · 2026',
    desc: 'Designed an on-chip converter that shifts 780 nm single photons from ⁸⁷Rb atoms to the 1300 nm telecom band with a 1950 nm pump.',
  },
  {
    href: 'projects/microring-characterization/',
    image: 'meas-chip.jpg',
    alt: 'The Si₃N₄ chip on the measurement stage',
    title: 'Characterization of SiN Microring Resonators',
    meta: 'SNU, Q-SPIN Lab · 2026',
    desc: 'Measured the transmission of a racetrack resonator and a coupled double ring on the Si₃N₄ chip in the 1550 nm band.',
  },
  {
    href: 'projects/microring-design/',
    image: 'project-layout.png',
    alt: 'Layout of the LIGENTEC SiN tape-out chip',
    title: 'Design and Simulation of SiN Microring Photon-Pair Sources',
    meta: 'KAIST, Q-SPIN Lab · 2026',
    desc: 'Studied spontaneous four-wave mixing in Si₃N₄ microrings and how ring–bus coupling sets the resonance Q and the pair generation rate.',
  },
  {
    href: 'projects/microring-survey/',
    image: 'project-survey.png',
    alt: 'A microring coupled to its two bus waveguides through interferometers',
    title: 'Survey of Microring Quantum Light Sources: Photon Pairs and Squeezed Light',
    meta: 'KAIST, Q-SPIN Lab · 2026',
    desc: 'Surveyed microring sources of photon pairs and squeezed light, including dual-AMZI-coupled rings for high-purity pairs.',
  },
];

export default function ResearchProjects() {
  const isNarrow = useMediaQuery('(max-width: 640px)');
  return (
    <Shell nav="projects">
      <Page title="Research projects">
        <VStack gap={6}>
          {PROJECTS.map((p, i) => {
            const picture = (
              <a className="pj-thumb-link" href={u(p.href)}>
                <img className="pj-thumb" src={img(p.image)} alt={p.alt} />
              </a>
            );
            const title = (
              <Heading level={3} weight="medium">
                <Link href={u(p.href)} type="inherit" color="primary">
                  {p.title}
                </Link>
              </Heading>
            );
            const meta = (
              <Text color="secondary" type="supporting">
                {p.meta}
              </Text>
            );
            const desc = <Text as="p">{p.desc}</Text>;
            return (
              <VStack key={p.href} gap={6}>
                {i > 0 ? <Divider /> : null}
                {isNarrow ? (
                  // Phones: a small picture beside the title, the summary below at full width.
                  <VStack gap={3}>
                    <HStack gap={3} vAlign="start">
                      {picture}
                      <StackItem size="fill">
                        <VStack gap={1}>
                          {title}
                          {meta}
                        </VStack>
                      </StackItem>
                    </HStack>
                    {desc}
                  </VStack>
                ) : (
                  <HStack gap={6} vAlign="start">
                    {picture}
                    <StackItem size="fill">
                      <VStack gap={1}>
                        {title}
                        {meta}
                        {desc}
                      </VStack>
                    </StackItem>
                  </HStack>
                )}
              </VStack>
            );
          })}
        </VStack>
      </Page>
    </Shell>
  );
}
