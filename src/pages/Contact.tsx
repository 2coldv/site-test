import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Center} from '@astryxdesign/core/Center';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {Shell, Page} from '../components/Shell';
import {EMAIL, LINKEDIN} from '../site';

export default function Contact() {
  return (
    <Shell nav="contact">
      <Page>
        <Center axis="horizontal" paddingBlock={8}>
          <VStack gap={4} hAlign="center" maxWidth={620}>
            <Text color="accent" weight="medium" type="supporting">
              Contact
            </Text>
            <Heading level={1} type="display-1" weight="medium" justify="center">
              Open to collaboration.
            </Heading>
            <Text as="p" type="large" color="secondary" justify="center" textWrap="balance">
              I'm always happy to talk about integrated photonics, quantum light, and optical
              interconnects. Feel free to reach out anytime.
            </Text>
            <HStack gap={8} hAlign="center" paddingBlockStart={3}>
              <Link href={`mailto:${EMAIL}`} type="large" tooltip={EMAIL}>
                Email
              </Link>
              <Link href={LINKEDIN} type="large" target="_blank" rel="noopener">
                LinkedIn
              </Link>
            </HStack>
          </VStack>
        </Center>
      </Page>
    </Shell>
  );
}
