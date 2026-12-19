import React from "react";

import ProjectDetailPage from "./ProjectDetailPage";

const VeraSEProjectPage = () => {
  const sections = [
    {
      title: "Research Problem",
      content:
        "LLM-generated software patches can pass the tests that are visible at repair time and still be wrong: test suites are incomplete, and a plausible patch can break untested behavior or change unrelated code. VERA-SE studies whether gathering independent evidence about each candidate patch reduces the acceptance of incorrect repairs.",
    },
    {
      title: "Verification Framework",
      content:
        "A local code model (Qwen2.5-Coder 7B on Ollama) proposes several candidate repairs, and a separate verifier checks each one: the tests, syntax validity, whether the target was changed, whether the change stayed within the permitted scope, behavioral checks where available, and the size of the change. A candidate is accepted only if it passes every check; the highest-scoring accepted candidate is selected, and if none is accepted the system abstains.",
    },
    {
      title: "Controlled Benchmark",
      content: [
        "Six Python repair tasks and 240 candidate instances (153 correct, 87 incorrect). Accepting whatever passed the visible tests let through 74.7% of the incorrect candidates; adding hidden tests reduced this to 27.6%, and the full verifier to 0%, with one false rejection among the 153 correct candidates.",
        "The reduction came from the behavioral checks. Because the behavioral probes and the held-out oracle were written from the same task specification, this result demonstrates the mechanism rather than the gain to expect without such probes.",
      ],
    },
    {
      title: "Real-World Pilot",
      content: [
        "Ten localized defects from the Black formatter in BugsInPy, without hand-written behavioral probes. 40 requested generations produced 28 valid candidates, and only one passed the held-out oracle.",
        "VERA-SE accepted one incorrect patch, the same as the visible-test baseline, and rejected the only correct one because its change size exceeded the 0.50 risk limit. This transfer gap motivates deriving behavioral properties automatically rather than relying on generic structural and change-size signals.",
      ],
    },
  ];

  const tech = [
    "Python",
    "Large Language Models",
    "Automated Program Repair",
    "Software Testing",
    "Behavioral Verification",
    "Structural Validation",
    "Hidden Tests",
    "Risk-Aware Selection",
    "Ollama",
    "BugsInPy",
  ];

  return (
    <ProjectDetailPage
      eyebrow="AI FOR SOFTWARE ENGINEERING · RESEARCH"
      title="VERA-SE"
      description="Verification-Guided Autonomous Software Repair with Risk-Aware Patch Selection. A research framework for evaluating AI-generated repairs using behavioral and structural verification before patch acceptance."
      sections={sections}
      tech={tech}
      paperUrl="https://doi.org/10.5281/zenodo.23440127"
      githubUrl="https://github.com/mridulapbk08/vera-se"
    />
  );
};

export default VeraSEProjectPage;