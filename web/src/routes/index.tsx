import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ConnectGitHubButton } from "@/components/codepulse/connect-github-button";
import { LogoMark } from "@/components/codepulse/logo";
import { redirectIfLoggedIn } from "@/lib/route-guard";
import "@/components/codepulse/landing.css";

export const Route = createFileRoute("/")({
  beforeLoad: () => redirectIfLoggedIn(),
  validateSearch: (search: Record<string, unknown>) => ({
    error: typeof search.error === "string" ? search.error : undefined,
  }),
  head: () => ({
    meta: [
      { title: "CodePulse — AI code review for GitHub" },
      {
        name: "description",
        content:
          "CodePulse reviews every GitHub pull request the moment it opens and comments on the exact line that needs you, with a severity, a reason and a fix.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const { error } = Route.useSearch();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    void import("@/components/codepulse/cinematic-scene").then(({ startCinematic }) => {
      if (!cancelled && root.current) stop = startCinematic(root.current);
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <div className="cine" ref={root}>
      <canvas id="gl" />
      <div className="vig" />
      <div className="shade" id="shade" />
      <div className="grain" />

      <nav>
        <Link to="/" search={{ error: undefined }} className="lg" aria-label="CodePulse home">
          <LogoMark />
          CodePulse
        </Link>
        <span className="mono" style={{ opacity: 0.6 }}>
          AI code review · GitHub
        </span>
        <ConnectGitHubButton label="Sign in" className="cta" />
      </nav>

      <span className="mono fileTag" id="ftag">
        acme/api · PR #318 · api/users.ts
      </span>
      <div className="hud">
        <span className="mono" id="chap">
          01 — The diff
        </span>
        <div className="prog">
          <i id="pg" />
        </div>
        <span className="mono cue">
          <i />
          Scroll
        </span>
      </div>

      <main>
        <section className="ch" data-s="0" data-name="01 — The diff">
          <div className="pin">
            <div className="blk">
              {error === "oauth_failed" || error === "install_failed" ? (
                <p style={{ color: "#ff6b6b", marginBottom: 20 }}>
                  {error === "oauth_failed"
                    ? "GitHub sign-in did not complete. Please try again."
                    : "GitHub installation did not complete. Please try connecting again."}
                </p>
              ) : null}
              <span className="mono">CodePulse</span>
              <h1>
                <span className="ln">
                  <span>Every line</span>
                </span>
                <span className="ln">
                  <span>
                    has a <b>pulse.</b>
                  </span>
                </span>
              </h1>
              <p>
                Somewhere in this diff, one line will take production down. CodePulse finds it before your reviewers do,
                and comments on that exact line.
              </p>
              <div className="hacts">
                <ConnectGitHubButton label="Install on GitHub" showArrow className="btn" />
                <Link to="/dashboard" className="ghost">
                  View live demo
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="ch r" data-s="1" data-name="02 — The read">
          <div className="pin">
            <div className="blk">
              <span className="mono">02 — Read</span>
              <h2>
                It reads them
                <br />
                <b>all.</b>
              </h2>
              <p>
                The moment a pull request opens, CodePulse triages the risky files, then reads them chunk by chunk with a
                structured model.
              </p>
            </div>
          </div>
        </section>

        <section className="ch" data-s="2" data-name="03 — The gate">
          <div className="pin">
            <div className="blk">
              <span className="mono">03 — Defend</span>
              <h2>
                Untrusted text
                <br />
                stays <b>outside.</b>
              </h2>
              <p>
                PR titles, bodies, filenames and diffs are scanned for prompt injection. Anything hostile is blocked before
                the model ever sees it.
              </p>
            </div>
          </div>
        </section>

        <section className="ch c" data-s="3" data-name="04 — The finding">
          <div className="pin">
            <div className="blk">
              <span className="mono">04 — Comment</span>
              <div className="big">
                41<small>s</small>
              </div>
              <p>From opened to a comment on the exact line, with a severity, a reason and a fix.</p>
              <ConnectGitHubButton label="Install on GitHub" showArrow className="btn" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
