import {
  ArrowUpRight,
  Check,
  FileSearch,
  Gauge,
  MousePointer2,
  Sparkles,
  Target,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { scoreGuideStyles as s } from "../assets/dummyStyles";

const scoreMoments = [
  {
    number: "01",
    eyebrow: "Read the signal",
    title: "Start with what a recruiter sees in six seconds.",
    copy: "We turn the first scan into a clear baseline: what is already easy to find, and what is still hiding in plain sight.",
    score: 48,
    scoreLabel: "First read",
    focus: "Make your direction instantly clear",
    action: "Lead with a role title, specialty, and one proof point.",
    matched: 46,
    proof: 58,
    clarity: 41,
    tag: "Direction signal",
    icon: FileSearch,
  },
  {
    number: "02",
    eyebrow: "Find the proof",
    title: "Turn familiar responsibilities into evidence.",
    copy: "The score rises when your experience has a visible shape: action, scope, tool, and an outcome that can be trusted.",
    score: 67,
    scoreLabel: "Evidence added",
    focus: "Make every recent role pull its weight",
    action: "Replace one generic duty with a measurable result.",
    matched: 66,
    proof: 74,
    clarity: 62,
    tag: "Impact signal",
    icon: Target,
  },
  {
    number: "03",
    eyebrow: "Align the message",
    title: "Match the role without sounding manufactured.",
    copy: "Finally, we surface truthful language from the role and connect it to the work you have actually done.",
    score: 82,
    scoreLabel: "Ready to tailor",
    focus: "Use relevant language where it proves experience",
    action: "Add two role-specific terms beside real project examples.",
    matched: 86,
    proof: 78,
    clarity: 83,
    tag: "Role-fit signal",
    icon: Sparkles,
  },
];

const scoreMetrics = [
  ["Matched language", "matched"],
  ["Evidence", "proof"],
  ["Scan clarity", "clarity"],
];

const ScoreGuide = () => {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef([]);
  const activeMoment = scoreMoments[activeStep];
  const timelineProgress = (activeStep / (scoreMoments.length - 1)) * 100;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]) {
          setActiveStep(Number(visibleEntries[0].target.dataset.stepIndex));
        }
      },
      { rootMargin: "-20% 0px -38%", threshold: [0.2, 0.45, 0.7] },
    );

    const currentRefs = stepRefs.current;
    currentRefs.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      className={s.section}
      aria-labelledby="score-story-title"
    >
      <div className={s.introWrap}>
        <p className={s.badge}>
          <Gauge size={13} /> Your score, translated
        </p>
        <h2 id="score-story-title" className={s.title}>
          A score should feel like a{" "}
          <span className={s.titleAccent}>way forward.</span>
        </h2>
        <p className={s.subtitle}>
          Follow the scan as it moves from first impression to a focused,
          interview-ready application.
        </p>
      </div>

      <div className={s.bodyGrid}>
        <aside className={s.consoleWrap}>
          <div className={s.console}>
            <div className={s.consoleGrid} />
            <div className={s.consoleGlow} />
            <div className={s.consoleGlowAlt} />

            <div className={s.consoleHeader}>
              <div>
                <p className={s.consoleEyebrow}>Live score path</p>
                <p className={s.consoleFilename}>example-resume.pdf</p>
              </div>
              <span className={s.consoleStatusBadge}>
                <span className={s.consoleStatusDot} /> Scanning
              </span>
            </div>

            <div key={activeMoment.number} className={s.consoleData}>
              <div className={s.dialRow}>
                <div
                  className={s.dial}
                  style={s.scoreAngleStyle(activeMoment.score)}
                >
                  <div className={s.dialCore}>
                    <div>
                      <p className={s.dialScore}>{activeMoment.score}</p>
                      <p className={s.dialScoreSub}>out of 100</p>
                    </div>
                  </div>
                  <span
                    className={s.dialPin}
                    style={s.scoreAngleStyle(activeMoment.score)}
                  />
                </div>
              </div>

              <div className={s.dialLabelWrap}>
                <p className={s.dialLabel}>{activeMoment.scoreLabel}</p>
                <h3 className={s.dialTitle}>{activeMoment.focus}</h3>
                <p className={s.dialDescription}>{activeMoment.copy}</p>
              </div>

              <div className={s.metricsRow}>
                {scoreMetrics.map(([label, key]) => (
                  <div key={key} className={s.metricCell}>
                    <p className={s.metricValue}>
                      {activeMoment[key]}
                      <span className={s.metricSuffix}>%</span>
                    </p>
                    <p className={s.metricLabel}>{label}</p>
                  </div>
                ))}
              </div>

              <div className={s.nextMoveCard}>
                <div className={s.nextMoveRow}>
                  <span className={s.nextMoveIcon}>
                    <activeMoment.icon size={15} />
                  </span>
                  <div>
                    <p className={s.nextMoveEyebrow}>Next best move</p>
                    <p className={s.nextMoveText}>{activeMoment.action}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={s.scrollHint}>
              <MousePointer2 size={13} className={s.scrollHintIcon} /> Scroll
              the path to see what changes the score.
            </div>
          </div>
        </aside>

        <div className={s.storyCol}>
          <div className={s.storyHeader}>
            <div>
              <p className={s.storyEyebrow}>The score story</p>
              <h3 className={s.storyTitle}>
                Three signals. One clear edit path.
              </h3>
            </div>
            <span className={s.storyBadge}>Scroll-led guide</span>
          </div>

          <div className={s.timeline}>
            <span className={s.timelineLine} />
            <span
              className={s.timelineProgress}
              style={s.timelineProgressStyle(timelineProgress)}
            />

            {scoreMoments.map((moment, index) => {
              const Icon = moment.icon;
              const isActive = activeStep === index;

              return (
                <article
                  key={moment.number}
                  ref={(element) => {
                    stepRefs.current[index] = element;
                  }}
                  data-step-index={index}
                  className={`${s.card} ${isActive ? s.cardActive : ""}`}
                >
                  <span
                    className={`${s.node} ${isActive ? s.nodeActive : ""}`}
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={s.stepButton}
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Show step ${moment.number}: ${moment.eyebrow}`}
                  >
                    <div className={s.stepHeader}>
                      <div className={s.stepHeaderLeft}>
                        <span
                          className={`${s.stepIcon} ${
                            isActive ? s.stepIconActive : s.stepIconInactive
                          }`}
                        >
                          <Icon size={18} />
                        </span>
                        <div>
                          <p className={s.stepEyebrow}>{moment.eyebrow}</p>
                          <p className={s.stepNumber}>Step {moment.number}</p>
                        </div>
                      </div>
                      <span
                        className={`${s.stepTag} ${
                          isActive ? s.stepTagActive : s.stepTagInactive
                        }`}
                      >
                        {moment.tag}
                      </span>
                    </div>

                    <h4 className={s.stepTitle}>{moment.title}</h4>
                    <p className={s.stepCopy}>{moment.copy}</p>

                    <div className={s.stepFooter}>
                      <span className={s.stepExplore}>
                        Explore this signal <ArrowUpRight size={14} />
                      </span>
                      {isActive && (
                        <span className={s.stepInFocus}>
                          <Check size={13} strokeWidth={3} /> Now in focus
                        </span>
                      )}
                    </div>
                  </button>
                </article>
              );
            })}
          </div>

          <div id="features" className={s.featuresGrid}>
            {[
              [
                "No keyword fog",
                "Every suggestion points to a real section of your resume.",
              ],
              [
                "Truth stays central",
                "Only add language and results you can stand behind.",
              ],
              [
                "Work in priority",
                "Start with the smallest edit that makes the biggest difference.",
              ],
            ].map(([title, copy]) => (
              <div key={title} className={s.featureCard}>
                <p className={s.featureTitle}>{title}</p>
                <p className={s.featureCopy}>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScoreGuide;
