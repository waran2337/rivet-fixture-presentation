export const invoices = [
  { number: 'ONLSCR53663', date: '24 Aug 2026', paise: 72414 },
  { number: 'ONLSCR61077', date: '15 Oct 2026', paise: 206251 },
  { number: 'ONLSCR63047', date: '27 Oct 2026', paise: 288046 },
]

export const filament = { spools: 2, paisePerSpool: 120000 }
export const invoiceSubtotal = invoices.reduce((sum, invoice) => sum + invoice.paise, 0)
export const filamentTotal = filament.spools * filament.paisePerSpool
export const reimbursement = invoiceSubtotal + filamentTotal

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })
export const money = (paise) => inr.format(paise / 100)

export const output = { manual: 12, fixture: 27 }
export const outputGain = output.fixture - output.manual
export const outputGainPercent = Math.round(100 * outputGain / output.manual)
export const capacity = { v4: 100, v5: 225 }

export const slides = [
  {
    section: 'Project summary', time: '0:40',
    notes: 'I developed this fixture for the Exedy Facing Rivert inspection after plating and before packing. The fixture seats parts in rows so the operator can inspect them in sequence. The project reported 27 kg per day using the last two versions, compared with 12 kg per day using the manual method. I’m requesting reimbursement of ₹8,067.11 for the hardware invoices and filament supplied for printing.',
  },
  {
    section: 'Inspection problem', time: '0:50',
    notes: 'The left photo shows the actual manual method. The operator lifts loose parts from a tray and checks them individually. Because the parts have no fixed positions, the operator has to handle each one to expose the surface. The fixture on the right holds them in a repeatable grid. That lets the operator follow one row at a time and see where the inspection has reached.',
  },
  {
    section: 'Early prototypes', time: '1:10',
    notes: 'The first fabricator-made metal fixture was a heavy two-piece design and did not work well in use. The idea was later restarted with a smaller, lighter 3D-printed PLA fixture. Parts still did not fall reliably into its holes. V3 got parts into the holes, but the orientation varied and the printed pins broke during use. Those trials identified the two things we had to solve for V4: part orientation and pin strength.',
  },
  {
    section: 'Working versions', time: '1:05',
    notes: 'For V4, I changed the design so parts could seat in the same orientation and replaced the printed pins with stainless steel screws. V5 increased the fixture size and revised the wall clearance and pocket spacing to improve part flow. The documented capacity rose from 100 to 225 pieces in one load. This is the number of pieces the fixture can hold, while the next results slide uses kilograms inspected per day.',
  },
  {
    section: 'Kaizen poster', time: '0:55',
    notes: 'Use the Kaizen poster to contrast manual handpicking with the fixture. Confirm the lot, seat the plated parts in the same orientation, and inspect each row directly. Set rejects aside and reconcile the counts before releasing accepted parts to packing.',
  },
  {
    section: 'Reported output', time: '0:55',
    notes: 'The project reported 12 kilograms inspected per day by hand and 27 kilograms per day using the last two fixture versions. That is 15 additional kilograms per day, or 125 percent above the starting figure. The project reports one output figure for V4 and V5 together. The documented capacity change is a separate comparison measured in pieces per load.',
  },
  {
    section: 'Fixture image gallery', time: '0:20',
    notes: 'Use the gallery to show the manual tray, the progression from V1 to V5, and the CAD views for V2 and V3. The three latest photos show the V5 plates and two views of the stacked fixture trays.',
  },
  {
    section: 'Project expenditure', time: '1:00',
    notes: 'The three OnlyScrews invoices total ₹5,667.11, including tax. ' +
        'The purchases include screws and nuts, trial magnets, adhesive supplies, ' +
        'and finger cots. The college received two PLA spools at ₹1,200 each for printing. ' +
        'Those ₹2,400 are declared as a separate expense. ' +
        'Adding the invoice subtotal and filament gives the full reimbursement request of ₹8,067.11.',
  },
  /**{
    section: 'Reimbursement approval', time: '0:40',
    notes: 'I’m asking management to approve ₹8,067.11 in reimbursement to Vigneshwaran P. Finance can reconcile the three OnlyScrews invoices using the references on the expenditure slide. Thank you to the college printing partner for supporting the fixture prototypes.',
  }, **/
]
