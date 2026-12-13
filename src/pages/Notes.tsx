import {VStack} from '@astryxdesign/core/Stack';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {Shell, Page} from '../components/Shell';
import {u} from '../site';

const NOTES = [
  {
    href: 'notes/ring-resonators/',
    title: 'Ring resonators and critical coupling',
    desc: 'What a ring resonator does, what critical coupling means, and where its condition comes from.',
  },
  {
    href: 'notes/mzi/',
    title: 'Mach–Zehnder interferometers: MZI and AMZI',
    desc: 'How an MZI switches light between two outputs, what the phase shifter does, and how unequal arms make it depend on wavelength.',
  },
  {
    href: 'notes/lithium-niobate/',
    title: 'Lithium niobate as a χ⁽²⁾ material: x-cut and z-cut',
    desc: 'Why one crystal axis decides everything: which polarizations mix (the d-matrix), how domains are flipped, and what changes between an x-cut and a z-cut chip.',
  },
  {
    href: 'notes/quantum-frequency-conversion/',
    title: 'Quantum frequency conversion: how a single photon changes color',
    desc: 'Why quantum networks need it, how a strong pump turns a χ⁽²⁾ waveguide into a beam splitter between two colors, and the equations behind full conversion.',
  },
  {
    href: 'notes/squeezed-light/',
    title: 'What is squeezed light? Picture the waves, then write the equations',
    desc: 'Noise as a cloud: the round vacuum cloud, the squeezed ellipse, how an OPA makes it slice by slice, how a homodyne detector reads it, and how loss limits it.',
  },
  {
    href: 'notes/why-squeezed-light/',
    title: 'Why squeezed light? Catch a gravitational wave',
    desc: 'A short game in four steps: watch a detector mirror move, see why ordinary laser light hides a weak wave, then switch on squeezed light.',
  },
  {
    href: 'notes/measuring-squeezed-light/',
    title: 'Measuring squeezed light on a chip',
    desc: 'A simulated thin-film lithium niobate chip that makes squeezed vacuum and measures it with an on-chip balanced homodyne detector.',
  },
];

export default function Notes() {
  return (
    <Shell nav="notes">
      <Page title="Notes">
        <Text as="p">
          New to photonic integrated circuits? These notes walk through the physics step by step,
          with pictures before equations.
        </Text>
        <VStack gap={4}>
          {NOTES.map((note, i) => (
            <VStack key={note.href} gap={4}>
              {i > 0 ? <Divider /> : null}
              <VStack gap={1}>
                <Heading level={3} weight="medium">
                  <Link href={u(note.href)} type="inherit" color="primary">
                    {note.title}
                  </Link>
                </Heading>
                <Text as="p">
                  {note.desc}
                </Text>
              </VStack>
            </VStack>
          ))}
        </VStack>
        <VStack gap={4}>
          <Divider />
          <Text as="p" color="secondary">
            More coming soon!
          </Text>
        </VStack>
      </Page>
    </Shell>
  );
}
