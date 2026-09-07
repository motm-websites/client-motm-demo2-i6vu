import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Clock, TrendingDown, Target, PhoneOff } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { usePopupForm } from '@/context/PopupFormContext';
import { fadeUp, staggerContainer, staggerItem } from '@/lib/animations';

// ── Image map (slug → webp path) ──────────────────────────────
const POST_IMAGES: Record<string, string> = {
  'why-industrial-companies-struggle-lead-generation': '/images/insight-lead-gen.webp',
  'abm-vs-generic-outreach-manufacturing-sales':       '/images/insight-abm.webp',
  'the-follow-up-problem-engineering-firms':           '/images/insight-followup.webp',
};

// ── Post data ─────────────────────────────────────────────────
// Add new posts here. slug must match InsightsPostPage registry.
const posts = [
  {
    slug: 'account-based-marketing-for-industrial-companies',
    category: 'Guide',
    readTime: '1 min read',
    date: '2026-09-07',
    title: 'account-based marketing for industrial companies',
    excerpt: 'Learn how account-based marketing for industrial companies aligns sales and marketing, prioritizes high-value accounts, and measures pipeline growth.',
    Icon: TrendingDown,
  },
  {
    slug: 'b2b-lead-generation-for-manufacturing-companies',
    category: 'Landing',
    readTime: '17 min read',
    date: '2026-07-31',
    title: 'B2B lead generation for manufacturing companies',
    excerpt: 'Learn how B2B lead generation works for industrial and manufacturing companies — from strategy to qualified pipeline. Discover the channels, processes, and specialist approaches that drive results.',
    Icon: TrendingDown,
  },
  {
    slug: 'why-industrial-companies-struggle-lead-generation',
    category: 'Lead Generation',
    readTime: '5 min read',
    date: '2026-07-15',
    title: 'Why Most Industrial Companies Struggle with B2B Lead Generation',
    excerpt:
      'Relying on referrals and trade shows worked for years. But the buyers have changed — and the playbooks that filled pipelines a decade ago are quietly failing engineering and manufacturing businesses today.',
    Icon: TrendingDown,
  },
  {
    slug: 'abm-vs-generic-outreach-manufacturing-sales',
    category: 'Strategy',
    readTime: '7 min read',
    date: '2026-06-28',
    title: 'ABM vs. Generic Outreach: What Actually Works in Manufacturing Sales',
    excerpt:
      'Spray-and-pray email sequences generate noise, not pipeline. Account-Based Marketing — done right — flips the model entirely. Here\'s how industrial companies are using it to reach exactly the decision-makers that matter.',
    Icon: Target,
  },
  {
    slug: 'the-follow-up-problem-engineering-firms',
    category: 'Sales Process',
    readTime: '4 min read',
    date: '2026-06-10',
    title: 'The Follow-Up Problem: How Engineering Firms Lose Deals They Already Won',
    excerpt:
      'The prospect was interested. The meeting went well. Then nothing — because no one followed up consistently. Weak follow-up isn\'t a sales rep problem. It\'s a systems problem. And it\'s costing engineering businesses more than they realise.',
    Icon: PhoneOff,
  },
];

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// ── PostCard ──────────────────────────────────────────────────
function PostCard({ post }: { post: (typeof posts)[number] }) {
  return (
    <motion.div variants={staggerItem}>
      <Link href={`/insights/${post.slug}`} className="group block h-full">
        <article
          className="h-full flex flex-col rounded-2xl border transition-all duration-300"
          style={{
            background: 'var(--bg-panel)',
            borderColor: 'var(--border-subtle)',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-accent)';
            (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
            (e.currentTarget as HTMLElement).style.boxShadow =
              '0 0 0 1px var(--border-accent), 0 20px 50px rgba(0,0,0,0.4)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)';
            (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
          }}
        >
          {/* Image panel */}
          <div
            className="relative overflow-hidden rounded-t-2xl"
            style={{ height: '160px' }}
          >
            <img
              src={POST_IMAGES[post.slug]}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg-panel)] opacity-60" />
            <div
              className="absolute bottom-3 left-4 flex items-center gap-2 rounded-full px-3 py-1"
              style={{
                background: 'rgba(0,212,255,0.1)',
                border: '1px solid var(--border-accent)',
              }}
            >
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'var(--accent-cyan)' }}
              >
                {post.category}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="flex flex-col flex-1 p-7">
            {/* Meta */}
            <div
              className="flex items-center gap-3 mb-4 text-xs font-medium uppercase tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h2
              className="font-heading font-bold leading-snug mb-3 flex-1 transition-colors duration-200"
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                color: 'var(--text-primary)',
              }}
            >
              {post.title}
            </h2>

            {/* Excerpt */}
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: 'var(--text-secondary)' }}
            >
              {post.excerpt}
            </p>

            {/* CTA */}
            <span
              className="flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
              style={{ color: 'var(--accent-cyan)' }}
            >
              Read article
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}

// ── Page ──────────────────────────────────────────────────────
export default function InsightsPage() {
  const { openPopup } = usePopupForm();

  return (
    <Layout>
      <Helmet>
        <title>Insights — MOTM Technologies | Industrial B2B Sales Intelligence</title>
        <meta
          name="description"
          content="Practical thinking on B2B lead generation, industrial sales strategy, and account-based marketing for engineering and manufacturing companies."
        />
      </Helmet>

      <section className="relative pt-36 pb-24 px-4 blueprint-grid overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[40vh] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(0,212,255,0.06) 0%, transparent 70%)',
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            className="max-w-2xl mb-16"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
              style={{ color: 'var(--accent-cyan)' }}
            >
              From the Field
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-heading font-extrabold leading-tight mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                color: 'var(--text-primary)',
              }}
            >
              Industrial Sales{' '}
              <span className="text-gradient">Intelligence</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Practical thinking on B2B lead generation, account-based marketing, and
              building predictable sales systems for engineering and manufacturing businesses.
            </motion.p>
          </motion.div>

          {/* Grid */}
          <motion.div
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            className="mt-20 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p
              className="text-base mb-6"
              style={{ color: 'var(--text-secondary)' }}
            >
              Want to discuss what these insights mean for your business?
            </p>
            <button
              onClick={() => openPopup()}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-heading font-semibold text-sm transition-all duration-200 hover:scale-[1.03]"
              style={{
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-accent)',
                color: 'var(--accent-cyan)',
              }}
            >
              Book a Free Strategy Call
              <ArrowRight size={15} />
            </button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
