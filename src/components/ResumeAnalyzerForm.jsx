import {
  AlertTriangle,
  ArrowRight,
  FileText,
  Gauge,
  LoaderCircle,
  Target,
  Upload,
  X,
} from "lucide-react";
import { useRef } from "react";
import { resumeAnalyzerFormStyles as s } from "../assets/dummyStyles";

const ResumeAnalyzerForm = ({
  resumeName,
  resumeText,
  detectedRole,
  jobDescription,
  isExtracting,
  isAnalysing,
  uploadError,
  onFileChange,
  onRemoveResume,
  onJobDescriptionChange,
  onAnalyse,
}) => {
  const fileInput = useRef(null);

  return (
    <div id="analyser" className={s.shell}>
      <div className={s.grid}>
        <div className={s.mainCol}>
          <div className={s.headerRow}>
            <div>
              <p className={s.eyebrow}>Resume checker</p>
              <h2 className={s.title}>Build your ATS report</h2>
            </div>
          </div>

          <input
            ref={fileInput}
            onChange={onFileChange}
            type="file"
            accept=".pdf,.docx,.txt"
            className={s.hiddenInput}
          />
          {resumeName ? (
            <div className={s.fileCard}>
              <span className={s.fileIconWrap}>
                <FileText size={21} />
              </span>
              <div className={s.fileTextWrap}>
                <p className={s.fileName}>{resumeName}</p>
              </div>
              <button
                onClick={onRemoveResume}
                className={s.removeButton}
                aria-label="Remove resume"
              >
                <X size={17} />
              </button>
            </div>
          ) : (
            <button
              disabled={isExtracting}
              onClick={() => fileInput.current?.click()}
              className={s.uploadButton}
            >
              <span className={s.uploadIconWrap}>
                {isExtracting ? (
                  <LoaderCircle className={s.spinIcon} size={21} />
                ) : (
                  <Upload size={21} />
                )}
              </span>
              <span className={s.uploadLabel}>
                {isExtracting ? (
                  "Reading your resume…"
                ) : (
                  <>
                    Drop your resume here or{" "}
                    <span className={s.uploadBrowseAccent}>browse files</span>
                  </>
                )}
              </span>
              <span className={s.uploadHint}>PDF, DOCX or TXT · Max 10 MB</span>
            </button>
          )}
          {uploadError && (
            <p className={s.uploadError}>
              <AlertTriangle size={15} className={s.uploadErrorIcon} />
              {uploadError}
            </p>
          )}

          <div className={s.roleSection}>
            <div className={s.roleLabelRow}>
              <label className={s.fieldLabel}>AI role detection</label>
              <span className={s.automaticTag}>Automatic</span>
            </div>
            <div className={s.roleCard}>
              <div className={s.roleRow}>
                <span className={s.roleIconWrap}>
                  <Target size={18} />
                </span>
                <div className={s.roleTextWrap}>
                  <p className={s.roleName}>
                    {detectedRole?.role ||
                      (detectedRole
                        ? "Role needs review"
                        : "Waiting for AI analysis")}
                  </p>
                  <p className={s.roleSub}>
                    {detectedRole?.role
                      ? `${detectedRole.confidence}% confidence from resume evidence`
                      : detectedRole
                        ? "Gemini could not verify a clear role from this resume."
                        : "Gemini will identify a specific role from your resume after analysis."}
                  </p>
                </div>
                {detectedRole?.role && (
                  <span className={s.autoMatchedBadge}>AI detected</span>
                )}
              </div>
              {detectedRole?.evidence.length > 0 && (
                <div className={s.evidenceRow}>
                  {detectedRole.evidence.slice(0, 4).map((signal) => (
                    <span key={signal} className={s.evidenceChip}>
                      {signal}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className={s.jobSection}>
            <label htmlFor="job-description" className={s.jobLabel}>
              Job description{" "}
              <span className={s.jobLabelOptional}>(recommended)</span>
            </label>
            <textarea
              id="job-description"
              value={jobDescription}
              onChange={onJobDescriptionChange}
              placeholder="Paste the job description to check its exact keywords and requirements."
              className={s.jobTextarea}
            />
          </div>

          <button
            disabled={!resumeText.trim() || isAnalysing || isExtracting}
            onClick={onAnalyse}
            className={s.analyseButton}
          >
            {isAnalysing ? (
              <>
                <LoaderCircle className={s.spinIcon} size={17} /> Checking ATS
                signals…
              </>
            ) : (
              <>
                Analyse my resume <ArrowRight size={17} />
              </>
            )}
          </button>
        </div>

        <aside className={s.aside}>
          <div className={s.asideOrb} />
          <div className={s.asideContent}>
            <div className={s.asideHeader}>
              <Gauge size={18} /> What we check
            </div>
            <h3 className={s.asideTitle}>
              A recruiter’s first scan, made visible.
            </h3>
            <p className={s.asideDesc}>
              Your report prioritises the signals that determine whether a
              resume is found, read, and understood.
            </p>
          </div>
          <div className={s.checklist}>
            {[
              [
                "ATS keyword match",
                "Compare your resume to the role language.",
              ],
              [
                "Impact & achievements",
                "Spot vague bullets and missing proof.",
              ],
              [
                "Structure & readability",
                "Check whether your content is easy to scan.",
              ],
            ].map(([title, description], index) => (
              <div key={title} className={s.checklistItem}>
                <span className={s.checklistNumber}>0{index + 1}</span>
                <div>
                  <p className={s.checklistTitle}>{title}</p>
                  <p className={s.checklistDesc}>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ResumeAnalyzerForm;
