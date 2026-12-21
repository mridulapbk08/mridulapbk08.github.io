import React from "react";
import ProjectDetailPage from "./ProjectDetailPage";

const SelfHealingProjectPage = () => {
  return (
    <ProjectDetailPage
      eyebrow="DISTRIBUTED SYSTEMS · RESEARCH"
      title="Self-Healing Workflow Orchestration Framework"
      description="A fault-tolerant workflow orchestration platform designed to detect failures, automatically apply recovery strategies, and improve reliability across distributed task execution."
      tech={[
        "Golang",
        "Redis",
        "PostgreSQL",
        "Docker",
        "Next.js",
        "Distributed Systems",
      ]}
      sections={[
        {
          title: "Distributed Workflow Orchestration",
          content:
            "Built a distributed workflow orchestration platform using Golang, Redis, PostgreSQL, Docker, and Next.js. The system processes workflows through a Redis task queue and concurrent worker pools, and stores task state in PostgreSQL.",
        },
        {
          title: "Self-Healing Recovery",
          content:
            "Implemented automated retries, fault injection, worker crash simulation, and failure-recovery mechanisms. Failed workflows are automatically detected and retried to reduce manual intervention.",
        },
        {
          title: "Benchmarking & Monitoring",
          content:
            "Evaluated four recovery strategies over 20 benchmark runs and 2,000 workflow executions under controlled failure injection. Automated recovery raised the workflow success rate from 44.8% to between 82.4% and 84.4%; the three recovery strategies could not be distinguished on success rate, but differed in recovery time and throughput. Built dashboards for throughput, recovery latency, worker utilization, and task distribution.",
        },
      ]}
      paperUrl="https://doi.org/10.5281/zenodo.23428728"
      githubUrl="https://github.com/mridulapbk08/self-healing-agent-infra"
    />
  );
};

export default SelfHealingProjectPage;