import Link from "next/link";
import Brand from "@/components/Brand";
import styles from "./page.module.css";

const pageTitle = "Offshore Team Turnaround Consulting";
const pageDescription =
  "Scott Smith helps companies fix underperforming offshore teams, improve delivery and accountability, and strengthen operations in India and the Philippines.";

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/offshore" },
  openGraph: {
    title: `${pageTitle} | Akhada Consulting`,
    description: pageDescription,
    url: "https://akhadaconsulting.com/offshore",
  },
};

const bookingUrl = "https://calendly.com/scott8smith/offshore-operations-consultation";

function BookingButton({ children }) {
  return (
    <a className={styles.button} href={bookingUrl} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function OffshorePage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.masthead}>
          <Brand />
          <span className={styles.tagline}>Clarity under pressure</span>
        </div>
      </header>

      <main className={styles.main}>
        <p className={styles.eyebrow}>For companies with an existing offshore team</p>
        <h1>{pageTitle}</h1>
        <p className={styles.subhead}>
          If your offshore team is missing deadlines, repeating mistakes, or
          taking too much of your managers&apos; time, Scott Smith helps you
          find what&apos;s breaking down and work with your existing team to fix
          it. He has led teams in India and the Philippines.
        </p>

        <div className={styles.videoEmbed}>
          <iframe
            src="https://api.riverside.fm/embeddable-components/embedded-assets/public/HDBSj-RN9TpO"
            title="Akhada Consulting Focus Offer"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
          />
        </div>

        <BookingButton>Book a Confidential Consultation</BookingButton>
        <p className={styles.note}>A free, confidential 30-minute conversation. No preparation required.</p>
        <div className={styles.rule} />
        <h2>Imagine an offshore team that:</h2>
        <div className={styles.issues}>
          <div className={styles.issue}>Takes ownership without constant follow-up.</div>
          <div className={styles.issue}>Communicates problems before they become emergencies.</div>
          <div className={styles.issue}>Delivers the additional capacity you invested in.</div>
        </div>
        <div className={styles.rule} />
        <h2>How we help you turn performance around.</h2>
        <div className={styles.issues}>
          <div className={styles.issue}><strong>Diagnose:</strong> Review performance, leadership, workflows, training, and the financial outcomes you expect.</div>
          <div className={styles.issue}><strong>Stabilize:</strong> Clarify ownership, address immediate problems, and establish measurable expectations.</div>
          <div className={styles.issue}><strong>Improve:</strong> Work with your leaders and team to build effective management practices and sustain better performance.</div>
        </div>
        <div className={styles.rule} />
        <section aria-labelledby="offshore-engagement">
          <h2 id="offshore-engagement">What the first engagement covers</h2>
          <p className={styles.subhead}>
            The free consultation covers what you expected from the team, where
            delivery is falling short, and whether an assessment makes sense.
            An assessment reviews work quality, missed deadlines, rework, and
            where decisions or handoffs get stuck. It identifies what to fix
            first and how to tell whether performance is improving. Akhada can
            also work alongside your managers to put those changes into practice.
          </p>
        </section>
        <p className={styles.about}>
          <strong>Scott Smith leads this work as Akhada&apos;s Principal Advisor.</strong>{" "}
          He spent 15 years working with teams in India, including three years
          living there, and has led teams in the Philippines. His work focuses
          on management, ownership, and delivery across locations.
        </p>
        <div className={styles.rule} />
        <section aria-labelledby="offshore-case-study">
          <p className={styles.eyebrow}>From Scott&apos;s operating experience</p>
          <h2 id="offshore-case-study">
            From about 10% to 50% of one product line&apos;s volume
          </h2>
          <p className={styles.subhead}>
            Our production team had developed a way of working that delivered
            good results. An internal partner needed to understand how we did
            it, and we had kept those methods within our team. I sat down with
            him, walked him through how we ran production, and shared what we
            had learned. After we started sharing that information, our team
            went from handling about 10% of the organization&apos;s volume for
            that product line to 50%.
          </p>
          <h3>What changed when customer service worked directly with production?</h3>
          <p className={styles.subhead}>
            In a separate pilot, I had customer service send quick-turnaround
            jobs straight to the offshore production team. The team sent
            completed work straight back to customer service. Quality improved
            and jobs came back faster. The people doing the work had a direct
            line to the people who understood what the customer needed.
          </p>
        </section>
        <div className={styles.rule} />
        <section aria-labelledby="offshore-questions">
          <h2 id="offshore-questions">Common questions about offshore operations</h2>
          <h3>What does an offshore operations consultant do?</h3>
          <p>An offshore operations consultant helps companies identify and address problems with outsourced team performance, management, training, workflows, communication, and accountability. Akhada works with business leaders to improve existing operations as well as build and lead new teams.</p>
          <h3>Can an underperforming offshore team be fixed without replacing it?</h3>
          <p>Often, yes. Before replacing people or vendors, examine whether the team has clear expectations, sufficient training, decision-making authority, useful feedback, and effective management. An assessment can help determine whether the problem is the operating structure, the team, or both.</p>
          <h3>Does Akhada work with existing outsourced teams?</h3>
          <p>Yes. Akhada helps companies improve existing outsourced operations, including teams in India and the Philippines. We start by understanding the current operation and its business objectives rather than assuming that a new staffing provider is necessary.</p>
          <h3>Who can help fix a struggling offshore team?</h3>
          <p>
            An offshore turnaround consultant can help when missed deadlines,
            recurring errors, or constant follow-up point to problems in how
            the team is managed. Scott works with your leaders and the existing
            team on ownership, handoffs, and delivery expectations. If the
            problem calls for code review or an architecture audit, bring in
            an engineering specialist for that part of the work.
          </p>
          <h3>Where should I start if my outsourced team is struggling?</h3>
          <p>Start by comparing expected results with actual quality, delivery, cost, and management effort. Read our guide on <Link href="/why-outsourcing-fails-and-how-to-fix-it">why outsourcing fails and how to fix it</Link> or book a free 30-minute consultation to discuss your situation.</p>
          <p>Learn more about <Link href="/scott-smith">Scott Smith, founder and principal advisor</Link>, and explore our <Link href="/insights">operational leadership insights</Link>.</p>
        </section>
        <div className={styles.bottom}>
          <h2>Let&apos;s find out what&apos;s keeping your team from delivering.</h2>
          <BookingButton>Book a Confidential Consultation</BookingButton>
          <p className={styles.note}>No obligation. We&apos;ll talk through your situation and whether I can help.</p>
        </div>
      </main>

      <footer className={styles.footer}>© 2026 Akhada Consulting · <Link href="/">Visit our main website</Link></footer>
    </div>
  );
}
