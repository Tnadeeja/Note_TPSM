import { BlockMath } from "react-katex";
import NotePage from "../components/NotePage";
import SectionCard from "../components/SectionCard";

export default function CorrelationPage() {
  return (
    <NotePage
      title="Correlation"
      summary={
        <ul>
          <li>Correlation කියන්නේ variables දෙකක් අතර linear relationship එකේ direction + strength measure කරන එක.</li>
          <li>-1 ≤ r ≤ +1</li>
          <li>r = +1 → Perfect positive correlation</li>
          <li>r close to 0 → Weak / no linear relationship</li>
          <li>r = -1 → Perfect negative correlation</li>
        </ul>
      }
    >
      <SectionCard title="Content">
        <p>
          Correlation කියන්නේ variables දෙකක් අතර linear relationship එකේ
          direction + strength measure කරන එක.
        </p>
      </SectionCard>

      <SectionCard title="Range">
        <p>-1 ≤ r ≤ +1</p>
      </SectionCard>

      <SectionCard title="Formula">
        <BlockMath math={"r = \\frac{\\mathrm{COV}(X, Y)}{\\sigma_X * \\sigma_Y}"} />
      </SectionCard>

      <SectionCard title="Interpretation Table">
        <ul>
          <li>r = +1 → Perfect positive correlation</li>
          <li>r close to +1 → Strong positive relationship</li>
          <li>r close to 0 → Weak / no linear relationship</li>
          <li>r close to -1 → Strong negative relationship</li>
          <li>r = -1 → Perfect negative correlation</li>
        </ul>
      </SectionCard>

      <SectionCard title="Examples">
        <ul>
          <li>Height &amp; Weight → r = 0.8 → Strong positive</li>
          <li>Price &amp; Demand → r = -0.7 → Strong negative</li>
        </ul>
      </SectionCard>
    </NotePage>
  );
}
