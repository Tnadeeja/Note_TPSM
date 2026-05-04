import { useEffect, useState } from "react";
import Layout from "./components/Layout";
import LinearRegressionPage from "./pages/LinearRegressionPage";

const sections = [
  { id: "top", label: "Linear Regression Analysis" },
  { id: "covariance", label: "Covariance" },
  { id: "correlation", label: "Correlation" },
  { id: "correlation-vs-causation", label: "Correlation vs Causation" },
  {
    id: "linear-regression-introduction",
    label: "Linear Regression Introduction",
  },
  { id: "simple-linear-regression", label: "Simple Linear Regression" },
  { id: "symbols-explanation", label: "Symbols Explanation" },
  {
    id: "population-vs-sample-model",
    label: "Population vs Sample Model",
  },
  { id: "best-fit-line", label: "Best Fit Line" },
  { id: "residuals", label: "Residuals" },
  { id: "sse-rss", label: "SSE / RSS" },
  { id: "ols-goal", label: "OLS Goal" },
  { id: "prediction", label: "Prediction" },
  { id: "exam-explanation", label: "Exam Explanation" },
  { id: "mcq-points", label: "MCQ Points" },
  { id: "summary-section", label: "Summary" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.2, 0.35, 0.6],
      }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Layout
      sections={sections}
      activeSection={activeSection}
      setActiveSection={setActiveSection}
    >
      <LinearRegressionPage />
    </Layout>
  );
}
