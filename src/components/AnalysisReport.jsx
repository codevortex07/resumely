import {
  AlertTriangle,
  BarChart3,
  Check,
  CircleCheck,
  ClipboardCheck,
  Lightbulb,
  ListChecks,
  Sparkles,
  Target,
} from "lucide-react";
import { forwardRef } from "react";
import {
  analysisReportStyles as s,
  scoreRingStyles as sr,
} from "../assets/dummyStyles";

const analysisIcons = {
  keywords: Target,
  impact: BarChart3,
  format: ClipboardCheck,
};

const ScoreRing = ({ score }) => {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={sr.wrap}>
      <svg className={sr.svg} viewBox="0 0 112 112" aria-hidden="true">
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="9"
        />
        <circle
          className={sr.circle}
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="url(#score-gradient)"
          strokeLinecap="round"
          strokeWidth="9"
          strokeDasharray={circumference}
          style={sr.ringOffsetStyle(offset)}
        />
        <defs>
          <linearGradient id="score-gradient" x1="0" x2="1">
            <stop stopColor="#9b8cff" />
            <stop offset="1" stopColor="#78e2a7" />
          </linearGradient>
        </defs>
      </svg>
      <div
        className={sr.textWrap}
        aria-label={`ATS score: ${score} out of 100`}
      >
        <span className={sr.scoreText}>{score}</span>
        <span className={sr.scoreSub}>out of 100</span>
      </div>
    </div>
  );
};

const AnalysisReport = forwardRef(function AnalysisReport(
  { report },
  resultSectionRef,
) {
  return (
    <section ref={resultSectionRef} className={s.section} aria-live="polite">
      <div className={s.headerRow}>
        <div className={s.healthContent}>
          <p className={s.headerEyebrow}>Your ATS report</p>
          <h2 className={s.headerTitle}>What to fix before you apply.</h2>
        </div>
        <p className={s.roleBadge}>
          <Sparkles size={13} className={s.roleBadgeIcon} />{" "}
          {report.role || "Role needs review"}
        </p>
      </div>

      <div className={s.topGrid}>
        <article className={s.healthCard}>
          <div className={s.healthHeader}>
            <Sparkles size={17} /> ATS score
          </div>
          <div className={s.healthBody}>
            <ScoreRing score={report.atsScore} />
            <div>
              <p className={s.healthTitle}>{report.scoreLabel}</p>
              <p className={s.healthDesc}>{report.overview}</p>
              <div className={s.healthBadge}>
                <Check size={12} className={s.healthBadgeIcon} /> Gemini
                analysis complete
              </div>
            </div>
          </div>
          <div className={s.statsRow}>
            {Object.entries(report.stats).map(([label, value]) => (
              <div key={label}>
                <p className={s.statValue}>{value}</p>
                <p className={s.statLabel}>
                  {label === "metrics"
                    ? "measurable results"
                    : label === "sections"
                      ? "core sections"
                      : label === "actionVerbs"
                        ? "action verbs"
                        : "words scanned"}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article className={s.breakdownCard}>
          <div className={s.breakdownHeader}>
            <div>
              <p className={s.breakdownTitle}>Score breakdown</p>
              <p className={s.breakdownSub}>
                A balanced view of relevance, evidence, structure, and clarity.
              </p>
            </div>
            <BarChart3 className={s.breakdownIcon} size={21} />
          </div>
          <div className={s.metricsGrid}>
            {report.metrics.map((metric, index) => (
              <div
                key={metric.label}
                className={s.metricCard}
                style={s.metricDelayStyle(index)}
              >
                <div className={s.metricHeader}>
                  <span className={s.metricLabel}>{metric.label}</span>
                  <span
                    className={s.metricValue}
                    style={s.metricColorStyle(metric.color)}
                  >
                    {metric.value}/100
                  </span>
                </div>
                <div className={s.metricTrack}>
                  <div
                    className={s.metricFill}
                    style={s.metricFillStyle(metric.value, metric.color)}
                  />
                </div>
                <p className={s.metricNote}>{metric.note}</p>
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className={s.midGrid}>
        <article className={s.roleCard}>
          <div className={s.roleHeader}>
            <div>
              <p className={s.breakdownTitle}>Role intelligence</p>
              <p className={s.mutedSub}>
                A single focus, inferred from the experience in your resume.
              </p>
            </div>
            <span className={s.roleAutoBadge}>Auto-detected</span>
          </div>
          {report.role ? (
            <>
              <div className={s.roleMatchRow}>
                <div>
                  <p className={s.roleName}>{report.role}</p>
                  <p className={s.roleHint}>
                    Best-fit role from your experience
                  </p>
                </div>
                <span className={s.roleConfidence}>
                  {report.roleInsight.confidence}%
                </span>
              </div>
              <div className={s.roleTrack}>
                <div
                  className={s.roleFill}
                  style={s.metricWidthStyle(report.roleInsight.confidence)}
                />
              </div>
              <div className={s.evidenceRow}>
                {report.roleInsight.evidence.map((signal) => (
                  <span key={signal} className={s.evidenceChip}>
                    {signal}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className={s.roleFallback}>
              This resume did not provide enough evidence for a reliable role.
              Add accurate job titles and role-specific responsibilities before
              analysing it again.
            </div>
          )}
        </article>

        <article className={s.careerCard}>
          <div className={s.careerHeader}>
            <BarChart3 className={s.careerIcon} size={19} />
            <div>
              <p className={s.careerTitle}>Career signal map</p>
              <p className={s.careerSub}>Other relevant patterns found.</p>
            </div>
          </div>
          <div className={s.altList}>
            {report.roleInsight.alternatives.length ? (
              report.roleInsight.alternatives.map((candidate, index) => {
                const width = Math.max(
                  12,
                  Math.round(
                    (candidate.rawScore /
                      (report.roleInsight.candidates[0]?.rawScore || 1)) *
                      100,
                  ) -
                    index * 6,
                );
                return (
                  <div key={candidate.role}>
                    <div className={s.altHeader}>
                      <span className={s.altName}>{candidate.role}</span>
                      <span className={s.altHint}>secondary signal</span>
                    </div>
                    <div className={s.altTrack}>
                      <div
                        className={s.altFill}
                        style={s.metricWidthStyle(width)}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className={s.altEmpty}>
                No other role was strongly supported by this resume.
              </p>
            )}
          </div>
        </article>
      </div>

      <div className={s.bottomGrid}>
        <article className={s.issuesCard}>
          <div className={s.issuesHeader}>
            <AlertTriangle className={s.issuesIcon} size={20} />
            <div>
              <h3 className={s.cardTitle}>Errors & attention points</h3>
              <p className={s.cardSub}>Fix high-impact items first.</p>
            </div>
          </div>
          <div className={s.issuesList}>
            {report.issues.map((issue) => (
              <div
                key={issue.title}
                className={`${s.issueCardBase} ${s.severity[issue.severity]}`}
              >
                <div className={s.issueHeader}>
                  <span className={s.issueArea}>{issue.area}</span>
                  <span className={s.issueSeverity}>{issue.severity}</span>
                </div>
                <p className={s.issueTitle}>{issue.title}</p>
                <p className={s.issueDetail}>{issue.detail}</p>
              </div>
            ))}
          </div>
        </article>

        <article className={s.recCard}>
          <div className={s.recHeader}>
            <Lightbulb className={s.recIcon} size={20} />
            <div>
              <h3 className={s.cardTitle}>Your improvement plan</h3>
              <p className={s.cardSub}>Concrete edits, ordered by value.</p>
            </div>
          </div>
          <div className={s.recList}>
            {report.recommendations.map((recommendation) => {
              const Icon = analysisIcons[recommendation.icon];
              return (
                <div key={recommendation.title} className={s.recItem}>
                  <span className={s.recIconWrap}>
                    <Icon size={17} />
                  </span>
                  <div>
                    <span
                      className={`${s.recPriorityBase} ${s.priority[recommendation.priority]}`}
                    >
                      {recommendation.priority}
                    </span>
                    <p className={s.recTitle}>{recommendation.title}</p>
                    <p className={s.recDesc}>{recommendation.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </div>

      <div className={s.hiddenBlock} aria-hidden="true">
        <article className={s.keywordsCard}>
          <div className={s.keywordsHeader}>
            <CircleCheck className={s.keywordsIcon} size={18} />
            <h3 className={s.keywordsTitle}>Keywords already working</h3>
          </div>
          <div className={s.keywordsList}>
            {report.matchedKeywords.length ? (
              report.matchedKeywords.map((keyword) => (
                <span key={keyword} className={s.keywordChip}>
                  {keyword}
                </span>
              ))
            ) : (
              <p className={s.keywordsEmpty}>
                No role keywords found yet—tailor your skills and experience to
                this role.
              </p>
            )}
          </div>
        </article>
        <article className={s.missingCard}>
          <div className={s.keywordsHeader}>
            <ListChecks className={s.missingIcon} size={18} />
            <h3 className={s.missingTitle}>Terms to add when accurate</h3>
          </div>
          <div className={s.keywordsList}>
            {report.missingKeywords.map((keyword) => (
              <span key={keyword} className={s.missingChip}>
                {keyword}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
});

export default AnalysisReport;
