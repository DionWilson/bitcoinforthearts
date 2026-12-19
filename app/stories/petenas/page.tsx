import FramedImage from "@/components/FramedImage";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "PeteNas \u2013 The Patience of the Question | Bitcoin for the Arts",
  description:
    "PeteNas, the Greek author and illustrator behind the Bitcoin in Simple Words trilogy, builds his books around a character who does not yet understand \u2014 and trusts readers to walk the question with him.",
};

const links = {
  website: "https://bitcoininsimplewords.com/en/",
  adventure: "https://bitcoininsimplewords.com/en/adventure/",
  x: "https://x.com/BTCsimplewords",
};

const extLink =
  "underline decoration-accent/40 underline-offset-2 transition-colors hover:text-accent hover:decoration-accent";

export default function PeteNasPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#7e57c2] to-[#4a148c]">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: [
              "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,0.04) 2px,rgba(255,255,255,0.04) 4px)",
              "repeating-linear-gradient(90deg,transparent,transparent 2px,rgba(255,255,255,0.04) 2px,rgba(255,255,255,0.04) 4px)",
            ].join(","),
          }}
        />
        <div className="relative mx-auto max-w-4xl px-6 py-16 sm:py-24">
          <Link
            href="/stories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 transition-colors hover:text-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            Back to Stories
          </Link>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            PeteNas &ndash; The Patience of the Question
          </h1>
          <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-white/60">
            Bitcoin For The Arts, Inc.
          </p>
        </div>
      </section>

      {/* Article body */}
      <article className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
        <div className="prose-article">
          <p>
            Most Bitcoin books begin with an author who knows. PeteNas begins
            with a boy who does not. The Greek writer and illustrator, who
            works in IT and publishes under a pen name, has built an
            illustrated trilogy around a character named Alex, and
            Alex&rsquo;s defining quality is that he has not yet understood
            anything. He asks what Bitcoin is. He asks why it was made. Much
            later, when he has begun to use it, he asks who is allowed to
            change its rules. The books do not rush him. That refusal to
            rush is the whole of the art.
          </p>

          <p>
            The origin of <em>Bitcoin in Simple Words</em> was not a thesis
            but a kitchen table. PeteNas first encountered Bitcoin in 2016,
            when it traded near four hundred dollars, and paid it almost no
            attention. A YouTube explanation in late 2017 pulled him in far
            enough to start reading, and the reading produced the condition
            familiar to anyone who has gone down this particular rabbit hole:
            every answer opened a new question, and the questions outpaced
            him. In 2019 he took an introductory course on digital currencies
            at the University of Nicosia, less for credentials than for a
            frame &mdash; a way, as he puts it, &ldquo;to put the pieces
            together instead of jumping from one explanation to the next.&rdquo;
          </p>

          <p>
            But the books came from somewhere closer than any classroom.
            Family, friends, and colleagues kept asking him the same
            question: <em>What exactly is Bitcoin?</em> He listened to how
            they asked it. He noticed which parts of his answers landed and
            which produced a polite nod and a change of subject. That
            listening is the research behind the trilogy, and it explains
            why the finished object reads less like instruction than like
            overheard conversation.
          </p>

          {/* PeteNas logo */}
          <div className="my-12 mx-auto max-w-sm">
            <FramedImage
              src="/petenas-logo.png"
              alt="The circular PeteNas monogram, gold initials on a navy field"
              caption="PeteNas logo. Image courtesy of PeteNas."
              aspectRatio="1 / 1"
            />
          </div>

          <p>
            Book One, published independently in both Greek and English, asks
            what Bitcoin really is and why it was created. Book Two puts it
            in Alex&rsquo;s hands, where wallets, transaction fees, and
            Lightning payments stop being vocabulary and start being things
            that happen. Book Three arrives at the question a reader can only
            ask once the rest has settled: who can change the rules, and
            could anyone switch the network off? The sequence is not
            arbitrary. It is the order in which an ordinary person actually
            becomes curious.
          </p>

          <p>
            PeteNas describes his method as starting with a question that
            sounds easy until you try to answer it.{" "}
            <em>
              &ldquo;If you ask Alex what money is, he&rsquo;ll probably say,
              &lsquo;It&rsquo;s what I have in the bank.&rsquo; I think most
              of us would say something like that. We use money every day,
              but we rarely stop to ask what makes it money in the first
              place.&rdquo;
            </em>{" "}
            Alex is therefore not a student to be filled but a stand-in for
            the reader&rsquo;s own assumptions, carried into the story intact
            and dismantled only at the pace the story allows. By the time
            Bitcoin enters the frame, the reader has already had to decide
            what they expect money to do.
          </p>

          {/* Book 1 cover */}
          <div className="my-12 mx-auto max-w-sm">
            <FramedImage
              src="/petenas-bitcoin-simple-words-book1-cover.jpg"
              alt="Bitcoin in Simple Words, Book 1: What Is Bitcoin, Really? English edition cover, showing Alex with a backpack looking out over a mountain valley"
              caption="Bitcoin in Simple Words, Book 1, English edition. Image courtesy of PeteNas."
              aspectRatio="2 / 3"
            />
          </div>

          <p>
            Writing about Bitcoin changed what he is willing to ask a reader
            to accept.{" "}
            <em>
              &ldquo;If I write that nobody can change the rules on their own,
              I want Alex to ask the obvious follow-up: what would happen if
              someone tried?&rdquo;
            </em>{" "}
            Following that question gives him a scene to write, and gives the
            reader a way to understand the claim rather than merely remember
            it. It is a working definition of pedagogy that most explainers
            never reach, and it has an unmistakable source. Running his own
            Bitcoin node taught him what verification feels like as an
            ordinary act &mdash; checking a transaction himself instead of
            trusting a website to confirm it had gone through. The habit
            migrated into the prose. Each claim in the trilogy comes with the
            question a skeptical reader would raise, because the author has
            made a practice of raising it first.
          </p>

          <p>
            Self-publishing is where the aesthetic becomes a position. It
            allowed him to let Alex dwell on a question that any
            already-converted reader would find obvious, and no editor could
            tell him the scene was slowing the book down. It also let him
            publish in Greek alongside English. Those original conversations
            happened in Greek, and he wanted the people who had asked him the
            question to read the answer in the language they had asked it in.
            For a global technology with a famously English-speaking
            commentariat, that choice is quietly radical: a book that returns
            to the room it came from.
          </p>

          <p>
            His own favorite piece is not a book at all.{" "}
            <a
              href={links.adventure}
              target="_blank"
              rel="noopener noreferrer"
              className={extLink}
            >
              <em>Alex&rsquo;s Bitcoin Adventure</em>
            </a>
            , hosted on his site, turns the trilogy&rsquo;s structure into
            something the reader walks through directly. A Bitcoin symbol
            begins in gray, and each check-in lights another stop in orange
            until the mark fills in. Readers can check in once a day. Every
            25 check-ins earn them a free chapter from Book 1.{" "}
            <em>
              &ldquo;In the book, you follow Alex&rsquo;s story. Here, you get
              a little journey of your own.&rdquo;
            </em>{" "}
            The progress bar is a small thing, and it is also the entire
            argument of his work rendered as an interface: understanding is a
            route with stops on it, and the gray parts are not a
            failure.
          </p>

          <p>
            On the economics, he is refreshingly unwilling to oversell.
            Bitcoin has not made him financially independent as an author.
            What it changed was how he thinks about reaching readers at all.
            Watching people transact directly made him ask what he could offer
            directly: free guides, short videos, a way for a reader to earn a
            chapter straight from him. He still sells through bookstores. But
            on his own site he decides what is given away and how a reader
            first finds the work &mdash; a modest sovereignty, accurately
            described, which is worth more than a grand one asserted.
          </p>

          <blockquote>
            <p>
              &ldquo;Start with a question you&rsquo;re genuinely curious
              about. Then try explaining what you&rsquo;ve learned to someone
              who&rsquo;s never heard of a wallet or a block. Notice where
              they interrupt you. The question they ask is often more
              interesting than the explanation you had planned.&rdquo;
            </p>
          </blockquote>

          <p>
            His advice to other artists is the method stated plainly, and it
            ends where his books begin &mdash; with an interruption treated as
            a gift rather than an obstacle. Start with one illustrated scene
            that carries one idea, he says, and if your reader can explain it
            back in their own words, you have done something useful.
          </p>

          <p>
            Bitcoin For The Arts is proud to feature PeteNas, whose
            contribution to this movement is neither a manifesto nor a market
            call but something scarcer: the willingness to sit inside a
            beginner&rsquo;s confusion long enough to draw it. The culture
            around this technology has no shortage of people who can explain
            it. It has far fewer who remember, in the body, what it was like
            not to understand &mdash; and fewer still with the patience to
            make that not-understanding beautiful.
          </p>

          <p className="text-sm italic text-muted">
            Images courtesy of PeteNas.
          </p>
        </div>

        {/* Artist links */}
        <div className="mt-14 rounded-2xl border border-[#d4af37]/40 bg-surface/50 p-6 sm:p-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
            Explore the Artist
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Read <em>Bitcoin in Simple Words</em>, walk{" "}
            <em>Alex&rsquo;s Bitcoin Adventure</em>, and follow PeteNas for
            new chapters and guides.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={links.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#d4af37] px-5 py-2.5 text-sm font-semibold text-[#d4af37] transition-colors hover:bg-[#d4af37]/10"
            >
              bitcoininsimplewords.com
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-4.5-6H21m0 0v7.5m0-7.5l-11.25 11.25"
                />
              </svg>
            </a>
            <a
              href={links.adventure}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#d4af37] px-5 py-2.5 text-sm font-semibold text-[#d4af37] transition-colors hover:bg-[#d4af37]/10"
            >
              Alex&rsquo;s Bitcoin Adventure
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-4.5-6H21m0 0v7.5m0-7.5l-11.25 11.25"
                />
              </svg>
            </a>
            <a
              href={links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#d4af37] px-5 py-2.5 text-sm font-semibold text-[#d4af37] transition-colors hover:bg-[#d4af37]/10"
            >
              @BTCsimplewords
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-4.5-6H21m0 0v7.5m0-7.5l-11.25 11.25"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Back to stories */}
        <div className="mt-8 border-t border-border pt-8">
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:opacity-80"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            Back to Artist Stories
          </Link>
        </div>
      </article>
    </main>
  );
}
