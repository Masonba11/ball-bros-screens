import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { SITE } from '../data/site';
import {
  WARRANTY_EFFECTIVE_DATE,
  LEGAL_ENTITY,
  DBA_NAME,
  COVERED_ITEMS,
  NOT_COVERED_ITEMS,
  MANUFACTURER_ITEMS,
} from '../data/warranty';

function CoverageList({ items, variant }) {
  const symbol = variant === 'covered' ? '✓' : variant === 'manufacturer' ? '○' : '×';
  const label =
    variant === 'covered'
      ? 'Covered'
      : variant === 'manufacturer'
        ? 'Manufacturer terms'
        : 'Not covered';

  return (
    <ul className={`warranty-coverage-list warranty-coverage-list--${variant}`}>
      {items.map((item) => (
        <li key={item}>
          <span className="warranty-coverage-mark" aria-hidden="true">
            {symbol}
          </span>
          <span className="warranty-coverage-text">
            <span className="visually-hidden">{label}: </span>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Warranty() {
  const effectiveLabel = WARRANTY_EFFECTIVE_DATE
    ? WARRANTY_EFFECTIVE_DATE
    : 'Pending business-owner approval before publication';

  return (
    <>
      <SEO
        title={`${SITE.name} – Limited Workmanship Warranty`}
        description="Limited one-year workmanship warranty for solar screen and insect screen installation by Ball Bros Screens (MasonJBall Enterprises LLC)."
        path="/warranty"
        robots="noindex, follow"
      />

      <main id="main-content" className="warranty-page">
        <PageHero
          title="Limited Workmanship Warranty"
          subtitle={`${LEGAL_ENTITY}, doing business as ${DBA_NAME}.`}
        />

        <section className="section bg-white" aria-labelledby="warranty-intro-heading">
          <div className="container warranty-content">
            <p className="warranty-effective">
              <strong>Effective date:</strong> {effectiveLabel}
            </p>
            <p className="warranty-legal-note">
              This policy is intended to apply prospectively to applicable customer agreements
              entered into after its effective date. Existing customer agreements remain subject to
              their original applicable terms and legal requirements. This page is provided for
              customer information and is flagged for legal review before publication.
            </p>

            <h2 id="warranty-intro-heading">Our Commitment</h2>
            <p>
              At Ball Bros Screens, we take pride in the quality of our products and installation
              services. We stand behind our workmanship and are committed to addressing legitimate
              installation-related defects.
            </p>
            <p>
              Ball Bros Screens provides a <strong>one-year limited workmanship warranty</strong>{' '}
              beginning on the original date of installation. This warranty applies to solar
              screens, insect screens, and applicable fabrication and installation services
              performed by Ball Bros Screens.
            </p>
            <p>
              This warranty covers confirmed defects directly attributable to our workmanship.
              Manufacturer warranties are separate from our workmanship warranty. This warranty is
              not an insurance policy, accidental damage protection plan, or guarantee against
              environmental damage.
            </p>

            <h2 id="covered-heading">What Is Covered</h2>
            <p>
              The workmanship warranty covers confirmed defects directly attributable to Ball Bros
              Screens, including:
            </p>
            <ul>
              <li>Improper installation of mounting clips, fasteners, or mounting hardware.</li>
              <li>Incorrect measurements resulting in improper screen fitment.</li>
              <li>Improper assembly of screen frames attributable to our workmanship.</li>
              <li>Improper spline installation resulting in mesh detachment.</li>
              <li>Screen detachment directly attributable to defective workmanship.</li>
              <li>
                Other confirmed fabrication or installation defects attributable to Ball Bros
                Screens.
              </li>
            </ul>
            <p>
              For confirmed workmanship defects, Ball Bros Screens will provide the corrective labor
              and materials reasonably necessary to resolve the covered issue at no additional cost
              to the customer.
            </p>

            <h2 id="exclusions-heading">What Is Not Covered</h2>
            <p>
              The following exclusions apply when the listed circumstance caused the damage or
              issue. They do not eliminate coverage for otherwise valid workmanship defects
              attributable to Ball Bros Screens.
            </p>

            <h3 id="weather-heading">A. Weather and Environmental Damage</h3>
            <p>
              The workmanship warranty does not cover damage caused by external weather conditions
              or environmental events unrelated to defective workmanship, including:
            </p>
            <ul>
              <li>High winds and severe wind gusts.</li>
              <li>Windstorms.</li>
              <li>Monsoons.</li>
              <li>Thunderstorms.</li>
              <li>Microbursts.</li>
              <li>Hail.</li>
              <li>Flying debris.</li>
              <li>Falling branches or other objects.</li>
              <li>Flooding.</li>
              <li>Fire.</li>
              <li>Natural disasters.</li>
              <li>Screen displacement caused by severe weather.</li>
              <li>Bent or damaged screen frames resulting from severe weather.</li>
              <li>
                Damage to mounting hardware caused by extreme external forces unrelated to improper
                installation.
              </li>
            </ul>
            <p>
              Solar screens and insect screens are designed for their intended residential and
              commercial applications. They are not storm-protection products and are not
              represented as hurricane-rated or guaranteed to withstand extreme weather conditions.
            </p>
            <p>
              The displacement or damage of a screen during a severe weather event does not
              independently establish defective workmanship. However, a weather event does not
              automatically invalidate a legitimate claim when defective workmanship contributed to
              the failure.
            </p>

            <h3 id="misuse-heading">B. Accidental Damage and Misuse</h3>
            <p>Damage caused by the following is excluded:</p>
            <ul>
              <li>Homeowners, tenants, guests, children, or pets.</li>
              <li>Accidental impacts.</li>
              <li>Punctures and tears.</li>
              <li>Bent or damaged frames caused by external impacts.</li>
              <li>Pressure washing or improper cleaning techniques.</li>
              <li>Improper screen removal.</li>
              <li>Improper screen handling or storage.</li>
              <li>Improper reinstallation by anyone other than Ball Bros Screens.</li>
              <li>Landscaping activities.</li>
              <li>Construction activities.</li>
              <li>Objects striking or applying pressure to the screens.</li>
              <li>Use of the product outside its intended purpose.</li>
            </ul>

            <h3 id="third-party-heading">C. Third-Party Modifications and Repairs</h3>
            <p>
              Damage resulting from the following is excluded. These exclusions relate to the
              damage or defect caused by that activity and do not mean that any third-party activity
              automatically voids the entire warranty:
            </p>
            <ul>
              <li>
                Unauthorized modifications that cause damage or affect installation integrity.
              </li>
              <li>Repairs performed by third parties that cause damage.</li>
              <li>
                Adjustments made by homeowners or other contractors that cause damage.
              </li>
              <li>Removal or relocation of mounting hardware by third parties.</li>
              <li>Replacement or modification of existing windows.</li>
              <li>
                Changes to window frames, stucco, siding, or other mounting surfaces.
              </li>
              <li>Construction or renovation work affecting the original installation.</li>
            </ul>

            <h3 id="cosmetic-heading">D. Cosmetic Preferences and Customer Selections</h3>
            <p>
              The workmanship warranty does not cover requests for changes to properly fabricated
              and installed screens based solely on aesthetic preferences, including:
            </p>
            <ul>
              <li>Changes to previously approved frame colors.</li>
              <li>Changes to previously approved mesh colors.</li>
              <li>Dissatisfaction with previously approved product selections.</li>
              <li>Differences in color between screen frames and existing window trim.</li>
              <li>Visible window trim resulting from necessary installation clearances.</li>
              <li>
                Requests for alternative installation methods outside the original agreed scope of
                work.
              </li>
              <li>Requests to enlarge properly measured screens for aesthetic purposes.</li>
              <li>
                Requests to redesign or replace properly installed screens for aesthetic purposes.
              </li>
              <li>
                Minor cosmetic variations that do not affect product functionality or installation
                quality.
              </li>
            </ul>
            <p>
              Customer-approved color selections do not constitute workmanship defects simply
              because the customer later prefers a different appearance.
            </p>

            <h3 id="wear-heading">E. Normal Wear and Pre-Existing Conditions</h3>
            <p>
              The following are excluded when they caused the damage or issue. They do not eliminate
              coverage for otherwise valid workmanship defects:
            </p>
            <ul>
              <li>Normal wear and tear.</li>
              <li>Ordinary environmental deterioration.</li>
              <li>Normal cosmetic aging.</li>
              <li>
                Ordinary fading or discoloration, subject to applicable manufacturer warranties.
              </li>
              <li>Pre-existing window defects.</li>
              <li>Pre-existing window frame damage.</li>
              <li>Pre-existing stucco or siding damage.</li>
              <li>Structural deterioration.</li>
              <li>Building movement or settling.</li>
              <li>
                Deterioration of existing mounting surfaces unrelated to our workmanship.
              </li>
            </ul>

            <h2 id="measurements-heading">
              Screen Measurements, Installation Methods, and Mounting Clearances
            </h2>
            <p>
              All custom screens are measured and fabricated according to the property&apos;s
              existing window configuration, applicable product requirements, and the selected
              installation method.
            </p>
            <p>
              Certain installation methods require adequate clearance around the screen perimeter to
              accommodate mounting clips, fasteners, and other hardware necessary to secure the
              screens.
            </p>
            <p>
              Depending on the existing window configuration, portions of the original window trim
              may remain visible after installation.
            </p>
            <p>
              Visible window trim resulting from necessary mounting clearances does not
              independently constitute an incorrect measurement, manufacturing defect, or
              workmanship defect.
            </p>
            <p>
              Differences between the color of the existing window trim and the selected screen
              frame may make these clearances more noticeable. This is particularly relevant when
              contrasting frame colors are selected.
            </p>
            <p>
              Customers are responsible for approving their desired frame and mesh colors before
              fabrication.
            </p>
            <p>
              Requests to enlarge, redesign, or replace properly measured and installed screens
              solely to conceal existing window trim or achieve a different aesthetic appearance are
              not covered under the limited workmanship warranty.
            </p>
            <ul>
              <li>
                Screen dimensions are determined by the installation requirements of the existing
                window configuration.
              </li>
              <li>
                The screen is not necessarily designed to conceal every portion of the original
                window trim.
              </li>
              <li>
                Necessary mounting clearances are an intentional component of certain installation
                methods.
              </li>
              <li>
                Customer requests for alternative installation methods are subject to availability,
                feasibility, and separate pricing when outside the original agreed scope.
              </li>
              <li>
                Incorrect measurements or installation deficiencies attributable to Ball Bros
                Screens remain covered.
              </li>
            </ul>
            <p>
              Customer approval of color selections does not excuse genuinely incorrect
              measurements or improper installation attributable to Ball Bros Screens.
            </p>

            <h2 id="mesh-warranty-heading">Manufacturer&apos;s Mesh Warranty</h2>
            <p>
              Ball Bros Screens uses eligible Textilene screen mesh products that may carry a
              separate manufacturer&apos;s limited warranty.
            </p>
            <p>
              Manufacturer warranties are administered according to the manufacturer&apos;s
              applicable terms and conditions. Warranty eligibility depends on the specific mesh
              product purchased. Manufacturer warranties may have separate exclusions and claim
              requirements. The manufacturer&apos;s mesh warranty is distinct from the Ball Bros
              Screens workmanship warranty.
            </p>
            <p>
              A manufacturer&apos;s mesh warranty does not automatically cover aluminum screen
              frames, mounting clips, mounting hardware, installation labor, accidental damage, pet
              damage, severe weather damage, full screen replacement, or removal and reinstallation
              expenses.
            </p>
            <p>
              Ball Bros Screens may assist customers with eligible manufacturer warranty claims. Any
              costs not covered by the applicable manufacturer warranty or workmanship warranty
              must be communicated before chargeable work is authorized.
            </p>
            <p className="warranty-flag">
              <strong>Note for review:</strong> This site does not currently publish specific
              manufacturer warranty periods, claim procedures, or coverage guarantees for Textilene
              (or other) mesh products. Do not treat this page as stating any specific manufacturer
              term length or coverage schedule until verified with the applicable manufacturer
              documentation and approved by the business owner.
            </p>

            <h2 id="claims-heading">Warranty Claim Process</h2>
            <p>To submit a warranty claim, please:</p>
            <ol className="warranty-steps">
              <li>
                Contact Ball Bros Screens at{' '}
                <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a> or{' '}
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
              </li>
              <li>Provide your full name and original installation address.</li>
              <li>Provide the original installation date or invoice information.</li>
              <li>Provide a detailed description of the issue.</li>
              <li>
                Provide photographs of the affected screens, mounting clips, hardware, and
                surrounding area when reasonably available.
              </li>
              <li>
                Retain damaged or displaced screens and mounting hardware when safe and practical.
              </li>
              <li>Provide reasonable access for inspection and corrective work.</li>
            </ol>
            <p>
              Submitting a warranty claim does not automatically establish that the reported issue
              is covered under the workmanship warranty. Ball Bros Screens will evaluate the
              available information and, when necessary, inspect the affected installation to
              determine the nature and cause of the issue.
            </p>
            <p>Warranty evaluations may consider:</p>
            <ul>
              <li>The condition of the screen frame.</li>
              <li>The condition of the screen mesh.</li>
              <li>The condition of the mounting clips.</li>
              <li>The condition of the original fasteners.</li>
              <li>The condition of the mounting surfaces.</li>
              <li>Previous installation and service records.</li>
              <li>Evidence of external impacts or physical damage.</li>
              <li>Relevant weather conditions.</li>
              <li>Evidence of third-party modifications.</li>
              <li>
                Other circumstances reasonably relevant to determining the cause of the issue.
              </li>
            </ul>
            <p>
              The existence of damage alone does not establish defective workmanship. Customers are
              not required to conclusively prove a defect before Ball Bros Screens will consider or
              investigate a warranty claim.
            </p>
            <p>
              Warranty service will be scheduled within a reasonable timeframe, considering the
              nature of the issue, applicable legal requirements, safety, material availability, and
              scheduling availability.
            </p>

            <h2 id="repairs-heading">Repairs Versus Complete Replacement</h2>
            <p>
              A workmanship warranty does not automatically entitle a customer to entirely new
              screens.
            </p>
            <p>
              When a covered workmanship defect is identified, Ball Bros Screens will determine an
              appropriate corrective solution based on the nature of the defect and the condition of
              the affected components.
            </p>
            <p>Corrective solutions may include:</p>
            <ul>
              <li>Adjustments to the existing screen.</li>
              <li>Tightening mounting hardware.</li>
              <li>Replacing defective mounting hardware.</li>
              <li>Installing additional mounting clips when appropriate.</li>
              <li>Reinstallation of existing screens.</li>
              <li>Repairing affected components.</li>
              <li>Replacing affected components.</li>
              <li>
                Complete screen replacement when reasonably necessary to resolve a covered defect.
              </li>
            </ul>
            <p>
              Complete screen replacement is not automatically required when the existing screen can
              be appropriately repaired, adjusted, or reinstalled to resolve the covered issue.
            </p>
            <p>
              The corrective solution must reasonably resolve the confirmed defect. Requests for
              upgrades, alternative products, color changes, redesigned screens, or installation
              methods outside the original agreed scope may be subject to additional charges.
            </p>

            <h2 id="non-warranty-heading">Non-Warranty Repairs and Replacement Costs</h2>
            <p>
              If an issue is determined to fall outside the scope of the applicable workmanship or
              manufacturer warranty, Ball Bros Screens may provide a separate estimate for repair,
              replacement materials, labor, and installation.
            </p>
            <p>Examples may include:</p>
            <ul>
              <li>Replacement of screens damaged by severe weather.</li>
              <li>Replacement of screens damaged by accidental impacts.</li>
              <li>Replacement of lost screens unrelated to defective workmanship.</li>
              <li>Replacement of damaged frames caused by external forces.</li>
              <li>Customer-requested changes to screen colors.</li>
              <li>Customer-requested changes to properly fabricated screen dimensions.</li>
              <li>Alternative mounting methods requested after installation.</li>
              <li>Repairs resulting from third-party damage.</li>
              <li>Other work outside applicable warranty coverage.</li>
            </ul>
            <p>No chargeable work will be performed without prior customer authorization.</p>

            <h2 id="summary-heading">Warranty Coverage Summary</h2>
            <div className="warranty-summary-grid">
              <div className="warranty-summary-card">
                <h3>Covered When Attributable to Our Workmanship</h3>
                <CoverageList items={COVERED_ITEMS} variant="covered" />
              </div>
              <div className="warranty-summary-card">
                <h3>Not Covered When Unrelated to Defective Workmanship</h3>
                <CoverageList items={NOT_COVERED_ITEMS} variant="excluded" />
              </div>
              <div className="warranty-summary-card">
                <h3>Subject to Manufacturer Warranty Terms</h3>
                <CoverageList items={MANUFACTURER_ITEMS} variant="manufacturer" />
              </div>
            </div>
            <p className="warranty-summary-note">
              Coverage depends on the actual cause of the issue. Exclusions do not eliminate
              otherwise valid workmanship claims attributable to Ball Bros Screens.
            </p>

            <h2 id="limitations-heading">Limitations and Legal Protections</h2>
            <p>
              This limited workmanship warranty is not an insurance policy or a guarantee against
              accidental damage, severe weather, environmental events, or circumstances beyond the
              intended use of the installed products.
            </p>
            <p>
              Ball Bros Screens does not represent that its solar screens, insect screens, frames,
              or mounting systems are designed to withstand all weather conditions or external
              forces.
            </p>
            <p>
              This limited workmanship warranty does not limit, waive, or replace any rights,
              remedies, implied warranties, or contractor obligations that cannot lawfully be
              restricted under applicable Arizona or federal law.
            </p>
            <p>Customers retain all applicable statutory consumer protections and rights.</p>
            <p>
              Nothing in this policy is intended to eliminate Arizona Registrar of Contractors
              complaint rights, override applicable Arizona contractor obligations, eliminate
              non-waivable consumer protections, automatically deny legitimate workmanship claims
              following weather events, retroactively change existing signed customer agreements,
              eliminate liability for genuinely defective workmanship, or give Ball Bros Screens
              unlimited discretion to deny otherwise valid warranty claims.
            </p>

            <div className="warranty-contact-box">
              <h2 id="contact-heading">Questions About Warranty Coverage?</h2>
              <p>
                Contact {DBA_NAME} ({LEGAL_ENTITY}):
              </p>
              <p>
                Phone:{' '}
                <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
                <br />
                Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <br />
                Arizona ROC {SITE.roc}
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
