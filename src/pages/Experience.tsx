import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {Shell, Page} from '../components/Shell';
import {img, u} from '../site';

type Item = {
  logo: string;
  logoAlt: string;
  logoWidth: number;
  role: string;
  when: string;
  title: string;
  org: string;
  desc: string;
  link?: string;
};

const ITEMS: Item[] = [
  {
    logo: 'logo-snu.png',
    logoAlt: 'Seoul National University',
    logoWidth: 46,
    role: 'Research Intern',
    when: 'Jun 2026 – Sep 2026',
    title: 'On-Chip Quantum Frequency Conversion in TFLN-on-SiN Waveguides',
    org: 'Seoul National University (SNU), Q-SPIN Lab · Project with Samsung Advanced Institute of Technology (SAIT)',
    desc: 'Designed two TFLN-on-SiN waveguide platforms for quantum frequency conversion: a modal phase-matched design with laterally split-poled domains and a quasi-phase-matched design.',
    link: 'projects/qfc/',
  },
  {
    logo: 'logo-kaist.png',
    logoAlt: 'KAIST',
    logoWidth: 84,
    role: 'Research Intern',
    when: 'Dec 2025 – May 2026',
    title: 'Microring Resonator Photon-Pair Sources Based on SFWM',
    org: 'Korea Advanced Institute of Science and Technology (KAIST), Q-SPIN Lab',
    desc: 'Studied silicon nitride microrings for high-purity photon-pair generation by spontaneous four-wave mixing, including ring–bus coupling regimes and MZI-based structures.',
    link: 'projects/microring-survey/',
  },
  {
    logo: 'logo-kaist.png',
    logoAlt: 'KAIST',
    logoWidth: 84,
    role: 'Research Intern',
    when: 'Dec 2025 – Feb 2026',
    title: 'Photonic Integrated Circuit Design and Tape-Out',
    org: 'Korea Advanced Institute of Science and Technology (KAIST), Q-SPIN Lab',
    desc: 'Designed single, racetrack and coupled double-ring SiN microrings for photon-pair sources in a LIGENTEC tape-out, and found the critical-coupling gap of the squeezed-light ring by gap sweeps.',
    link: 'projects/microring-design/',
  },
  {
    logo: 'logo-khu.png',
    logoAlt: 'Kyung Hee University',
    logoWidth: 66,
    role: 'Undergraduate Graduation Research',
    when: 'Sep 2026 – Dec 2026',
    title: 'HfO₂ and HfSiON Gate-Stack FinFET TID Simulation for Space Applications',
    org: 'Kyung Hee University (KHU), EDNC Lab · Advisor: Prof. Seung Hwan Lee',
    desc: 'Simulated six single-fin nMOS FinFETs (SiO₂, HfSiON and HfO₂ gate stacks at equal EOT, on bulk and SOI) in Sentaurus 3D TCAD, and modeled total ionizing dose (TID) up to 0.3 Mrad(SiO₂).',
  },
];

export default function Experience() {
  return (
    <Shell nav="experience">
      <Page title="Experience">
        <VStack gap={6}>
          {ITEMS.map((item, i) => (
            <VStack key={item.title} gap={6}>
              {i > 0 ? <Divider /> : null}
              <VStack gap={2}>
                <HStack gap={4} vAlign="center">
                  {/* The logos share one tile width, so the roles line up. */}
                  <HStack width={84} hAlign={item.logoWidth < 84 ? 'center' : 'start'} vAlign="center">
                    <img src={img(item.logo)} alt={item.logoAlt} width={item.logoWidth} />
                  </HStack>
                  <VStack gap={0}>
                    <Text weight="medium" color="accent">
                      {item.role}
                    </Text>
                    <Text color="secondary" type="supporting">
                      {item.when}
                    </Text>
                  </VStack>
                </HStack>
                <Heading level={3} weight="medium">
                  {item.title}
                </Heading>
                <Text as="p" color="secondary" type="supporting">
                  {item.org}
                </Text>
                <Text as="p">
                  {item.desc}
                  {item.link ? (
                    <>
                      {' '}
                      <Link href={u(item.link)}>Project details →</Link>
                    </>
                  ) : null}
                </Text>
              </VStack>
            </VStack>
          ))}
        </VStack>
      </Page>
    </Shell>
  );
}
