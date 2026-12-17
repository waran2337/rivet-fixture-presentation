import { useRef, useState } from 'react'
import manual from './assets/manual-handpicking.jpg'
import fixture from './assets/version-4-face-up.png'
import v1 from './assets/v1-metal.jpeg'
import v2 from './assets/v2-pla.jpeg'
import v3 from './assets/v3-two-piece.jpeg'
import v4 from './assets/v4-prototype.jpeg'
import v5 from './assets/v5-fixture-plates.png'
import stackFront from './assets/fixture-stack-front.png'
import stackAngle from './assets/fixture-stack-angle.png'
import kaizenPoster from './assets/kaizen-poster.png'
import cad2 from './assets/version-2-cad.png'
import cad3 from './assets/version-3-cad.png'
import cover from './assets/cover.webp'
import approval from './assets/approval.webp'
import {
  capacity, filament, filamentTotal, invoices, invoiceSubtotal,
  money, output, outputGain, outputGainPercent, reimbursement,
} from './content.js'

function SlideTitle({ children, subheading }) {
  return (
    <header className="slide-heading">
      <h1>{children}</h1>
      {subheading && <p>{subheading}</p>}
    </header>
  )
}

function Photo({ src, alt, className = '', position }) {
  return <img className={`slide-photo ${className}`} src={src} alt={alt} style={{ objectPosition: position }} />
}

function Cover() {
  return (
    <div className="hero" style={{ '--hero-image': `url(${cover})` }}>
      <div className="hero-copy">
        <p className="eyebrow">Exedy Kaizen project</p>
        <h1>Facing Rivert<br />inspection fixture</h1>
        <p className="hero-deck">Post-plating visual inspection before packing</p>
        <div className="hero-facts flex">
          <div><strong>Kaizen Project development Process</strong></div>

        </div>
        <p className="hero-credit">Vigneshwaran P . &nbsp;&nbsp;&nbsp; QC Engg </p>
      </div>
    </div>
  )
}

function InspectionProblem() {
  return (
    <>
      <SlideTitle>Why inspection needed a fixture</SlideTitle>
      <div className="comparison grid grid-cols-2">
        <figure>
          <Photo src={manual} alt="Operator handpicking loose rivets from the original tray" position="50% 52%" />
          <figcaption><b>Before</b><span>The operator handpicked loose parts and checked each one individually.</span></figcaption>
        </figure>
        <figure>
          <Photo src={fixture} alt="Actual fixture with plated rivet heads arranged in fixed rows" position="50% 56%" />
          <figcaption><b>With the fixture</b><span>Fixed positions let the operator inspect each row in a consistent sequence.</span></figcaption>
        </figure>
      </div>
    </>
  )
}

const earlyVersions = [
  { id: 'V1', title: 'Two-piece metal fixture', photo: v1, position: '50% 53%', finding: 'The fabricated fixture was heavy and performed poorly in use.' },
  { id: 'V2', title: 'Lighter PLA prototype', photo: v2, cad: cad2, position: '50% 52%', finding: '3D printing reduced weight. Parts still failed to drop reliably into the holes.' },
  { id: 'V3', title: 'Improved loading', photo: v3, cad: cad3, position: '50% 51%', finding: 'Parts entered the holes, but orientation varied and the printed pins broke during use.' },
]

function EarlyPrototypes() {
  return (
    <>
      <SlideTitle>Early prototypes</SlideTitle>
      <div className="early-grid grid grid-cols-3">
        {earlyVersions.map((version) => (
          <figure key={version.id}>
            <div className="prototype-frame">
              <Photo src={version.photo} alt={`${version.id} physical prototype`} position={version.position} />
              {version.cad && <Photo src={version.cad} alt={`${version.id} CAD design`} className="cad-inset" />}
            </div>
            <figcaption>
              <span className="eyebrow">{version.id}</span>
              <h2>{version.title}</h2>
              <p>{version.finding}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  )
}

function WorkingVersions() {
  return (
    <>
      <SlideTitle>Working versions</SlideTitle>
      <div className="working-grid grid grid-cols-2">
        <figure>
          <Photo src={v4} alt="V4 fixture shown in the workflow document" position="50% 54%" />
          <figcaption>
            <span className="eyebrow">V4</span>
            <h2>Consistent orientation</h2>
            <p>Pocket changes aligned the parts. Stainless steel screws replaced the printed pins.</p>
          </figcaption>
        </figure>
        <figure>
          <Photo src={v5} alt="V5 fixture plates with the pocket tray and stainless steel screws visible" position="50% 54%" />
          <figcaption>
            <span className="eyebrow">V5</span>
            <h2>Larger load capacity</h2>
            <p>More pockets and revised wall spacing increased capacity from {capacity.v4} to {capacity.v5} pieces per load and improved part flow.</p>
          </figcaption>
        </figure>
      </div>
    </>
  )
}

const poster = {
  src: kaizenPoster,
  label: 'Kaizen poster',
  alt: 'Facing Rivert Kaizen poster with before and after photos, direct row-by-row visual inspection, and reported output rising from 12 to 27 kilograms per day',
}

function KaizenPoster() {
  return (
    <div className="poster-layout grid items-center">
      <div className="poster-copy">
        <p className="eyebrow">Facing Rivert</p>
        <SlideTitle>Kaizen report</SlideTitle>
        <p>The poster shows how the fixture replaces one-by-one handpicking with direct, row-by-row visual inspection.</p>
        <p className="poster-hint">Select the poster to enlarge it.</p>
      </div>
      <PhotoPreview images={[poster]}>
        {(openPhoto) => (
          <button type="button" className="poster-image" aria-label="Enlarge Kaizen poster" onClick={() => openPhoto(0)}>
            <Photo src={poster.src} alt={poster.alt} />
          </button>
        )}
      </PhotoPreview>
    </div>
  )
}

function ReportedOutput() {
  return (
    <>
      <SlideTitle subheading="Kilograms of parts inspected per day">Reported inspection output</SlideTitle>
      <div className="output-layout grid">
        <div className="output-chart" aria-label="Manual method 12 kilograms per day. V4 and V5 fixture 27 kilograms per day.">
          {[
            { label: 'Manual handpicking', value: output.manual },
            { label: 'Fixture (V4 and V5)', value: output.fixture },
          ].map(({ label, value }) => (
            <div className="chart-row" key={label}>
              <div className="chart-label flex justify-between items-baseline"><b>{label}</b><span>{value} <small>kg/day</small></span></div>
              <div className="chart-track"><div className="chart-bar" style={{ width: `${100 * value / 30}%` }} /></div>
            </div>
          ))}
          <div className="chart-axis" aria-hidden="true"><span>0</span><span>10</span><span>20</span><span>30 kg/day</span></div>
          <p className="chart-note">One reported daily figure covers V4 and V5.</p>
        </div>
        <aside className="output-summary">
          <p className="eyebrow">Reported gain</p>
          <strong>+{outputGainPercent}%</strong>
          <p>{outputGain} more kg inspected per day</p>
          <div className="load-capacity">
            <p className="eyebrow">Fixture capacity</p>
            <b>{capacity.v4} to {capacity.v5}</b>
            <p>pieces per load, V4 to V5</p>
          </div>
        </aside>
      </div>
    </>
  )
}

const gallery = [
  { src: manual, label: 'Manual inspection', alt: 'Handpicking loose rivets from the original tray' },
  { src: fixture, label: 'Loaded fixture', alt: 'Plated rivets held in rows for inspection', position: '50% 55%' },
  ...earlyVersions.flatMap(({ id, photo, cad }) => [
    { src: photo, label: `${id} prototype`, alt: `${id} physical fixture prototype`, position: '50% 58%' },
    ...(cad ? [{ src: cad, label: `${id} CAD`, alt: `${id} fixture CAD view` }] : []),
  ]),
  { src: v4, label: 'V4 fixture', alt: 'V4 fixture from the development workflow' },
  { src: v5, label: 'V5 fixture', alt: 'V5 pocket tray and screw plate' },
  { src: stackFront, label: 'Stacked fixture trays', alt: 'Front view of the stacked fixture trays', position: '50% 66%' },
  { src: stackAngle, label: 'Stacked fixture trays at an angle', alt: 'Angled view showing the screw plates and handles', position: '50% 64%' },
  poster,
]

function PhotoPreview({ images, children }) {
  const preview = useRef(null)
  const [selected, setSelected] = useState(0)
  const image = images[selected]

  function openPhoto(index) {
    setSelected(index)
    preview.current.showModal()
  }

  function stepPhoto(direction) {
    setSelected((index) => (index + direction + images.length) % images.length)
  }

  function handlePreviewKey(event) {
    if (images.length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
    event.preventDefault()
    stepPhoto(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return (
    <>
      {children(openPhoto)}
      <dialog ref={preview} className="image-preview" aria-labelledby="gallery-image-title" onKeyDown={handlePreviewKey}>
        <header className="flex items-center justify-between gap-3">
          <h2 id="gallery-image-title" aria-live="polite">{image.label}</h2>
          <button type="button" onClick={() => preview.current.close()}>Close</button>
        </header>
        <img src={image.src} alt={image.alt} />
        {images.length > 1 && (
          <footer className="flex items-center justify-between gap-3">
            <button type="button" onClick={() => stepPhoto(-1)}>← Previous photo</button>
            <span>{selected + 1} / {images.length}</span>
            <button type="button" onClick={() => stepPhoto(1)}>Next photo →</button>
          </footer>
        )}
      </dialog>
    </>
  )
}

function ImageGallery() {
  return (
    <>
      <SlideTitle subheading="Select an image to enlarge it">Fixture image gallery</SlideTitle>
      <PhotoPreview images={gallery}>
        {(openPhoto) => (
          <div className="image-gallery grid">
            {gallery.map(({ src, label, position }, index) => (
              <button className="gallery-tile" type="button" key={label} aria-label={`Enlarge ${label}`} onClick={() => openPhoto(index)}>
                <Photo src={src} alt="" position={position} className={src === poster.src ? 'gallery-poster' : ''} />
              </button>
            ))}
          </div>
        )}
      </PhotoPreview>
    </>
  )
}

function Expenditure() {
  return (
    <>
      <SlideTitle >Project expenditure</SlideTitle>
      <table className="expense-table">
        <colgroup><col /><col /><col /></colgroup>
        <thead><tr><th scope="col">Expense</th><th scope="col">Reference</th><th scope="col">Amount</th></tr></thead>
        <tbody>
          {invoices.map((invoice) => (
            <tr key={invoice.number}><th scope="row">OnlyScrews invoice</th><td>#{invoice.number} · {invoice.date}</td><td>{money(invoice.paise)}</td></tr>
          ))}
          <tr className="subtotal"><th scope="row">Invoice subtotal</th><td>Three invoices</td><td>{money(invoiceSubtotal)}</td></tr>
          <tr><th scope="row">PLA filament</th><td>{filament.spools} spools × {money(filament.paisePerSpool)} · Declared expense</td><td>{money(filamentTotal)}</td></tr>
        </tbody>
        <tfoot><tr><th scope="row" colSpan="2">Total reimbursement requested</th><td>{money(reimbursement)}</td></tr></tfoot>
      </table>
    </>
  )
}

function Approval() {
  return (
    <div className="hero" style={{ '--hero-image': `url(${approval})` }}>
      <div className="hero-copy">
        <p className="eyebrow">Management decision</p>
        <h1>Reimbursement approval</h1>
        <p className="approval-amount">{money(reimbursement)}</p>
        <p className="approval-copy">Please approve reimbursement to Vigneshwaran P for fixture development and printing materials.</p>
        <div className="approval-details flex">
          <div><strong>{money(invoiceSubtotal)}</strong><span>Three supplier invoices</span></div>
          <div><strong>{money(filamentTotal)}</strong><span>Two PLA spools</span></div>
        </div>
        <p className="hero-credit">Invoice references on the Project expenditure slide · Printing supported by the college partner</p>
      </div>
    </div>
  )
}

export const slideContent = [Cover, InspectionProblem, EarlyPrototypes, WorkingVersions, KaizenPoster, ReportedOutput, ImageGallery, Expenditure, Approval]
