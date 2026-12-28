import { ScanSearch } from "lucide-react";
import { useRef, useState } from "react";
import {
  analyseResumeWithGemini,
  extractResumeText,
} from "../lib/atsEngine";
import { bannerStyles as s} from "../assets/dummyStyles";
import AnalysisReport from "./AnalysisReport";
import ResumeAnalyzerForm from "./ResumeAnalyzerForm";

const Banner = () => {
  const resultSection = useRef(null);
  const [resumeName, setResumeName] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isExtracting, setIsExtracting] = useState(false);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [report, setReport] = useState(null);

  const resetReport = () => setReport(null);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setUploadError(
        "This file is larger than 10 MB. Please upload a smaller PDF, DOCX, or TXT resume.",
      );
      event.target.value = "";
      return;
    }

    setIsExtracting(true);
    setUploadError("");
    setReport(null);
    try {
      const extractedText = await extractResumeText(file);
      if (extractedText.trim().length < 30)
        throw new Error(
          "We could not read enough text from this file. Please upload a text-based PDF, DOCX, or TXT resume.",
        );
      setResumeName(file.name);
      setResumeText(extractedText.trim());
    } catch (error) {
      setResumeName("");
      setResumeText("");
      setUploadError(error.message || "We could not read this resume file.");
    } finally {
      setIsExtracting(false);
      event.target.value = "";
    }
  };

  const removeResume = () => {
    setResumeName("");
    setResumeText("");
    resetReport();
  };

  const handleJobDescriptionChange = (event) => {
    setJobDescription(event.target.value);
    resetReport();
  };

  const runAnalysis = async () => {
    if (!resumeText.trim() || isAnalysing) return;
    setIsAnalysing(true);
    setReport(null);
    setUploadError("");
    try {
      const analysis = await analyseResumeWithGemini({
        resumeText,
        jobDescription,
      });
      setReport(analysis);
      window.setTimeout(
        () =>
          resultSection.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          }),
        100,
      );
    } catch (error) {
      setUploadError(error.message || "Gemini could not analyse this resume.");
    } finally {
      setIsAnalysing(false);
    }
  };

  return (
    <main id="top" className={s.main}>
      <section className={s.section}>
        <div className={s.orbOne} />
        <div className={s.orbTwo} />

        <div className={s.heroWrap}>
          <div className={s.heroBadge}>
            <ScanSearch size={14} /> Role-aware ATS analysis
          </div>
          <h1 className={s.heroTitle}>
            Know exactly why your resume{" "}
            <span className={s.heroTitleAccent}>gets noticed.</span>
          </h1>
          <p className={s.heroSubtitle}>
            Get an ATS-ready score, role-specific keyword gaps, and clear edits
            to make before you apply.
          </p>
        </div>

        <ResumeAnalyzerForm
          resumeName={resumeName}
          resumeText={resumeText}
          detectedRole={
            report
              ? {
                  role: report.role,
                  confidence: report.roleInsight.confidence,
                  evidence: report.roleInsight.evidence,
                }
              : null
          }
          jobDescription={jobDescription}
          isExtracting={isExtracting}
          isAnalysing={isAnalysing}
          uploadError={uploadError}
          onFileChange={handleFile}
          onRemoveResume={removeResume}
          onJobDescriptionChange={handleJobDescriptionChange}
          onAnalyse={runAnalysis}
        />

        {report && <AnalysisReport report={report} ref={resultSection} />}
      </section>

      <section id="legacy-how-it-works" className={s.legacySection}>
        <div className={s.legacyCard}>
          <p className={s.legacyEyebrow}>A clearer application checklist</p>
          <h2 className={s.legacyTitle}>
            Turn a first draft into a more competitive application.
          </h2>
          <div className={s.legacyGrid}>
            {[
              [
                "01",
                "Add your resume",
                "Upload a PDF, DOCX, or TXT file directly.",
              ],
              [
                "02",
                "Target the role",
                "Add the role and job description you are applying for.",
              ],
              [
                "03",
                "Make the right edits",
                "Use the report to prioritise the changes that matter.",
              ],
            ].map(([number, title, copy]) => (
              <article key={number} className={s.legacyStepCard}>
                <span className={s.legacyStepNumber}>{number}</span>
                <h3 className={s.legacyStepTitle}>{title}</h3>
                <p className={s.legacyStepCopy}>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Banner;
