import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { AppointmentForm } from "@/components/account/AppointmentForm";
import styles from "@/components/account/account.module.css";

export const metadata: Metadata = {
  title: "Client services",
  description: "Book an appointment at the Lahore studio, or reach the house directly.",
};

export default function AccountPage() {
  return (
    <>
      <PageIntro
        eyebrow="Client services"
        letter="S"
        title="Speak to the house"
        titleLines={["Speak to", "the house"]}
        lead="Solenne is sold by conversation as much as by counter. Tell us what you're looking for and we'll take it from there."
      />
      <div className={`u-container ${styles.layout}`}>
        <div className={styles.aside}>
          <p>
            Whether it&rsquo;s an existing piece, a change to one, or a commission from a blank
            page, it starts the same way — a conversation, in daylight, with the material in front
            of you.
          </p>
          <p>
            Online accounts and checkout open later this year. Until then, orders are completed by
            hand, and your bag is saved to this device.
          </p>
          <div className={styles.contact}>
            <strong>The studio</strong>
            <br />
            Upper floor, off Mall Road, Lahore
            <br />
            By appointment, Tuesday to Saturday
            <br />
            <br />
            <strong>Write</strong>
            <br />
            studio@maisonsolenne.example
            <br />
            +92 42 000 0000
          </div>
        </div>
        <AppointmentForm />
      </div>
    </>
  );
}
