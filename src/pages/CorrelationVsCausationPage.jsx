import NotePage from "../components/NotePage";
import SectionCard from "../components/SectionCard";

export default function CorrelationVsCausationPage() {
  return (
    <NotePage
      title="Correlation vs Causation"
      summary={
        <ul>
          <li>Correlation තිබුණා කියලා causation තියෙනවා කියලා කියන්න බැහැ.</li>
          <li>Variables දෙකක් එකට move වුණා කියලා, එකක් අනෙක cause කරනවා කියලා prove වෙන්නේ නැහැ.</li>
          <li>Correlation ≠ Causation</li>
          <li>"Correlation measures the strength and direction of the relationship between two variables, but it does not imply causation. Causation means one variable directly affects another. Therefore, correlation alone is not enough to prove causality."</li>
        </ul>
      }
    >
      <SectionCard title="Content">
        <p>
          Correlation තිබුණා කියලා causation තියෙනවා කියලා කියන්න බැහැ.
        </p>
      </SectionCard>

      <SectionCard title="Meaning">
        <p>
          Variables දෙකක් එකට move වුණා කියලා, එකක් අනෙක cause කරනවා කියලා
          prove වෙන්නේ නැහැ.
        </p>
      </SectionCard>

      <SectionCard title="Example">
        <p>Ice cream sales සහ drowning cases අතර correlation එකක් තිබුණත්:</p>
      </SectionCard>

      <SectionCard title="Hidden factor">
        <ul>
          <li>Hot weather</li>
        </ul>
      </SectionCard>

      <SectionCard title="Because">
        <ul>
          <li>Ice cream sales increase</li>
          <li>Swimming increase</li>
          <li>Drowning risk increase</li>
        </ul>
      </SectionCard>

      <SectionCard title="Conclusion">
        <p>Correlation ≠ Causation</p>
      </SectionCard>

      <SectionCard title="Exam Answer">
        <p>
          "Correlation measures the strength and direction of the relationship
          between two variables, but it does not imply causation. Causation
          means one variable directly affects another. Therefore, correlation
          alone is not enough to prove causality."
        </p>
      </SectionCard>
    </NotePage>
  );
}
