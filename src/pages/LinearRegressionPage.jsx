import { BlockMath } from "react-katex";
import SectionCard from "../components/SectionCard";

export default function LinearRegressionPage() {
  return (
    <article className="page">
      <header className="page-header card" id="top">
        <p className="eyebrow">Main Topic</p>
        <h2>Linear Regression Analysis</h2>
      </header>

      <div className="page-sections">
        <section id="covariance" className="topic-section">
          <SectionCard title="Covariance">
            <p>
              Covariance කියන්නේ numerical variables දෙකක් එකට වෙනස් වෙන විදිහ
              measure කරන එක.
            </p>
            <div className="content-block">
              <h4>උදාහරණයක්:</h4>
              <ul>
                <li>Height වැඩි වෙද්දී Weight වැඩි වෙනවා නම් → positive relationship</li>
                <li>Price වැඩි වෙද්දී Demand අඩු වෙනවා නම් → negative relationship</li>
                <li>එක variable එකක් වෙනස් වුණත් අනෙක random නම් → weak / no relationship</li>
              </ul>
            </div>
            <div className="content-block">
              <h4>Formula:</h4>
              <BlockMath math={"\\mathrm{COV}(X, Y) = \\left(\\frac{1}{n}\\right) \\times \\sum (X_i - \\bar{X})(Y_i - \\bar{Y})"} />
            </div>
            <div className="content-block">
              <h4>Explanation:</h4>
              <ul>
                <li>(Xi - X̄): X value එක average එකට වඩා deviation එක</li>
                <li>(Yi - Ȳ): Y value එක average එකට වඩා deviation එක</li>
              </ul>
            </div>
            <div className="content-block">
              <h4>Interpretation:</h4>
              <ul>
                <li>Covariance &gt; 0 → Positive relationship</li>
                <li>Covariance &lt; 0 → Negative relationship</li>
                <li>Covariance ≈ 0 → No clear linear relationship</li>
              </ul>
            </div>
            <div className="content-block">
              <h4>Note:</h4>
              <p>
                Covariance එකේ value එකට fixed range එකක් නැහැ. ඒ නිසා
                strength එක measure කරන්න අමාරුයි. ඒකට correlation use
                කරනවා.
              </p>
            </div>
          </SectionCard>
        </section>

        <section id="correlation" className="topic-section">
          <SectionCard title="Correlation">
            <p>
              Correlation කියන්නේ variables දෙකක් අතර linear relationship එකේ
              direction + strength measure කරන එක.
            </p>
            <div className="content-block">
              <h4>Range:</h4>
              <p>−1 ≤ r ≤ +1</p>
            </div>
            <div className="content-block">
              <h4>Formula:</h4>
              <BlockMath math={"r = \\frac{\\mathrm{COV}(X, Y)}{\\sigma_X \\times \\sigma_Y}"} />
            </div>
            <div className="content-block">
              <h4>Interpretation:</h4>
              <ul>
                <li>r = +1 → Perfect positive correlation</li>
                <li>r close to +1 → Strong positive relationship</li>
                <li>r close to 0 → Weak / no linear relationship</li>
                <li>r close to −1 → Strong negative relationship</li>
                <li>r = −1 → Perfect negative correlation</li>
              </ul>
            </div>
            <div className="content-block">
              <h4>Examples:</h4>
              <ul>
                <li>Height &amp; Weight → r = 0.8 → Strong positive</li>
                <li>Price &amp; Demand → r = −0.7 → Strong negative</li>
              </ul>
            </div>
          </SectionCard>
        </section>

        <section id="correlation-vs-causation" className="topic-section">
          <SectionCard title="Correlation vs Causation">
            <p>
              Correlation තිබුණා කියලා causation තියෙනවා කියලා කියන්න බැහැ.
            </p>
            <p>
              Variables දෙකක් එකට move වුණා කියලා, එක variable එක අනෙක cause
              කරනවා කියලා prove වෙන්නේ නැහැ.
            </p>
            <div className="content-block">
              <h4>Example:</h4>
              <p>
                Ice cream sales සහ drowning cases අතර correlation එකක් තිබුණත්:
              </p>
            </div>
            <div className="content-block">
              <h4>Hidden factor:</h4>
              <ul>
                <li>Hot weather</li>
              </ul>
            </div>
            <div className="content-block">
              <h4>Because:</h4>
              <ul>
                <li>Ice cream sales increase</li>
                <li>Swimming increase</li>
                <li>Drowning risk increase</li>
              </ul>
            </div>
            <div className="content-block">
              <h4>Conclusion:</h4>
              <p>Correlation ≠ Causation</p>
            </div>
            <div className="content-block">
              <h4>Exam Answer:</h4>
              <p>
                Correlation measures the strength and direction of the
                relationship between two variables, but it does not imply
                causation. Causation means one variable directly affects
                another. Therefore, correlation alone is not enough to prove
                causality.
              </p>
            </div>
          </SectionCard>
        </section>

        <section className="card summary-box" id="summary">
          <h3>Summary</h3>
          <ul>
            <li>Covariance කියන්නේ numerical variables දෙකක් එකට වෙනස් වෙන විදිහ measure කරන එක.</li>
            <li>Correlation කියන්නේ variables දෙකක් අතර linear relationship එකේ direction + strength measure කරන එක.</li>
            <li>Correlation තිබුණා කියලා causation තියෙනවා කියලා කියන්න බැහැ.</li>
          </ul>
        </section>

        <section id="linear-regression-introduction" className="topic-section">
          <SectionCard title="Linear Regression Introduction">
            <p>
              Linear Regression කියන්නේ variable එකක් predict කරන්න use කරන
              statistical model එකක්.
            </p>
            <div className="content-block">
              <h4>සරලව:</h4>
              <p>
                එක variable එකක් වෙනස් වෙනකොට තව variable එකක් කොහොම වෙනස්
                වෙනවද කියලා straight line එකක් භාවිතයෙන් model කරන method එක.
              </p>
            </div>
            <div className="content-block">
              <h4>උදාහරණ:</h4>
              <ul>
                <li>Height → Weight</li>
                <li>Study hours → Exam marks</li>
                <li>Advertising cost → Sales</li>
                <li>Temperature → Electricity usage</li>
              </ul>
            </div>
            <div className="content-block">
              <p>Dependent variable = predict කරන variable එක</p>
              <p>Independent variable = predictor variable එක</p>
            </div>
          </SectionCard>
        </section>

        <section id="simple-linear-regression" className="topic-section">
          <SectionCard title="Simple Linear Regression">
            <p>
              Simple Linear Regression කියන්නේ independent variable එකක්
              විතරක් use කරලා dependent variable එක predict කරන regression
              model එක.
            </p>
            <div className="content-block">
              <h4>Example:</h4>
              <p>X = Height</p>
              <p>Y = Weight</p>
            </div>
            <div className="content-block">
              <h4>Model:</h4>
              <BlockMath math={"y = \\beta_0 + \\beta_1 x + \\varepsilon"} />
            </div>
          </SectionCard>
        </section>

        <section id="symbols-explanation" className="topic-section">
          <SectionCard title="Symbols Explanation">
            <BlockMath math={"y = \\beta_0 + \\beta_1 x + \\varepsilon"} />
            <div className="content-block">
              <ul>
                <li>y → dependent variable</li>
                <li>x → independent variable</li>
                <li>β₀ → intercept</li>
                <li>β₁ → slope / coefficient</li>
                <li>ε → error term</li>
              </ul>
            </div>
            <div className="content-block">
              <h4>β₀:</h4>
              <p>x = 0 වෙද්දී y value එක.</p>
            </div>
            <div className="content-block">
              <h4>Example:</h4>
              <p>Weight = 20 + 2.1(Height)</p>
              <p>β₀ = 20</p>
            </div>
            <div className="content-block">
              <h4>β₁:</h4>
              <p>x එක unit 1 කින් වැඩි වුණොත් y කොච්චර වෙනස් වෙනවද.</p>
            </div>
            <div className="content-block">
              <h4>Example:</h4>
              <p>β₁ = 2.1</p>
            </div>
            <div className="content-block">
              <h4>ε:</h4>
              <p>Model එකෙන් explain කරන්න බැරි variation.</p>
            </div>
          </SectionCard>
        </section>

        <section id="population-vs-sample-model" className="topic-section">
          <SectionCard title="Population vs Sample Model">
            <div className="content-block">
              <h4>Population model:</h4>
              <BlockMath math={"y = \\beta_0 + \\beta_1 x + \\varepsilon"} />
            </div>
            <div className="content-block">
              <h4>Estimated model:</h4>
              <BlockMath math={"\\hat{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1 x"} />
            </div>
            <div className="content-block">
              <ul>
                <li>ŷ → predicted value</li>
                <li>β̂₀ → estimated intercept</li>
                <li>β̂₁ → estimated slope</li>
              </ul>
            </div>
          </SectionCard>
        </section>

        <section id="best-fit-line" className="topic-section">
          <SectionCard title="Best Fit Line">
            <p>
              Best fit line කියන්නේ data points වලට overall වශයෙන් ළඟින්ම යන
              line එක.
            </p>
            <div className="content-block">
              <p>OLS (Ordinary Least Squares) method එක භාවිතයෙන් හොයනවා.</p>
            </div>
            <div className="content-block">
              <h4>Goal:</h4>
              <p>
                Actual values සහ predicted values අතර total error එක minimum
                කරන line එක.
              </p>
            </div>
          </SectionCard>
        </section>

        <section id="residuals" className="topic-section">
          <SectionCard title="Residuals">
            <p>Residual = actual − predicted</p>
            <div className="content-block">
              <h4>Formula:</h4>
              <BlockMath math={"e_i = y_i - \\hat{y}_i"} />
            </div>
            <div className="content-block">
              <h4>Example:</h4>
              <p>Actual = 65</p>
              <p>Predicted = 68</p>
              <p>Residual = -3</p>
            </div>
          </SectionCard>
        </section>

        <section id="sse-rss" className="topic-section">
          <SectionCard title="SSE / RSS">
            <p>SSE (Sum of Squared Errors) / RSS</p>
            <div className="content-block">
              <h4>Formula:</h4>
              <BlockMath math={"\\mathrm{SSE} = \\sum (y_i - \\hat{y}_i)^2"} />
            </div>
            <div className="content-block">
              <h4>Explanation:</h4>
              <ul>
                <li>Residual calculate කරනවා</li>
                <li>Square කරනවා</li>
                <li>සියල්ල add කරනවා</li>
              </ul>
            </div>
            <div className="content-block">
              <h4>Reason:</h4>
              <p>Negative values cancel වීම avoid කරන්න.</p>
            </div>
          </SectionCard>
        </section>

        <section id="ols-goal" className="topic-section">
          <SectionCard title="OLS Goal">
            <div className="content-block">
              <h4>Minimize:</h4>
              <BlockMath math={"\\mathrm{SSE} = \\sum (y_i - \\hat{y}_i)^2"} />
            </div>
            <div className="content-block">
              <h4>Find:</h4>
              <p>β̂₀ සහ β̂₁</p>
            </div>
            <div className="content-block">
              <h4>Slope formula:</h4>
              <BlockMath
                math={
                  "\\hat{\\beta}_1 = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2}"
                }
              />
            </div>
            <div className="content-block">
              <h4>Intercept formula:</h4>
              <BlockMath math={"\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\, \\bar{x}"} />
            </div>
          </SectionCard>
        </section>

        <section id="prediction" className="topic-section">
          <SectionCard title="Prediction">
            <BlockMath math={"\\hat{y} = 20 + 0.7(\\mathrm{Height})"} />
            <div className="content-block">
              <p>If Height = 170:</p>
            </div>
            <div className="content-block">
              <p>ŷ = 20 + 0.7 × 170</p>
              <p>ŷ = 139</p>
            </div>
          </SectionCard>
        </section>

        <section id="exam-explanation" className="topic-section">
          <SectionCard title="Exam Explanation">
            <p>
              Simple Linear Regression is a statistical method used to model
              the linear relationship between one independent variable and one
              quantitative dependent variable. The model is expressed as y = β₀
              + β₁x + ε, where β₀ is the intercept, β₁ is the slope, and ε is
              the error term. Since population parameters are unknown, they are
              estimated using sample data. The Ordinary Least Squares method
              selects the best fitting line by minimizing the sum of squared
              errors between actual and predicted values.
            </p>
          </SectionCard>
        </section>

        <section id="mcq-points" className="topic-section">
          <SectionCard title="MCQ Points">
            <ul>
              <li>Independent variables count → 1</li>
              <li>Dependent variable → quantitative</li>
              <li>Best fit line → minimize SSE</li>
              <li>OLS → Ordinary Least Squares</li>
              <li>Residual → Actual − Predicted</li>
              <li>β₁ → slope</li>
              <li>β₀ → intercept</li>
              <li>Prediction error → always exists</li>
            </ul>
          </SectionCard>
        </section>

        <section id="summary-section" className="topic-section">
          <SectionCard title="Summary">
            <ul>
              <li>Simple Linear Regression = one X → one Y</li>
              <li>Model: y = β₀ + β₁x + ε</li>
              <li>β₀ = intercept</li>
              <li>β₁ = slope</li>
              <li>Residual = yᵢ − ŷᵢ</li>
              <li>SSE = Σ (yᵢ − ŷᵢ)²</li>
              <li>Best fit line = minimum SSE</li>
              <li>OLS used for estimation</li>
            </ul>
          </SectionCard>
        </section>
      </div>
    </article>
  );
}
