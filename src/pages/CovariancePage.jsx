import { BlockMath } from "react-katex";
import NotePage from "../components/NotePage";
import SectionCard from "../components/SectionCard";

export default function CovariancePage() {
  return (
    <NotePage
      title="Covariance"
      summary={
        <ul>
          <li>Covariance කියන්නේ numerical variables දෙකක් එකට වෙනස් වෙන විදිහ measure කරන එක.</li>
          <li>Covariance &gt; 0 → Positive relationship</li>
          <li>Covariance &lt; 0 → Negative relationship</li>
          <li>Covariance ≈ 0 → No clear linear relationship</li>
          <li>Covariance එකේ value එකට fixed range එකක් නැහැ. ඒ නිසා strength එක measure කරන්න අමාරුයි. ඒකට correlation use කරනවා.</li>
        </ul>
      }
    >
      <SectionCard title="Content">
        <p>
          Covariance කියන්නේ numerical variables දෙකක් එකට වෙනස් වෙන විදිහ
          measure කරන එක.
        </p>
      </SectionCard>

      <SectionCard title="උදාහරණයක්">
        <ul>
          <li>Height වැඩි වෙද්දී Weight වැඩි වෙනවා නම් → positive relationship</li>
          <li>Price වැඩි වෙද්දී Demand අඩු වෙනවා නම් → negative relationship</li>
          <li>එක variable එකක් වෙනස් වුණත් අනෙක random නම් → weak / no relationship</li>
        </ul>
      </SectionCard>

      <SectionCard title="Formula">
        <BlockMath math={"\\mathrm{COV}(X, Y) = \\frac{1}{n} \\sum (X_i - \\bar{X})(Y_i - \\bar{Y})"} />
      </SectionCard>

      <SectionCard title="Explanation">
        <ul>
          <li>(Xi - X̄): X value එක average එකට වඩා deviation එක</li>
          <li>(Yi - Ȳ): Y value එක average එකට වඩා deviation එක</li>
        </ul>
      </SectionCard>

      <SectionCard title="Interpretation">
        <ul>
          <li>Covariance &gt; 0 → Positive relationship</li>
          <li>Covariance &lt; 0 → Negative relationship</li>
          <li>Covariance ≈ 0 → No clear linear relationship</li>
        </ul>
      </SectionCard>

      <SectionCard title="Note">
        <p>
          Covariance එකේ value එකට fixed range එකක් නැහැ. ඒ නිසා strength එක
          measure කරන්න අමාරුයි. ඒකට correlation use කරනවා.
        </p>
      </SectionCard>
    </NotePage>
  );
}
