import React from 'react';
import { Link, Redirect, useParams } from 'wouter';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Clock } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { usePopupForm } from '@/context/PopupFormContext';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/animations';

// ── Types ─────────────────────────────────────────────────────
interface SubSection {
  heading: string;
  body: string;
}
interface Section {
  heading: string;
  body: string;
  subSections?: SubSection[];
}
interface FAQ {
  q: string;
  a: string;
}
interface Article {
  title: string;
  category: string;
  readTime: string;
  date: string;
  metaDescription: string;
  lead: string;
  sections: Section[];
  faqs: FAQ[];
}

// ── Article registry ──────────────────────────────────────────
// Add a new entry whenever you publish a new post.
// slug keys must match InsightsPage.tsx post slugs.
const articles: Record<string, Article> = {
  'why-industrial-companies-struggle-lead-generation': {
    title: 'Why Most Industrial Companies Struggle with B2B Lead Generation',
    category: 'Lead Generation',
    readTime: '5 min read',
    date: '2026-07-15',
    metaDescription:
      'Referrals and trade shows used to fill pipelines for engineering and manufacturing businesses. Discover why those playbooks are failing — and what a structured B2B lead generation system looks like today.',
    lead:
      "Referrals and trade shows filled the pipeline for years. The buyers haven't disappeared — but how they discover vendors, evaluate options, and make decisions has changed completely. Most industrial businesses haven't changed with them.",
    sections: [
      {
        heading: 'The Referral Dependency Problem',
        body: "A business that grows entirely through referrals isn't really running a sales operation — it's running a reputation system. Reputation is valuable. But it doesn't scale, it can't be accelerated, and when a key relationship retires or a long-term customer reduces spend, there's no pipeline to absorb the impact.",
        subSections: [
          {
            heading: 'What referral dependency looks like in practice',
            body: 'No systematic outreach. No ideal customer profile. No structured follow-up cadence. Revenue is predictable only in the sense that last year looked similar to the year before — which is fine until it isn\'t. When market conditions shift or a major account goes quiet, there\'s no engine to replace what\'s lost.',
          },
        ],
      },
      {
        heading: 'Why Standard B2B Lead Generation Fails for Industrial Companies',
        body: "Generic outreach — cold email blasts to purchased lists, LinkedIn spam, junior SDRs reading from a script — produces noise in most sectors. In industrial and engineering markets, it produces nothing. Buyers in these sectors have long buying cycles, multiple decision-makers, and deep scepticism of vendors who clearly don't understand their domain. Outreach that doesn't speak to their specific problems doesn't just get ignored — it actively damages credibility.",
        subSections: [
          {
            heading: 'The decision-maker problem',
            body: "In a precision manufacturing company, the decision to bring on a new growth partner might involve the MD, the head of sales, a business development manager, and sometimes a technical director. Generic outreach that reaches one inbox and stops there never builds the consensus needed to move forward. An account-based approach that maps and engages all relevant stakeholders from the start is a fundamentally different — and more effective — model.",
          },
          {
            heading: 'The timing problem',
            body: "Industrial procurement cycles are long. A company that's satisfied with its current pipeline today might be actively looking for a growth partner in six months. Lead generation that fires once and stops — a single email, a single call — misses the majority of the opportunity. Consistent, structured follow-up across multiple channels is what converts 'not now' into 'yes'.",
          },
        ],
      },
      {
        heading: 'What a Structured Lead Generation System Looks Like',
        body: "The industrial businesses that are generating consistent B2B pipeline share a few characteristics: they've defined their ideal customer profile with specificity (not just 'manufacturing companies' but the specific segments, sizes, and buying contexts where they win); they're running structured multi-channel outreach across calling, email, LinkedIn, and direct visits; and they have a consistent follow-up cadence that keeps them present throughout a prospect's buying journey — not just at the moment when the prospect raises their hand.",
      },
    ],
    faqs: [
      {
        q: "We've been in business 20 years on referrals. Why change now?",
        a: "Referrals reflect the relationships you built in the past. A structured lead generation system builds the relationships you'll need in the future. The two approaches aren't mutually exclusive — but companies that add a structured engine alongside their referral base grow significantly faster than those that rely on referrals alone.",
      },
      {
        q: 'How long does it take to see results from a structured approach?',
        a: 'Typically 60–90 days to see initial qualified conversations, and 3–6 months to see consistent pipeline flow. The timeline depends on sales cycle length, how well the ideal customer profile is defined, and how consistent the outreach execution is.',
      },
      {
        q: 'Do we need a large sales team to run structured lead generation?',
        a: 'No. Many industrial businesses run effective lead generation with a small team — or with an embedded partner that acts as their growth engine. The critical factor is a structured process and consistent execution, not headcount.',
      },
      {
        q: 'What channels work best for industrial B2B outreach?',
        a: "It depends on your segment and ideal customer profile. In most industrial markets, a combination of direct calling, LinkedIn engagement, email sequences, and periodic direct visits outperforms any single channel. The key is consistency across all of them — not high volume on one.",
      },
    ],
  },

  'abm-vs-generic-outreach-manufacturing-sales': {
    title: 'ABM vs. Generic Outreach: What Actually Works in Manufacturing Sales',
    category: 'Strategy',
    readTime: '7 min read',
    date: '2026-06-28',
    metaDescription:
      'Generic outreach generates noise in manufacturing sales. Account-Based Marketing targets the exact decision-makers that matter. Here\'s how ABM works in practice for industrial and engineering companies.',
    lead:
      "Most B2B outreach in the industrial sector is volume-based: more calls, more emails, more connections. ABM flips the model — instead of reaching many weakly, it focuses on reaching the right accounts deeply. The results in manufacturing sales are not comparable.",
    sections: [
      {
        heading: "What's Wrong With Generic Outreach in Industrial Markets",
        body: "Industrial buyers aren't impressed by generic outreach. They know immediately whether a vendor understands their world — and most don't. A cold email that talks about 'driving revenue growth' or 'improving operational efficiency' without demonstrating any knowledge of the recipient's specific segment, challenge, or buying context goes straight to deleted items. Worse, it marks the sender as someone who clearly hasn't done their homework.",
        subSections: [
          {
            heading: 'The spray-and-pray problem',
            body: "Generic outreach at scale trades quality for quantity. In sectors with short sales cycles and low deal values, that trade can work. In industrial and engineering markets — where deals are high-value, buying cycles are long, and relationships are the foundation of every transaction — it consistently underperforms. You're not trying to reach everyone. You're trying to reach the right people.",
          },
        ],
      },
      {
        heading: 'How ABM Works in Practice',
        body: "Account-Based Marketing (ABM) starts with a target account list — a defined set of companies that match your ideal customer profile — rather than a broad outreach list. It then maps the key decision-makers within those accounts, understands their specific context and challenges, and runs co-ordinated outreach across multiple channels to build awareness and trust before a direct conversation.",
        subSections: [
          {
            heading: 'Defining the ideal customer profile',
            body: 'An effective ABM programme in manufacturing sales starts with a precise ICP: not just industry and size, but buying context. Which companies have the specific challenge you solve? Which ones have the budget authority and the organisational maturity to act on it? Which ones are likely to be in an active evaluation cycle in the next 6–12 months? The tighter the ICP, the higher the conversion rate from outreach to conversation.',
          },
          {
            heading: 'Multi-stakeholder engagement',
            body: "In industrial companies, buying decisions rarely sit with one person. ABM maps the full decision-making unit — the MD, the sales head, the business development lead, and any technical or operational stakeholders — and runs personalised outreach to each. When multiple people in the same account are hearing a consistent, relevant message, conversion rates increase dramatically.",
          },
          {
            heading: 'The role of LinkedIn in industrial ABM',
            body: "LinkedIn is uniquely valuable in industrial B2B because it's where engineering and manufacturing decision-makers are professionally active. A well-run LinkedIn outreach programme — personalised connection requests, relevant content engagement, direct messaging with specific context — builds familiarity before a phone call lands. That familiarity translates directly to call pick-up rates and conversation quality.",
          },
        ],
      },
      {
        heading: 'ABM Results in Industrial Markets',
        body: "In our experience running ABM programmes for industrial and engineering businesses, a well-executed ABM approach consistently outperforms generic outreach on every meaningful metric: qualified conversation rate, meeting-to-opportunity conversion, average deal value, and sales cycle length. The improvement isn't marginal — companies that make the transition from spray-and-pray to ABM typically see qualified pipeline increase by 2–4× within the first six months.",
      },
    ],
    faqs: [
      {
        q: 'How many accounts should an ABM programme target?',
        a: "It depends on deal size and sales cycle length. For high-value industrial accounts with long sales cycles, a focused list of 50–150 target accounts typically produces better results than a broad list of 500+. Quality of engagement beats volume of outreach.",
      },
      {
        q: 'How long does it take to build an ABM programme?',
        a: "An initial ABM programme — defined ICP, target account list, decision-maker mapping, and outreach cadence — can be operational within 3–4 weeks. The first qualified conversations typically appear within 4–8 weeks of execution starting.",
      },
      {
        q: "We don't have a large marketing budget. Can we still run ABM?",
        a: "ABM is actually well-suited to constrained budgets because it concentrates resources on the accounts most likely to convert, rather than spreading them thinly. A focused ABM programme with disciplined execution outperforms a large generic outreach budget in almost every industrial market context.",
      },
      {
        q: 'How do we measure whether ABM is working?',
        a: "The primary metrics are: target account engagement rate (what percentage of your target accounts have had a meaningful touchpoint), qualified conversation rate (conversations with decision-makers per account contacted), and pipeline contribution from target accounts. Secondary metrics include LinkedIn connection acceptance rate, email open and response rates, and meeting-to-opportunity conversion.",
      },
    ],
  },

  'the-follow-up-problem-engineering-firms': {
    title: 'The Follow-Up Problem: How Engineering Firms Lose Deals They Already Won',
    category: 'Sales Process',
    readTime: '4 min read',
    date: '2026-06-10',
    metaDescription:
      "Engineering and manufacturing businesses lose qualified deals not through poor proposals — but through inconsistent follow-up. Here's why follow-up fails and how a structured process fixes it.",
    lead:
      "The meeting went well. The prospect asked good questions. They said they'd be in touch. Then nothing. Not because they weren't interested — but because no one followed up, and by the time someone did, the moment had passed.",
    sections: [
      {
        heading: "Why Follow-Up Fails in Engineering and Manufacturing Sales",
        body: "Follow-up failure isn't usually a motivation problem or a capability problem. It's a systems problem. When follow-up depends on individual sales reps remembering who to call, when, and with what message — rather than a structured process that makes the next action clear — deals slip through the cracks consistently.",
        subSections: [
          {
            heading: 'The mental load problem',
            body: "An engineer-turned-sales professional managing 40 active conversations while also delivering on existing projects doesn't have the cognitive bandwidth to maintain a structured follow-up cadence across all of them. Without a system that surfaces the right action at the right time, follow-up becomes sporadic — and sporadic follow-up loses deals.",
          },
          {
            heading: 'The timing problem',
            body: "Industrial buying decisions have long lead times. A prospect who said 'we're not ready for another three months' needs to hear from you at month three — not month six when you finally remember to follow up. Consistent cadence through the silence between initial interest and active decision is what keeps you in the conversation when the buyer is ready to move.",
          },
        ],
      },
      {
        heading: 'The Real Cost of Weak Follow-Up',
        body: "The most expensive deals in engineering sales aren't the ones where a competitor undercut on price. They're the ones where a competitor simply followed up more consistently. The prospect wasn't choosing between your proposal and a better one — they were choosing between your firm (which went quiet) and another firm (which stayed present). That's a systems gap, not a sales skills gap.",
      },
      {
        heading: 'What a Structured Follow-Up Process Looks Like',
        body: "An effective follow-up system for engineering and manufacturing sales defines: the sequence of touchpoints from initial meeting to decision (call, email, LinkedIn, direct visit — not one channel), the frequency and timing of each touchpoint, the specific context or value each touchpoint delivers (not 'just checking in' — a relevant insight, a case reference, a question that advances the conversation), and the trigger criteria for escalating, pausing, or closing an opportunity.",
        subSections: [
          {
            heading: 'Multi-channel follow-up in practice',
            body: "A single follow-up email after a meeting isn't a follow-up cadence. An effective sequence in industrial sales typically runs across 8–12 touchpoints over 60–90 days — a combination of calls, emails, LinkedIn messages, and where appropriate, a direct visit. Each touchpoint adds a small increment of value. Together, they build the consistency and presence that serious buyers associate with serious suppliers.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How many follow-up attempts before we give up on a prospect?",
        a: "In industrial sales with long buying cycles, 8–12 structured touchpoints over 60–90 days is a reasonable benchmark for an initial sequence. After that, a lower-frequency 'keep warm' cadence (one touchpoint per month) keeps you present without consuming disproportionate sales resource.",
      },
      {
        q: 'What should a follow-up message actually say?',
        a: "'Just checking in' is not a follow-up message. Every touchpoint should deliver a small increment of value or advance the conversation: a relevant case study, a question about something that came up in the last meeting, an observation about something happening in their market. Specificity and relevance signal that you're paying attention.",
      },
      {
        q: 'How do we build a follow-up process without a large CRM investment?',
        a: "You don't need a large CRM. A simple structure — a shared spreadsheet, a lightweight pipeline tool, or a basic CRM — with a defined follow-up sequence and clear ownership per opportunity is enough to transform follow-up consistency. The structure matters more than the tool.",
      },
      {
        q: "We have a small sales team. How do we find time for consistent follow-up?",
        a: "Consistent follow-up takes less time than it feels like. A structured cadence of 8–12 touchpoints across 60–90 days, template-supported and time-blocked, typically requires 20–30 minutes per active opportunity per week. The ROI on that time — relative to the deals currently being lost to follow-up gaps — is almost always significant.",
      },
    ],
  },
};

// ── Helpers ───────────────────────────────────────────────────
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// ── Typography helpers ────────────────────────────────────────
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="font-heading font-bold leading-snug mb-4"
      style={{
        fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)',
        color: 'var(--text-primary)',
        paddingBottom: '0.6rem',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="font-heading font-semibold mb-2 mt-1"
      style={{
        fontSize: '1.05rem',
        color: 'var(--text-primary)',
      }}
    >
      {children}
    </h3>
  );
}

function BodyText({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="leading-relaxed mb-5"
      style={{
        fontSize: '1rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.8,
      }}
    >
      {children}
    </p>
  );
}

// ── Page ──────────────────────────────────────────────────────
export default function InsightsPostPage() {
  const params = useParams<{ slug: string }>();
  const { openPopup } = usePopupForm();
  const article = params.slug ? articles[params.slug] : undefined;

  if (!article) {
    return <Redirect to="/insights" />;
  }

  return (
    <Layout>
      <Helmet>
        <title>{article.title} — MOTM Technologies Insights</title>
        <meta name="description" content={article.metaDescription} />
      </Helmet>

      <div className="relative min-h-screen pt-32 pb-24 px-4">
        {/* Subtle background glow */}
        <div
          className="fixed top-0 left-1/2 -translate-x-1/2 w-[50vw] h-[30vh] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(0,212,255,0.04) 0%, transparent 70%)',
          }}
        />

        <div className="max-w-3xl mx-auto relative z-10">
          {/* Back link */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-10"
          >
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-200 hover:opacity-80"
              style={{ color: 'var(--accent-cyan)' }}
            >
              <ArrowLeft size={14} />
              All Insights
            </Link>
          </motion.div>

          {/* Article header */}
          <motion.header
            className="mb-10"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={staggerItem}
              className="flex items-center gap-3 mb-5"
            >
              <span
                className="text-xs font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-full"
                style={{
                  background: 'rgba(0,212,255,0.08)',
                  border: '1px solid var(--border-accent)',
                  color: 'var(--accent-cyan)',
                }}
              >
                {article.category}
              </span>
              <span
                className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                <Clock size={11} />
                {article.readTime}
              </span>
              <time
                dateTime={article.date}
                className="text-xs font-medium uppercase tracking-wider"
                style={{ color: 'var(--text-muted)' }}
              >
                {formatDate(article.date)}
              </time>
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="font-heading font-extrabold leading-tight mb-6"
              style={{
                fontSize: 'clamp(1.75rem, 4.5vw, 2.75rem)',
                color: 'var(--text-primary)',
              }}
            >
              {article.title}
            </motion.h1>

            {/* Lead paragraph */}
            <motion.p
              variants={staggerItem}
              className="text-lg leading-relaxed pl-5 italic"
              style={{
                color: 'var(--text-secondary)',
                borderLeft: '3px solid var(--accent-cyan)',
              }}
            >
              {article.lead}
            </motion.p>
          </motion.header>

          {/* Divider */}
          <hr className="mb-10" style={{ borderColor: 'var(--border-subtle)' }} />

          {/* Article body */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {article.sections.map((section, i) => (
              <motion.section key={i} variants={staggerItem} className="mb-10">
                <SectionHeading>{section.heading}</SectionHeading>
                <BodyText>{section.body}</BodyText>

                {section.subSections?.map((sub, j) => (
                  <div key={j} className="ml-5 mt-6">
                    <SubHeading>{sub.heading}</SubHeading>
                    <BodyText>{sub.body}</BodyText>
                  </div>
                ))}
              </motion.section>
            ))}
          </motion.div>

          {/* FAQ */}
          {article.faqs.length > 0 && (
            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              aria-labelledby="faq-heading"
              className="mb-12 rounded-2xl p-8"
              style={{
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <h2
                id="faq-heading"
                className="font-heading font-bold mb-7 flex items-center gap-3"
                style={{ fontSize: '1.35rem', color: 'var(--text-primary)' }}
              >
                <span
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-extrabold flex-shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                    color: '#050B16',
                  }}
                  aria-hidden="true"
                >
                  ?
                </span>
                Frequently Asked Questions
              </h2>

              <dl>
                {article.faqs.map((faq, i) => (
                  <div
                    key={i}
                    className={i < article.faqs.length - 1 ? 'pb-6 mb-6' : ''}
                    style={
                      i < article.faqs.length - 1
                        ? { borderBottom: '1px solid var(--border-subtle)' }
                        : {}
                    }
                  >
                    <dt
                      className="font-heading font-semibold mb-2 leading-snug"
                      style={{ fontSize: '0.97rem', color: 'var(--text-primary)' }}
                    >
                      {faq.q}
                    </dt>
                    <dd
                      className="leading-relaxed"
                      style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', margin: 0 }}
                    >
                      {faq.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.section>
          )}

          {/* Footer CTA */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-3xl p-10 text-center"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(0,212,255,0.07) 0%, rgba(0,102,255,0.04) 50%, transparent 100%)',
              border: '1px solid var(--border-accent)',
            }}
          >
            <p
              className="font-heading font-bold mb-3"
              style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}
            >
              Want to put this into practice for your business?
            </p>
            <p
              className="text-sm leading-relaxed mb-7 max-w-md mx-auto"
              style={{ color: 'var(--text-secondary)' }}
            >
              Book a free strategy call and we'll show you exactly where your sales system has gaps — and how to close them.
            </p>
            <button
              onClick={() => openPopup()}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-heading font-bold text-sm transition-all duration-200 hover:scale-[1.03]"
              style={{
                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                color: '#050B16',
              }}
            >
              Book a Free Strategy Call
            </button>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
