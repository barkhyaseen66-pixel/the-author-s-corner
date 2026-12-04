import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, BookOpen, Mail, Menu, PawPrint, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import boyImage from "@/assets/boy-character.jpg.asset.json";
import dadImage from "@/assets/dad-character.jpg.asset.json";
import fillyImage from "@/assets/filly-character.jpg.asset.json";
import sickDayImage from "@/assets/filly-story-sick-day.jpg.asset.json";
import storySpreadImage from "@/assets/filly-story-spread.jpg.asset.json";
import vetVisitImage from "@/assets/filly-story-vet-visit.jpg.asset.json";
import vetImage from "@/assets/veterinarian.jpg.asset.json";

const navigationItems = [
  { label: "Home", to: "/" },
  { label: "About the Author", to: "/about-the-author" },
  { label: "About the Book", to: "/about-the-book" },
  { label: "Blog", to: "/blog" },
  { label: "Platforms", to: "/platforms" },
  { label: "Contact", to: "/contact" },
] as const;

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand-link" to="/" aria-label="Christina Lyles, home">
          <span className="brand-emblem" aria-hidden="true">
            <PawPrint />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Christina Lyles</span>
            <span className="brand-caption">Author of Filly Is Very Silly</span>
          </span>
        </Link>

        <Button
          className="mobile-menu-toggle"
          variant="outline"
          size="icon"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>

        <nav
          className={`site-navigation${menuOpen ? " is-open" : ""}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          {navigationItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "nav-link is-active" }}
              inactiveProps={{ className: "nav-link" }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-signature" to="/">
          <PawPrint aria-hidden="true" />
          <span>Christina Lyles</span>
        </Link>
        <p>Made for little readers and the people who read with them.</p>
        <nav className="footer-navigation" aria-label="Footer navigation">
          {navigationItems.slice(1).map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
        <span className="footer-copyright">© {new Date().getFullYear()} Christina Lyles</span>
      </div>
    </footer>
  );
}

function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}

function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="page-intro">
      <span className="section-eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

export function HomePage() {
  return (
    <SiteLayout>
      <main className="site-main">
        <section className="home-hero">
          <div className="home-hero-copy">
            <span className="hero-kicker">
              <PawPrint aria-hidden="true" />
              A picture book by Christina Lyles
            </span>
            <h1 className="hero-title">
              Filly
              <span>Is Very Silly</span>
            </h1>
            <p className="hero-description">
              Meet a lovable pup, one very special friendship, and a story made for reading
              together.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg" className="story-button">
                <Link to="/about-the-book">
                  Meet the book <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Link className="text-link" to="/about-the-author">
                Meet Christina <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="hero-note">
              <BookOpen aria-hidden="true" />
              <span>A playful read for little animal lovers</span>
            </div>
          </div>
          <figure className="hero-art-frame">
            <img src={fillyImage.url} alt="Filly, a cheerful golden dog from the picture book" />
            <figcaption className="hero-art-caption">Meet Filly</figcaption>
          </figure>
        </section>

        <section className="story-preview-band" aria-labelledby="story-preview-title">
          <div className="story-preview-inner">
            <div className="story-preview-copy">
              <span className="section-eyebrow">A peek inside</span>
              <h2 id="story-preview-title">A little mischief. A lot of heart.</h2>
              <p>
                From muddy paws to a reassuring visit with the vet, Filly’s day is full of little
                surprises and big feelings.
              </p>
              <Button asChild variant="outline" className="outline-story-button">
                <Link to="/about-the-book">
                  Explore the story <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <figure className="story-spread-frame">
              <img src={storySpreadImage.url} alt="An illustrated two-page spread from Filly’s story" />
            </figure>
          </div>
        </section>

        <section className="home-author-note">
          <div className="home-author-note-inner">
            <span className="note-mark" aria-hidden="true">“</span>
            <div>
              <span className="section-eyebrow">The author</span>
              <h2>Stories are better when shared.</h2>
              <p>
                Christina Lyles brings readers into Filly’s world with a warm, playful picture book
                about friendship and caring for the ones we love.
              </p>
              <Link className="text-link" to="/about-the-author">
                About Christina <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <img src={boyImage.url} alt="The young boy who shares Filly’s story" />
          </div>
        </section>

        <section className="home-contact-strip">
          <div className="home-contact-inner">
            <div>
              <span className="section-eyebrow">Keep in touch</span>
              <h2>Have a note for Christina?</h2>
            </div>
            <Button asChild size="lg" className="story-button">
              <Link to="/contact">
                Get in touch <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}

export function AboutAuthorPage() {
  return (
    <SiteLayout>
      <main className="site-main inner-page">
        <PageIntro
          eyebrow="About the author"
          title="Meet Christina Lyles"
          description="The author behind the playful picture-book world of Filly Is Very Silly."
        />
        <section className="author-feature">
          <div className="author-feature-copy">
            <span className="section-eyebrow">A story to share</span>
            <h2>For the little moments that stay with us.</h2>
            <p>
              Christina Lyles is the author of <em>Filly Is Very Silly</em>, a picture book about a
              lively pup, a boy who loves him, and the kindness that shows up when a friend needs
              care.
            </p>
            <p>
              With lively illustrations and a read-aloud rhythm, Filly’s story makes room for
              laughter, tenderness, and conversations about looking after the animals in our lives.
            </p>
            <Button asChild size="lg" className="story-button">
              <Link to="/about-the-book">
                Discover the book <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <figure className="author-artwork">
            <img src={dadImage.url} alt="An illustrated father character from Filly’s story" />
            <figcaption>A story with family at its heart</figcaption>
          </figure>
        </section>
        <section className="author-values" aria-label="About the story">
          <article>
            <PawPrint aria-hidden="true" />
            <h3>Animal friends</h3>
            <p>A warm welcome for young readers who love their pets.</p>
          </article>
          <article>
            <BookOpen aria-hidden="true" />
            <h3>Read together</h3>
            <p>A playful story to share at bedtime or any time.</p>
          </article>
          <article>
            <Mail aria-hidden="true" />
            <h3>Say hello</h3>
            <p>Questions, kind notes, and reader messages are welcome.</p>
          </article>
        </section>
      </main>
    </SiteLayout>
  );
}

export function AboutBookPage() {
  return (
    <SiteLayout>
      <main className="site-main inner-page book-page">
        <PageIntro
          eyebrow="About the book"
          title="A very silly dog with a very big heart."
          description="Step into Filly’s world, where muddy paws, a loyal friend, and a little trip to the vet make one memorable day."
        />
        <section className="book-story-feature">
          <figure className="book-story-image">
            <img src={sickDayImage.url} alt="The boy gently comforting Filly on a quiet day" />
          </figure>
          <div className="book-story-copy">
            <span className="section-eyebrow">The story</span>
            <h2>From a big THUD to a helping hand.</h2>
            <p>
              Filly loves to roll around in the mud and bounce right onto the bed. But when this
              playful pup suddenly isn’t feeling well, his boy is there to help him get the care he
              needs.
            </p>
            <p>
              <em>Filly Is Very Silly</em> brings a little laughter and a gentle reminder that
              showing up for a friend can make all the difference.
            </p>
            <Link className="text-link" to="/platforms">
              See book platforms <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section className="book-quote-band">
          <span className="section-eyebrow">A line from Filly’s day</span>
          <blockquote>
            “He loves to roll around in mud, then jumps off my bed with a big THUD!”
          </blockquote>
        </section>
        <section className="book-gallery" aria-label="More illustrations from the book">
          <figure>
            <img src={vetVisitImage.url} alt="Filly visits the veterinarian with his young friend" />
            <figcaption>A reassuring visit to the vet</figcaption>
          </figure>
          <figure>
            <img src={vetImage.url} alt="The friendly veterinarian who cares for Filly" />
            <figcaption>A kind helper along the way</figcaption>
          </figure>
        </section>
      </main>
    </SiteLayout>
  );
}

const storyNotes = [
  {
    title: "A very silly day starts with muddy paws",
    description:
      "Filly’s favorite way to play leaves a trail of paw prints and one unforgettable thud. Some of the best story-time moments begin with a little mischief.",
    image: storySpreadImage.url,
    alt: "Filly rolling around outside before bounding onto the bed",
    label: "From the story",
  },
  {
    title: "Being there when a friend needs you",
    description:
      "When Filly is feeling poorly, his young friend stays close. Their quiet moment offers a gentle way to talk with children about care and compassion.",
    image: sickDayImage.url,
    alt: "A boy sitting beside Filly while the dog rests",
    label: "Little readers",
  },
  {
    title: "A kinder kind of trip to the vet",
    description:
      "A friendly veterinarian helps make an unfamiliar visit feel less daunting. Filly’s day is a reassuring reminder that asking for help is part of caring.",
    image: vetVisitImage.url,
    alt: "A veterinarian greeting Filly during his visit",
    label: "Behind the book",
  },
];

export function BlogPage() {
  return (
    <SiteLayout>
      <main className="site-main inner-page blog-page">
        <PageIntro
          eyebrow="The blog"
          title="Notes from Filly’s world."
          description="Story-time moments, book notes, and small reminders to be kind to the animals we love."
        />
        <section className="blog-grid" aria-label="Stories and notes">
          {storyNotes.map((note) => (
            <article className="blog-entry" key={note.title}>
              <figure className="blog-entry-image">
                <img src={note.image} alt={note.alt} />
              </figure>
              <div className="blog-entry-copy">
                <span className="section-eyebrow">{note.label}</span>
                <h2>{note.title}</h2>
                <p>{note.description}</p>
                <Link className="text-link" to="/about-the-book">
                  Explore the book <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>
    </SiteLayout>
  );
}

export function PlatformsPage() {
  return (
    <SiteLayout>
      <main className="site-main inner-page platforms-page">
        <PageIntro
          eyebrow="Platforms"
          title="Find Filly out in the world."
          description="A place for the official book and reader links—once availability is confirmed."
        />
        <section className="platforms-feature">
          <figure className="platforms-artwork">
            <img src={fillyImage.url} alt="Filly, the playful dog at the heart of the book" />
          </figure>
          <div className="platforms-copy">
            <span className="section-eyebrow">For curious readers</span>
            <h2>Verified links are coming soon.</h2>
            <p>
              Book and reading-platform details will be added here as they are confirmed. There is
              no online shop or checkout on this website.
            </p>
            <Button asChild variant="outline" className="outline-story-button">
              <Link to="/contact">
                Ask about the book <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
        <section className="platforms-note">
          <BookOpen aria-hidden="true" />
          <div>
            <h2>One little book, many ways to share a story.</h2>
            <p>
              When the official platforms are ready, this page will point readers in the right
              direction.
            </p>
          </div>
          <ArrowDown aria-hidden="true" />
        </section>
      </main>
    </SiteLayout>
  );
}

export function ContactPage() {
  return (
    <SiteLayout>
      <main className="site-main inner-page contact-page">
        <PageIntro
          eyebrow="Contact"
          title="Send Christina a note."
          description="For reader messages, book questions, or a friendly hello, get in touch directly."
        />
        <section className="contact-feature">
          <div className="contact-copy">
            <span className="contact-icon" aria-hidden="true">
              <Mail />
            </span>
            <span className="section-eyebrow">Get in touch</span>
            <h2>We’d love to hear from you.</h2>
            <p>
              Send a message by email or phone. Christina’s contact details are right here, ready
              for a quick hello.
            </p>
            <a className="contact-detail" href="mailto:rewireyourthinking32@gmail.com">
              <span>Email</span>
              <strong>rewireyourthinking32@gmail.com</strong>
              <ArrowRight aria-hidden="true" />
            </a>
            <a className="contact-detail" href="tel:+16039604909">
              <span>Phone</span>
              <strong>(603) 960-4909</strong>
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <figure className="contact-artwork">
            <img src={vetVisitImage.url} alt="A caring moment from Filly’s story" />
            <figcaption>Thanks for being part of Filly’s story.</figcaption>
          </figure>
        </section>
      </main>
    </SiteLayout>
  );
}