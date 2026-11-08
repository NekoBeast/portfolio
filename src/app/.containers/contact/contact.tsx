import {
  Section,
  ButtonGroup,
  PrimaryButton,
  SecondaryButton,
  ContactCard,
  ContactBadge,
  ContactTitle,
} from "./contactStyle";
const Contact = () => {
  return (
    <Section id="contact" maxwidth="56rem" style={{ textAlign: "center" }}>
      <ContactCard>
        <ContactBadge>SEND A SIGNAL</ContactBadge>

        <ContactTitle>TO BE CONTINUED...</ContactTitle>
        <p
          style={{
            fontWeight: 700,
            fontSize: "0.875rem",
            maxWidth: "28rem",
            margin: "0 auto 2rem auto",
            textTransform: "uppercase",
          }}
        >
          HAVE A PROJECT, COLLABORATION, OR QUESTION? HIT MY INBOX!
        </p>

        <ButtonGroup style={{ justifyContent: "center" }}>
          <PrimaryButton href="mailto:snarutorai@gmail.com">
            snarutorai@gmail.com
          </PrimaryButton>
          <SecondaryButton href="tel:9716093439">
            +977 9716093439
          </SecondaryButton>
        </ButtonGroup>
      </ContactCard>
    </Section>
  );
};

export default Contact