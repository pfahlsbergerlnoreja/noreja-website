import type { Language } from './translations';
import salesRework from '@/assets/processes/lead-to-activation/sales-rework.webp';
import constructionSeasonality from '@/assets/processes/lead-to-activation/construction-seasonality.webp';
import handoverCompliance from '@/assets/processes/lead-to-activation/handover-compliance.webp';
import tradeCoordination from '@/assets/processes/lead-to-activation/trade-coordination.webp';
import impactBoard from '@/assets/processes/lead-to-activation/impact-board.webp';
import minervaSummary from '@/assets/processes/lead-to-activation/minerva-summary.webp';
import filingBeforeApproval from '@/assets/processes/premium-to-tax/filing-before-approval.webp';
import calculationRework from '@/assets/processes/premium-to-tax/calculation-rework.webp';
import approvalRework from '@/assets/processes/premium-to-tax/approval-rework.webp';
import stopAfterReconciliation from '@/assets/processes/premium-to-tax/stop-after-reconciliation.webp';
import filedNotPaid from '@/assets/processes/premium-to-tax/filed-not-paid.webp';
import capacityToPayment from '@/assets/processes/purchase-to-pay/capacity-to-payment.webp';
import cashDiscountLoss from '@/assets/processes/purchase-to-pay/cash-discount-loss.webp';
import cashDiscountPayments from '@/assets/processes/purchase-to-pay/cash-discount-payments.webp';
import endToEndPerspective from '@/assets/processes/purchase-to-pay/end-to-end-perspective.webp';
import eventKnowledgeGraph from '@/assets/processes/purchase-to-pay/event-knowledge-graph.webp';
import fulfilmentPaths from '@/assets/processes/purchase-to-pay/fulfilment-paths.webp';
import inspectionBatches from '@/assets/processes/purchase-to-pay/inspection-batches.webp';
import inspectionTimePattern from '@/assets/processes/purchase-to-pay/inspection-time-pattern.webp';
import invoiceRework from '@/assets/processes/purchase-to-pay/invoice-rework.webp';
import invoiceTicketContext from '@/assets/processes/purchase-to-pay/invoice-ticket-context.webp';
import maverickAttributes from '@/assets/processes/purchase-to-pay/maverick-attributes.webp';
import maverickBuying from '@/assets/processes/purchase-to-pay/maverick-buying.webp';
import minervaCauseModel from '@/assets/processes/purchase-to-pay/minerva-cause-model.webp';
import minervaKeyStatements from '@/assets/processes/purchase-to-pay/minerva-key-statements.webp';
import minervaStructuralDeviations from '@/assets/processes/purchase-to-pay/minerva-structural-deviations.webp';
import supplierPerformance from '@/assets/processes/purchase-to-pay/supplier-performance.webp';
import o2cEntityGraph from '@/assets/processes/order-to-cash/o2c-entity-graph.webp';
import o2cCausalPerspective from '@/assets/processes/order-to-cash/o2c-causal-perspective.webp';
import orderEntryRelease from '@/assets/processes/order-to-cash/order-entry-release.webp';
import deliveryInvoicing from '@/assets/processes/order-to-cash/delivery-invoicing.webp';
import paymentDunningComplaints from '@/assets/processes/order-to-cash/payment-dunning-complaints.webp';
import o2cKpiReport from '@/assets/processes/order-to-cash/o2c-kpi-report.webp';
import complaintsManagementView from '@/assets/processes/order-to-cash/complaints-management-view.webp';
import skippedOrderReview from '@/assets/processes/order-to-cash/skipped-order-review.webp';
import minervaComplaintReasons from '@/assets/processes/order-to-cash/minerva-complaint-reasons.webp';
import minervaFirstCausePicture from '@/assets/processes/order-to-cash/minerva-first-cause-picture.webp';
import specialValuesRefinement from '@/assets/processes/order-to-cash/special-values-refinement.webp';
import specialFeaturesDrilldown from '@/assets/processes/order-to-cash/special-features-drilldown.webp';
import o2cHypothesisTree from '@/assets/processes/order-to-cash/o2c-hypothesis-tree.webp';
import minervaAgentsVsLlm from '@/assets/processes/order-to-cash/minerva-agents-vs-llm.webp';
import impactBoardMatrix from '@/assets/processes/order-to-cash/impact-board-matrix.webp';
import impactBoardKanban from '@/assets/processes/order-to-cash/impact-board-kanban.webp';
import impactBoardQuadrangle from '@/assets/processes/order-to-cash/impact-board-quadrangle.webp';
import impactBoardRoi from '@/assets/processes/order-to-cash/impact-board-roi.webp';
import a2dEntityModelDe from '@/assets/processes/admission-to-discharge/entity-model-de.webp';
import a2dEntityModelEn from '@/assets/processes/admission-to-discharge/entity-model-en.webp';
import a2dEndToEnd from '@/assets/processes/admission-to-discharge/end-to-end-perspective.webp';
import a2dPreparation from '@/assets/processes/admission-to-discharge/preparation-perspective.webp';
import a2dSurgery from '@/assets/processes/admission-to-discharge/surgery-perspective.webp';
import a2dBedRelease from '@/assets/processes/admission-to-discharge/bed-release-perspective.webp';
import a2dDashboard from '@/assets/processes/admission-to-discharge/management-dashboard.webp';
import a2dRawComparisons from '@/assets/processes/admission-to-discharge/raw-comparisons.webp';
import a2dTeamCCheck from '@/assets/processes/admission-to-discharge/team-c-asa-check.webp';
import a2dStaffingCheck from '@/assets/processes/admission-to-discharge/recovery-room-staffing-check.webp';
import a2dCancellationCauses from '@/assets/processes/admission-to-discharge/minerva-cancellation-causes.webp';
import a2dDocumentedDelays from '@/assets/processes/admission-to-discharge/minerva-documented-delays.webp';
import a2dFirstCasePunctuality from '@/assets/processes/admission-to-discharge/first-case-punctuality.webp';
import a2dReworkPattern from '@/assets/processes/admission-to-discharge/preparation-rework-pattern.webp';
import a2dReworkReasons from '@/assets/processes/admission-to-discharge/preparation-rework-reasons.webp';
import a2dReworkByWard from '@/assets/processes/admission-to-discharge/preparation-rework-by-ward.webp';
import a2dBedReleasePaths from '@/assets/processes/admission-to-discharge/bed-release-paths.webp';
import a2dBedReleaseByWard from '@/assets/processes/admission-to-discharge/minerva-bed-release-by-ward.webp';
import a2dBedReleaseTimeline from '@/assets/processes/admission-to-discharge/bed-release-timeline.webp';
import a2dFirstBedRelease from '@/assets/processes/admission-to-discharge/first-bed-release-per-day.webp';
import a2dForwardCascade from '@/assets/processes/admission-to-discharge/forward-cascade-timeline.webp';
import a2dForwardCascadeTable from '@/assets/processes/admission-to-discharge/forward-cascade-table.webp';
import a2dBacklogView from '@/assets/processes/admission-to-discharge/backlog-cascade-view.webp';
import a2dBacklogCause from '@/assets/processes/admission-to-discharge/backlog-cascade-cause.webp';
import a2dFourTriggers from '@/assets/processes/admission-to-discharge/minerva-four-triggers.webp';
import a2dBedReleaseChain from '@/assets/processes/admission-to-discharge/minerva-bed-release-chain.webp';
import a2dImpactBoard from '@/assets/processes/admission-to-discharge/impact-board-matrix.webp';
import c2pEntityGraph from '@/assets/processes/claims-to-payment/entity-graph.webp';
import c2pEndToEnd from '@/assets/processes/claims-to-payment/claims-process-perspective.webp';
import c2pQuarterlyDashboard from '@/assets/processes/claims-to-payment/quarterly-dashboard.webp';
import c2pDowntimeCost from '@/assets/processes/claims-to-payment/downtime-cost-dashboard.webp';
import c2pChannelIntake from '@/assets/processes/claims-to-payment/reporting-channel-intake.webp';
import c2pChannelCaseMix from '@/assets/processes/claims-to-payment/reporting-channel-case-mix.webp';
import c2pChannelCause from '@/assets/processes/claims-to-payment/reporting-channel-cause.webp';
import c2pAssignmentTimeSeries from '@/assets/processes/claims-to-payment/assignment-time-series.webp';
import c2pWorkshopSegments from '@/assets/processes/claims-to-payment/workshop-path-segments.webp';
import c2pHailCausePicture from '@/assets/processes/claims-to-payment/hail-cause-picture.webp';
import c2pSlaContext from '@/assets/processes/claims-to-payment/sla-catalog-context.webp';
import c2pHailTimePattern from '@/assets/processes/claims-to-payment/hail-time-pattern.webp';
import c2pDentTriage from '@/assets/processes/claims-to-payment/dent-triage.webp';
import c2pInspectionBranch from '@/assets/processes/claims-to-payment/inspection-branch.webp';
import c2pRecalculationShare from '@/assets/processes/claims-to-payment/recalculation-share.webp';
import c2pRecalculationTime from '@/assets/processes/claims-to-payment/recalculation-time.webp';
import c2pSingleCase from '@/assets/processes/claims-to-payment/single-case-recalculation.webp';
import c2pReworkOverview from '@/assets/processes/claims-to-payment/rework-overview.webp';
import c2pImpactBoard from '@/assets/processes/claims-to-payment/claims-impact-board.webp';
import i2pEntityGraph from '@/assets/processes/invoice-to-payment/entity-graph.webp';
import i2pDashboard from '@/assets/processes/invoice-to-payment/dashboard-report.webp';
import i2pEndToEnd from '@/assets/processes/invoice-to-payment/end-to-end-perspective.webp';
import i2pTouchlessStatus from '@/assets/processes/invoice-to-payment/touchless-status-minerva.webp';
import i2pStructureErrors from '@/assets/processes/invoice-to-payment/structure-and-errors.webp';
import i2pCashDiscount from '@/assets/processes/invoice-to-payment/cash-discount-comparison.webp';
import i2pDuplicateInvoice from '@/assets/processes/invoice-to-payment/duplicate-check-invoice.webp';
import i2pDuplicateRejections from '@/assets/processes/invoice-to-payment/duplicate-rejections-by-supplier.webp';
import i2pDuplicateSingleCase from '@/assets/processes/invoice-to-payment/duplicate-single-case.webp';
import i2pRechargeTriggered from '@/assets/processes/invoice-to-payment/recharge-triggered.webp';
import i2pRechargeOpen from '@/assets/processes/invoice-to-payment/recharge-not-triggered.webp';
import i2pSecondApprovalMissing from '@/assets/processes/invoice-to-payment/second-approval-missing.webp';
import i2pSecondApprovalLate from '@/assets/processes/invoice-to-payment/second-approval-late.webp';
import i2pSecondApprovalLateDetail from '@/assets/processes/invoice-to-payment/second-approval-late-detail.webp';
import i2pSplittingCandidates from '@/assets/processes/invoice-to-payment/invoice-splitting-candidates.webp';
import i2pCrossCase from '@/assets/processes/invoice-to-payment/cross-case-perspective.webp';
import i2pImpactBoard from '@/assets/processes/invoice-to-payment/impact-board.webp';

/**
 * End-to-end process pages (/de/prozesse/:processSlug, /en/processes/:processSlug).
 *
 * One entry per process; the page (src/pages/EndToEndProcess.tsx), the page
 * meta (src/lib/pageMeta.ts) and the sitemap (scripts/generate-sitemap.ts,
 * which reads the `id` lines of this array with a regex) all derive from it.
 * Adding a process means adding an entry here — nothing else.
 *
 * Content is plain data resolved at import time, so the prerendered HTML
 * already carries the full page text for crawlers and answer engines.
 */

export interface ProcessImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

/** Key figures as a real HTML table, so answer engines can read them without the screenshot. */
export interface ProcessTable {
  caption: string;
  head: string[];
  /** The first cell of each row is its row header. */
  rows: string[][];
  /** Qualitative comparison: cells are left-aligned and wrap instead of being set as numbers. */
  text?: boolean;
}

export interface ProcessContent {
  /** Short industry / scenario label shown in the hero badge. */
  scenario: string;
  metaTitle: string;
  metaDescription: string;
  /** Search keywords for the Article schema. */
  keywords?: string[];
  /** Optional one-line claim between the H1 and the tagline. */
  claim?: string;
  /** Sub-headline under the H1. */
  tagline: string;
  /** Set while a page is still being completed (e.g. screenshots pending); shown in the hero and on the overview. */
  workInProgress?: string;
  /** Optional thesis between hero and definition: the stance the page argues for. */
  intro?: { heading: string; text: string[]; quote: string };
  /** Answer-first definition of the process — the paragraph answer engines quote. */
  definition: string;
  /** Further paragraphs after the definition (examples, how the analysis connects the objects). */
  definitionMore?: string[];
  demoNote: string;
  /** Optional overview figure next to the definition (e.g. the event knowledge graph). */
  definitionImage?: ProcessImage;

  keyFacts: Array<{ value: string; label: string; detail: string }>;
  /** Optional management dashboard shown under the key facts. */
  keyFactsImage?: ProcessImage;
  /** Optional reading of the key facts / dashboard, shown below them. */
  keyFactsText?: string[];

  phasesHeading: string;
  phasesLead: string;
  /** Optional end-to-end perspective shown above the phase cards. */
  phasesImage?: ProcessImage;
  phases: Array<{
    title: string;
    summary: string;
    /** Either a linear sequence of steps … */
    steps?: string[];
    /** … or parallel strands that have to join again. */
    strands?: Array<{ name: string; steps: string[] }>;
    objects: string[];
    question: string;
    image?: ProcessImage;
  }>;
  objectsNote: string;

  /**
   * Optional status check after the phases: which cases run smoothly, which are settled
   * without the regular end and which hang – a table with notes next to it, then figures.
   */
  statusOverview?: {
    heading: string;
    lead: string[];
    table: ProcessTable;
    /** Definitions and caveats shown next to the table. */
    notes: string[];
    /** Paragraphs between the table and the figures. */
    text?: string[];
    images?: ProcessImage[];
  };

  findingsHeading: string;
  findingsLead: string;
  findings: Array<{
    area: string;
    title: string;
    metric: string;
    metricLabel: string;
    text: string[];
    /** A business question put to Minerva, shown after the text. */
    prompt?: string;
    /** One table, or several shown one below the other. */
    table?: ProcessTable | ProcessTable[];
    shift: { from: string; to: string };
    image?: ProcessImage;
    /** Further figures shown directly after the main one. */
    extraImages?: ProcessImage[];
    /** A second analysis step within the same finding (drill-down, context, hypothesis test). */
    deepDive?: {
      title: string;
      /** One or more business questions put to Minerva, shown above the text. */
      prompt?: string | string[];
      text: string[];
      questions?: string[];
      /** Short titled statements, e.g. the rules of a decision hypothesis. */
      points?: Array<{ title: string; text: string }>;
      images?: ProcessImage[];
    };
    /** A closing statement; without `text`, the title stands alone. */
    note?: { title: string; text?: string };
  }>;

  /**
   * A context section after the findings: titled blocks that each end in a quote – e.g. why AI
   * needs a causal analysis basis, or causes that lie outside the single case.
   */
  aiContext?: {
    heading: string;
    lead: string;
    blocks: Array<{ title: string; text: string[]; quote: string }>;
    image?: ProcessImage;
    note?: string;
  };

  /** What the causal analysis changes in this case: numbered lessons after the AI context. */
  takeaways?: { heading: string; lead: string[]; items: Array<{ title: string; text: string }> };

  /** Context objects that enrich the analysis without being happy-path steps. */
  contextObjects?: { heading: string; lead: string; items: Array<{ name: string; text: string }> };

  /** The biggest levers (time or money) — only for cases that quantify them. */
  levers?: {
    heading: string;
    lead: string;
    /** Column headers; default: process area, key statement, biggest time lever, duration. */
    columns?: [string, string, string, string];
    rows: Array<{ area: string; statement: string; lever: string; value: string }>;
    image?: ProcessImage;
    /** Caveat below the table, e.g. how a total is to be read. */
    note?: string;
  };

  /** Minerva cause model: findings condensed into separate cause–effect mechanisms. */
  causeModel?: {
    heading: string;
    lead: string;
    rows: Array<{ area: string; observation: string; question: string }>;
    images: ProcessImage[];
    note?: string;
  };

  /**
   * From finding to measure. Items with a `finding` render as a finding → direction → impact
   * table; without, as a numbered priority list. Quadrants, cost categories and the Impact
   * Board figures only appear when the case includes them.
   */
  measures?: {
    heading: string;
    lead: string;
    tableHeading?: string;
    quadrants?: Array<{ name: string; text: string }>;
    costCategories?: string[];
    items: Array<{ measure: string; benefit: string; finding?: string }>;
    image?: ProcessImage;
    extraImages?: ProcessImage[];
    note?: string;
  };

  /** Open analysis questions the dataset makes answerable. */
  analysisQuestions?: { heading: string; lead: string; items: string[] };

  loop?: {
    heading: string;
    lead: string;
    steps: Array<{ step: string; text: string }>;
    questions: string[];
  };

  principlesHeading: string;
  principles: Array<{ title: string; text: string }>;

  /** Closing summary with a one-line claim. */
  conclusion?: { heading: string; text: string[]; claim: string };

  faq: Array<{ question: string; answer: string }>;

  caseHeading: string;
  caseText: string;
  caseCta: string;
}

export interface EndToEndProcess {
  id: string;
  /** Process name, used as the H1 in both languages. */
  name: string;
  /** Full case description in the Help Center; without one, the case CTA books a demo. */
  caseUrl?: string;
  /** ISO date of the last content change, for the Article schema. */
  dateModified: string;
  content: Record<Language, ProcessContent>;
}

const IMG = {
  salesRework: { src: salesRework, width: 2000, height: 391 },
  constructionSeasonality: { src: constructionSeasonality, width: 2000, height: 496 },
  handoverCompliance: { src: handoverCompliance, width: 2000, height: 539 },
  tradeCoordination: { src: tradeCoordination, width: 2000, height: 619 },
  impactBoard: { src: impactBoard, width: 2000, height: 1204 },
  minervaSummary: { src: minervaSummary, width: 1340, height: 685 },
  filingBeforeApproval: { src: filingBeforeApproval, width: 872, height: 477 },
  calculationRework: { src: calculationRework, width: 971, height: 467 },
  approvalRework: { src: approvalRework, width: 927, height: 430 },
  stopAfterReconciliation: { src: stopAfterReconciliation, width: 937, height: 455 },
  filedNotPaid: { src: filedNotPaid, width: 1297, height: 437 },
  capacityToPayment: { src: capacityToPayment, width: 1517, height: 682 },
  cashDiscountLoss: { src: cashDiscountLoss, width: 1775, height: 275 },
  cashDiscountPayments: { src: cashDiscountPayments, width: 990, height: 614 },
  endToEndPerspective: { src: endToEndPerspective, width: 2000, height: 792 },
  eventKnowledgeGraph: { src: eventKnowledgeGraph, width: 1422, height: 866 },
  fulfilmentPaths: { src: fulfilmentPaths, width: 2000, height: 1021 },
  inspectionBatches: { src: inspectionBatches, width: 1815, height: 644 },
  inspectionTimePattern: { src: inspectionTimePattern, width: 2000, height: 814 },
  invoiceRework: { src: invoiceRework, width: 1732, height: 1036 },
  invoiceTicketContext: { src: invoiceTicketContext, width: 2000, height: 744 },
  maverickAttributes: { src: maverickAttributes, width: 1867, height: 919 },
  maverickBuying: { src: maverickBuying, width: 1006, height: 1283 },
  minervaCauseModel: { src: minervaCauseModel, width: 1068, height: 1050 },
  minervaKeyStatements: { src: minervaKeyStatements, width: 1057, height: 231 },
  minervaStructuralDeviations: { src: minervaStructuralDeviations, width: 1133, height: 1303 },
  supplierPerformance: { src: supplierPerformance, width: 2000, height: 809 },
  o2cEntityGraph: { src: o2cEntityGraph, width: 1621, height: 918 },
  o2cCausalPerspective: { src: o2cCausalPerspective, width: 1995, height: 706 },
  orderEntryRelease: { src: orderEntryRelease, width: 1277, height: 669 },
  deliveryInvoicing: { src: deliveryInvoicing, width: 2000, height: 593 },
  paymentDunningComplaints: { src: paymentDunningComplaints, width: 2000, height: 1193 },
  o2cKpiReport: { src: o2cKpiReport, width: 1176, height: 876 },
  complaintsManagementView: { src: complaintsManagementView, width: 1492, height: 1218 },
  skippedOrderReview: { src: skippedOrderReview, width: 1521, height: 733 },
  minervaComplaintReasons: { src: minervaComplaintReasons, width: 861, height: 815 },
  minervaFirstCausePicture: { src: minervaFirstCausePicture, width: 1333, height: 665 },
  specialValuesRefinement: { src: specialValuesRefinement, width: 1111, height: 814 },
  specialFeaturesDrilldown: { src: specialFeaturesDrilldown, width: 1052, height: 691 },
  o2cHypothesisTree: { src: o2cHypothesisTree, width: 1889, height: 761 },
  minervaAgentsVsLlm: { src: minervaAgentsVsLlm, width: 1600, height: 786 },
  impactBoardMatrix: { src: impactBoardMatrix, width: 1290, height: 1000 },
  impactBoardKanban: { src: impactBoardKanban, width: 1770, height: 917 },
  impactBoardQuadrangle: { src: impactBoardQuadrangle, width: 972, height: 900 },
  impactBoardRoi: { src: impactBoardRoi, width: 991, height: 1310 },
  a2dEntityModelDe: { src: a2dEntityModelDe, width: 2000, height: 1617 },
  a2dEntityModelEn: { src: a2dEntityModelEn, width: 2000, height: 1617 },
  a2dEndToEnd: { src: a2dEndToEnd, width: 2000, height: 822 },
  a2dPreparation: { src: a2dPreparation, width: 2000, height: 776 },
  a2dSurgery: { src: a2dSurgery, width: 2000, height: 926 },
  a2dBedRelease: { src: a2dBedRelease, width: 1773, height: 1014 },
  a2dDashboard: { src: a2dDashboard, width: 1240, height: 946 },
  a2dRawComparisons: { src: a2dRawComparisons, width: 1438, height: 426 },
  a2dTeamCCheck: { src: a2dTeamCCheck, width: 862, height: 741 },
  a2dStaffingCheck: { src: a2dStaffingCheck, width: 1076, height: 472 },
  a2dCancellationCauses: { src: a2dCancellationCauses, width: 1862, height: 775 },
  a2dDocumentedDelays: { src: a2dDocumentedDelays, width: 715, height: 596 },
  a2dFirstCasePunctuality: { src: a2dFirstCasePunctuality, width: 837, height: 406 },
  a2dReworkPattern: { src: a2dReworkPattern, width: 1905, height: 1036 },
  a2dReworkReasons: { src: a2dReworkReasons, width: 1280, height: 907 },
  a2dReworkByWard: { src: a2dReworkByWard, width: 618, height: 477 },
  a2dBedReleasePaths: { src: a2dBedReleasePaths, width: 747, height: 465 },
  a2dBedReleaseByWard: { src: a2dBedReleaseByWard, width: 282, height: 477 },
  a2dBedReleaseTimeline: { src: a2dBedReleaseTimeline, width: 1575, height: 765 },
  a2dFirstBedRelease: { src: a2dFirstBedRelease, width: 612, height: 557 },
  a2dForwardCascade: { src: a2dForwardCascade, width: 2000, height: 1538 },
  a2dForwardCascadeTable: { src: a2dForwardCascadeTable, width: 934, height: 859 },
  a2dBacklogView: { src: a2dBacklogView, width: 1805, height: 1162 },
  a2dBacklogCause: { src: a2dBacklogCause, width: 667, height: 792 },
  a2dFourTriggers: { src: a2dFourTriggers, width: 855, height: 657 },
  a2dBedReleaseChain: { src: a2dBedReleaseChain, width: 707, height: 657 },
  a2dImpactBoard: { src: a2dImpactBoard, width: 1261, height: 1001 },
  c2pEntityGraph: { src: c2pEntityGraph, width: 1093, height: 1244 },
  c2pEndToEnd: { src: c2pEndToEnd, width: 2000, height: 600 },
  c2pQuarterlyDashboard: { src: c2pQuarterlyDashboard, width: 1432, height: 979 },
  c2pDowntimeCost: { src: c2pDowntimeCost, width: 1435, height: 802 },
  c2pChannelIntake: { src: c2pChannelIntake, width: 2000, height: 468 },
  c2pChannelCaseMix: { src: c2pChannelCaseMix, width: 820, height: 646 },
  c2pChannelCause: { src: c2pChannelCause, width: 1154, height: 562 },
  c2pAssignmentTimeSeries: { src: c2pAssignmentTimeSeries, width: 969, height: 381 },
  c2pWorkshopSegments: { src: c2pWorkshopSegments, width: 2000, height: 514 },
  c2pHailCausePicture: { src: c2pHailCausePicture, width: 953, height: 656 },
  c2pSlaContext: { src: c2pSlaContext, width: 1466, height: 948 },
  c2pHailTimePattern: { src: c2pHailTimePattern, width: 2000, height: 1048 },
  c2pDentTriage: { src: c2pDentTriage, width: 1621, height: 549 },
  c2pInspectionBranch: { src: c2pInspectionBranch, width: 1248, height: 1210 },
  c2pRecalculationShare: { src: c2pRecalculationShare, width: 1708, height: 304 },
  c2pRecalculationTime: { src: c2pRecalculationTime, width: 721, height: 199 },
  c2pSingleCase: { src: c2pSingleCase, width: 1906, height: 1063 },
  c2pReworkOverview: { src: c2pReworkOverview, width: 2000, height: 460 },
  c2pImpactBoard: { src: c2pImpactBoard, width: 1960, height: 1520 },
  i2pEntityGraph: { src: i2pEntityGraph, width: 2000, height: 1008 },
  i2pDashboard: { src: i2pDashboard, width: 1441, height: 847 },
  i2pEndToEnd: { src: i2pEndToEnd, width: 2000, height: 645 },
  i2pTouchlessStatus: { src: i2pTouchlessStatus, width: 1179, height: 919 },
  i2pStructureErrors: { src: i2pStructureErrors, width: 1600, height: 900 },
  i2pCashDiscount: { src: i2pCashDiscount, width: 961, height: 350 },
  i2pDuplicateInvoice: { src: i2pDuplicateInvoice, width: 2000, height: 1005 },
  i2pDuplicateRejections: { src: i2pDuplicateRejections, width: 2000, height: 973 },
  i2pDuplicateSingleCase: { src: i2pDuplicateSingleCase, width: 644, height: 512 },
  i2pRechargeTriggered: { src: i2pRechargeTriggered, width: 583, height: 235 },
  i2pRechargeOpen: { src: i2pRechargeOpen, width: 833, height: 239 },
  i2pSecondApprovalMissing: { src: i2pSecondApprovalMissing, width: 1917, height: 847 },
  i2pSecondApprovalLate: { src: i2pSecondApprovalLate, width: 1655, height: 1131 },
  i2pSecondApprovalLateDetail: { src: i2pSecondApprovalLateDetail, width: 620, height: 379 },
  i2pSplittingCandidates: { src: i2pSplittingCandidates, width: 2000, height: 815 },
  i2pCrossCase: { src: i2pCrossCase, width: 2000, height: 876 },
  i2pImpactBoard: { src: i2pImpactBoard, width: 1960, height: 1520 },
};

export const endToEndProcesses: EndToEndProcess[] = [
  {
    id: 'lead-to-activation',
    name: 'Lead-to-Activation',
    caseUrl: 'https://docs.noreja.com/de/article/lead-to-activation-fernwarmeanschluss',
    dateModified: '2026-09-23',
    content: {
      de: {
        scenario: 'End-to-End-Prozess · Fernwärmeanschluss',
        metaTitle: 'Lead-to-Activation: Process Mining im Fernwärmeanschluss | Noreja',
        metaDescription:
          'Lead-to-Activation vom Lead bis Lieferbeginn: vier Findings aus Process Mining im Fernwärmeanschluss – von Angebots-Nacharbeit bis Gewerkekoordination.',
        tagline:
          'Vom ersten Kundeninteresse bis zum Lieferbeginn: wie Process Intelligence Nacharbeit, saisonale Bauzeiten und Compliance-Risiken im Fernwärmeanschluss sichtbar macht – und in priorisierte Maßnahmen übersetzt.',
        definition:
          'Lead-to-Activation ist der End-to-End-Prozess vom angelegten Lead bis zur aktiven Leistung beim Kunden. Im Fernwärmeanschluss umfasst er Vertrieb und Angebot, die parallele Koordination von Tiefbau, Material und Hausanschluss, Bau und Inbetriebnahme sowie Übergabeprotokoll, Abrechnung und Lieferbeginn. Aus Kundensicht klingt das einfach – Interesse, Angebot, Vertrag, Bau, Anschluss, Wärme. Tatsächlich gehört er zu den komplexesten Prozessen der Energieversorgung.',
        demoNote:
          'Hinweis: Die gezeigten Kennzahlen stammen aus einem synthetischen Demonstrationsdatensatz. Sie veranschaulichen Analysewege und methodische Zusammenhänge und sind keine Produktivkennzahlen eines Kunden.',

        keyFacts: [
          {
            value: '13 %',
            label: 'Angebote in Nacharbeit',
            detail: '154 von 1.208 Vorgängen zwischen Angebotserstellung und -versand',
          },
          {
            value: '+20 Tage',
            label: 'Baudauer im Winter',
            detail: 'Wiederkehrendes saisonales Muster von November bis März',
          },
          {
            value: '121',
            label: 'Lieferbeginn vor Protokoll',
            detail: 'Anschlüsse liefern vor finalisiertem Übergabeprotokoll, 45 überspringen es ganz',
          },
          {
            value: '119',
            label: 'Fehlende Genehmigungen',
            detail: 'von 1.208 Fällen ohne rechtzeitige behördliche Genehmigung vor Baustart',
          },
        ],

        phasesHeading: 'Der Prozess in vier Phasen',
        phasesLead:
          'Schon vor dem Auftrag liegen Informationen in unterschiedlichen Systemen und Objekten. Nach dem Auftrag verzweigt der Ablauf in parallele Stränge, die vor Bau, Inbetriebnahme, Abrechnung und Lieferbeginn wieder zusammengeführt werden müssen.',
        phases: [
          {
            title: 'Vertrieb: vom Lead zum Auftrag',
            summary:
              'Ein Lead wird angelegt und qualifiziert. Für qualifizierte Leads folgt eine technische Kalkulation, auf deren Basis das Angebot erstellt, versendet und schließlich als Vertrag unterzeichnet wird.',
            steps: [
              'Lead angelegt',
              'Lead qualifiziert',
              'Technische Kalkulation abgeschlossen',
              'Angebot erstellt',
              'Angebot versendet',
              'Vertrag unterzeichnet',
              'Auftrag erhalten',
            ],
            objects: ['Lead', 'Kalkulation', 'Angebot', 'Vertrag', 'Auftrag'],
            question: 'Wie oft muss ein Angebot zurück in die Nacharbeit – und warum?',
          },
          {
            title: 'Gewerkekoordination: parallele Stränge bis zum Baustart',
            summary:
              'Nach dem Auftrag laufen mehrere Stränge gleichzeitig. Sie haben unterschiedliche Laufzeiten, Objekte und Kardinalitäten – ein einzelner Anschluss kann mehrere Bestellungen, Lieferungen und Rechnungen erzeugen.',
            strands: [
              {
                name: 'Hausanschluss & Bauplanung',
                steps: ['Auftragsposition Installation', 'PSP-Element', 'Auftragsplan', 'Installationsplanung'],
              },
              {
                name: 'Fremdleistung & Tiefbau',
                steps: ['Auftragsposition Fremdleistung', 'Bestellung Subunternehmer', 'Behördliche Genehmigung'],
              },
              {
                name: 'Material: Rohre, Kabel, Anlagen',
                steps: ['Bestellung', 'Lieferung', 'Rechnungseingang', 'Zahlung'],
              },
            ],
            objects: ['Auftragsposition', 'PSP-Element', 'Bestellung', 'Lieferung', 'Rechnung', 'Genehmigung'],
            question: 'Welche Voraussetzung hält den gemeinsamen nächsten Schritt – den Baustart – zurück?',
          },
          {
            title: 'Bau & Inbetriebnahme',
            summary:
              'Erst wenn alle Stränge zusammengeführt sind, beginnt die Baudurchführung. Auf das Bauende folgen Abnahme und technische Inbetriebnahme. Werden mehrere Anschlüsse zu einer Tiefbaumaßnahme gebündelt, hängen die Fälle zusätzlich voneinander ab.',
            steps: ['Baudurchführung Start', 'Baudurchführung Ende', 'Abnahme', 'Inbetriebnahme'],
            objects: ['Baumaßnahme', 'Anschluss', 'Abnahme'],
            question: 'Welcher Teil der Bauausführung wird langsamer, ab wann, wie stark – und wiederholt es sich?',
          },
          {
            title: 'Übergabe, Abrechnung & Lieferbeginn',
            summary:
              'Das Übergabeprotokoll muss vor dem Lieferbeginn bestimmte Zustände erreichen. Parallel läuft die kaufmännische Finalisierung mit der Faktura.',
            steps: [
              'Übergabeprotokoll erstellt',
              'Übergabeprotokoll in Bearbeitung',
              'Übergabeprotokoll finalisiert',
              'Faktura',
              'Lieferbeginn',
            ],
            objects: ['Übergabeprotokoll', 'Rechnung', 'Liefervertrag'],
            question: 'Waren zum Zeitpunkt des Lieferbeginns alle Voraussetzungen erfüllt?',
          },
        ],
        objectsNote:
          'Ein Geschäftsfall ist nicht dasselbe wie ein einzelnes Geschäftsobjekt. Entscheidend ist, dass die Analyse Objekte und ihre Beziehungen erhält, statt sie früh in einen flachen Eventlog zu aggregieren – nur so lässt sich jedes Finding bis zu den betroffenen Aufträgen, Bestellungen oder Protokollen zurückverfolgen.',

        findingsHeading: 'Vier Findings entlang des Prozesses',
        findingsLead:
          'Die folgenden Auffälligkeiten wurden mit Noreja aufgedeckt. Jede beantwortet eine konkrete Fachfrage – und verschiebt sie von „Was ist passiert?“ zu „Warum ist es passiert und was folgt daraus?“.',
        findings: [
          {
            area: 'Vertrieb',
            title: 'Jedes achte Angebot geht zurück in die Nacharbeit',
            metric: '154 / 1.208',
            metricLabel: 'Nachbearbeitungen zwischen „Angebot erstellt“ und „Angebot versendet“ (≈ 13 %)',
            text: [
              'Statt jede Wiederholung als neue Prozessvariante zu zählen, wird sie fachlich als Nachbearbeitung interpretiert: ein wiederkehrendes Rework-Muster, das den Vertragsabschluss verzögert und Vertriebskapazität bindet.',
              'Dasselbe Muster tritt später erneut auf: In der Faktura ist in rund 106 von 1.089 Vorgängen eine spätere Nachbearbeitung sichtbar. Rework ist damit kein Einzelfall einer Abteilung, sondern ein prozessübergreifendes Thema.',
            ],
            shift: { from: 'Welche Variante ist das?', to: 'Welches Fehlermuster liegt vor, warum entsteht es und welche Auswirkung hat es?' },
            image: {
              ...IMG.salesRework,
              alt: 'Prozessgraph Vertrieb im Fernwärmeanschluss: Rückläufer von „Offer sent“ zu „Offer prepared“ als Nacharbeit markiert',
              caption: 'Nacharbeit im Angebotsprozess: Rückläufer zwischen „Offer prepared“ und „Offer sent“.',
            },
          },
          {
            area: 'Bau',
            title: 'Die Baudurchführung wird im Winter systematisch langsamer',
            metric: '≈ 20 Tage',
            metricLabel: 'längere Baudurchführung in den Wintermonaten',
            text: [
              'Eine lange Durchlaufzeit in einem einzelnen Fall sagt wenig aus. Deshalb wird dieselbe Aktivität über alle Prozessinstanzen betrachtet und daraus eine Zeitreihe erzeugt: Ab November steigt die Dauer der Baudurchführung spürbar an, bleibt über die Wintermonate erhöht und geht ab April wieder zurück.',
              'Die Zeitreihe bleibt mit der Prozessstruktur verbunden und lässt sich auf konkrete Zeiträume, Fälle und Objekte zurückführen.',
            ],
            shift: { from: 'Ist der Prozess im Winter langsamer?', to: 'Welcher konkrete Teil wird langsamer, ab wann, wie stark – und wiederholt es sich?' },
            image: {
              ...IMG.constructionSeasonality,
              alt: 'Zeitreihe der Dauer von Baudurchführung Start bis Ende, Mai 2025 bis Mai 2026, mit deutlichem Anstieg ab November',
              caption: 'Zeitreihe der Baudurchführung (Start → Ende): Anstieg der Dauer über die Wintermonate.',
            },
          },
          {
            area: 'Compliance',
            title: 'Lieferbeginn vor finalisiertem Übergabeprotokoll',
            metric: '121 · 45',
            metricLabel: 'Anschlüsse liefern vor Finalisierung (≈ 11 %) · Finalisierung ganz übersprungen (4,1 %)',
            text: [
              'Das Übergabeprotokoll muss vor dem Lieferbeginn bestimmte Zustände erreichen. Die fachliche Frage wird damit wichtiger als die reine Eventfolge.',
              'Gerade bei Vor-Ort-Prozessen ist eine Unterscheidung entscheidend: Ein verspäteter Zeitstempel im ERP – etwa durch fehlende Konnektivität oder spätere Synchronisierung – muss nicht bedeuten, dass der reale Prozess verspätet war. Prozessfehler und Datenfehler sehen im Eventlog gleich aus, erfordern aber völlig unterschiedliche Maßnahmen.',
            ],
            shift: { from: 'In welcher Reihenfolge liefen die Events?', to: 'Waren zum Zeitpunkt des Lieferbeginns alle Voraussetzungen erfüllt?' },
            image: {
              ...IMG.handoverCompliance,
              alt: 'Prozessgraph Übergabeprotokoll: Pfade von „Handover Report created“ und „in progress“ direkt zu „Start Delivery“, am Zustand „finalised“ vorbei',
              caption: 'Compliance-Sicht auf die Übergabeprotokolle: nicht alle Anschlüsse erreichen die erwarteten Zustände vor dem Lieferbeginn.',
            },
          },
          {
            area: 'Gewerkekoordination',
            title: 'Der Baustart hängt an mehreren Voraussetzungen gleichzeitig',
            metric: '393 · 119',
            metricLabel: 'Anlagen bei Zweitlieferant beschafft · Fälle ohne rechtzeitige Genehmigung',
            text: [
              'Nicht eine einzelne Aktivität bestimmt, wann gebaut werden kann – mehrere Voraussetzungen müssen gemeinsam erfüllt sein. 393 Anlagen mussten bei einem anderen Lieferanten beschafft werden, weil der erste nicht liefern konnte; in 119 von 1.208 Fällen fehlt die rechtzeitige behördliche Genehmigung; in Einzelfällen startet der Bau trotz abgeschlossener Technik nicht, weil eine kaufmännische Voraussetzung wie die Kundenanzahlung fehlt.',
              'Das ist der Kern der kausalen Prozesslogik: nicht nur zu kennen, was passiert ist, sondern welche Voraussetzung fehlt, damit der nächste Schritt erfolgen kann.',
            ],
            shift: { from: 'Welche Aktivität dauert am längsten?', to: 'Welche Voraussetzung hält den gemeinsamen nächsten Schritt zurück?' },
            image: {
              ...IMG.tradeCoordination,
              alt: 'Prozessgraph der parallelen Gewerke vor dem Baustart: Installation, Fremdleistung sowie Materialstränge für Rohre, Kabel und Anlagen',
              caption: 'Parallele Gewerke vor dem Baustart: Fremdleistung, Hausanschluss und Materialstränge laufen gleichzeitig.',
            },
            note: {
              title: 'Ursachen außerhalb des einzelnen Falls',
              text: 'Werden mehrere Anschlüsse zu einer gemeinsamen Tiefbaumaßnahme gebündelt, kann ein fertiger Anschluss auf einen anderen warten. In der isolierten Fallhistorie wäre das nur eine unerklärliche Liegezeit – erst die Beziehung zu den anderen Instanzen erklärt sie. Solche Cross-Instance-Abhängigkeiten sind ein starkes Argument für einen graphbasierten Analyseansatz.',
            },
          },
        ],

        levers: {
          heading: 'Wo die größten Zeithebel liegen',
          lead:
            'Der KI-Assistent Minerva fasst die Prozessbereiche zusammen und benennt die größten Zeithebel. Der Prozessmanager beginnt mit einer Fachfrage – statt zuerst View, Filter und Visualisierung wählen zu müssen.',
          rows: [
            {
              area: 'Vertrieb',
              statement: 'Hohe Überführung qualifizierter Leads in Aufträge',
              lever: 'Technische Kalkulation bis Angebot',
              value: '27 Tage',
            },
            {
              area: 'Gewerkekoordination',
              statement: 'Mehrere parallele Voraussetzungen bestimmen den Baustart',
              lever: 'Tiefbaugenehmigung bis Baustart',
              value: '77,8 Tage',
            },
            {
              area: 'Anschluss & Inbetriebnahme',
              statement: 'Stabiler Ablauf, aber lange Bau- und Abnahmephase',
              lever: 'Baudurchführung plus Wartezeit bis Abnahme',
              value: '69,2 Tage',
            },
            {
              area: 'Übergabeprotokolle',
              statement: 'Dokumentationsmarker vor Auftragseingang',
              lever: 'Zeitwirkung nicht messbar',
              value: '–',
            },
          ],
          image: {
            ...IMG.minervaSummary,
            alt: 'Minerva-Management-Summary zur Prozessanalyse Vertrieb, Bau und Inbetriebnahme mit Tabelle der Zeithebel und priorisiertem Maßnahmenplan',
            caption: 'Minerva fasst Prozessbereiche zusammen und identifiziert die größten Zeithebel.',
          },
        },

        measures: {
          heading: 'Vom Finding zur priorisierten Maßnahme',
          lead:
            'Ein Finding verbessert noch keinen Prozess. Im Impact Board werden Findings nach Wirkung, Umsetzungsaufwand und Ungewissheit bewertet – Process Excellence und Fachbereich entscheiden gemeinsam, welche Maßnahme sich wirtschaftlich und organisatorisch lohnt.',
          quadrants: [
            { name: 'Quick Wins', text: 'Hohe Wirkung, geringer Aufwand' },
            { name: 'Strategisch', text: 'Hohe Wirkung, höherer Aufwand' },
            { name: 'Low Priority', text: 'Geringe Wirkung, geringer Aufwand' },
            { name: 'Verschieben', text: 'Geringe Wirkung, hoher Aufwand' },
          ],
          costCategories: [
            'Wartezeit',
            'Ressourcenverschwendung',
            'SLA-Verletzung',
            'Kapitalbindung',
            'Entgangener Umsatz',
            'Compliance-Risiko',
            'Nacharbeit',
          ],
          items: [
            { measure: 'Genehmigungs- und Baustartsteuerung bündeln', benefit: 'Verkürzung des größten Engpasses von 77,8 Tagen' },
            { measure: 'Bauplanung mit verbindlichem Baustart-Freigabeprozess verbinden', benefit: 'Reduktion der 55,7 Tage nach Planungsende' },
            { measure: 'Technische Kalkulation und Angebotserstellung standardisieren', benefit: 'Verkürzung der 27 Tage im Vertrieb' },
            { measure: 'Übergabeprotokolle zeitlich und fachlich vollständig erfassen', benefit: 'Transparenz über Dokumentations- und Übergabeverzögerungen' },
            { measure: 'Bauabnahme frühzeitig vorbereiten', benefit: 'Reduktion der 27,8 Tage zwischen Bauende und Abnahmebeginn' },
            { measure: 'Rechnungs- und Lieferantenfreigaben analysieren', benefit: 'Weniger Wartezeit nach Lieferungen und weniger Rechnungskorrekturen' },
            { measure: 'Mehrfachbestellungen transparent machen', benefit: 'Reduktion vermeidbarer Beschaffungs- und Koordinationsschleifen' },
          ],
          image: {
            ...IMG.impactBoard,
            alt: 'Noreja Impact Board mit Impact-/Aufwand-Matrix: Findings des Fernwärmeanschlusses eingeordnet als Quick Wins, strategisch, Low Priority und verschieben',
            caption: 'Impact-/Aufwand-Matrix: Findings werden nach Wirkung und Umsetzungsaufwand priorisiert.',
          },
        },

        loop: {
          heading: 'Der Kreislauf: Insight → Action → Impact → Feedback',
          lead:
            'Der Verbesserungsprozess endet nicht bei der Umsetzung. Die Frage lautet nicht „Haben wir jetzt KI eingesetzt?“, sondern „Ist der Prozess dadurch schneller, stabiler oder qualitativ besser geworden?“',
          steps: [
            { step: 'Insight', text: 'Fehlermuster, Zeitreihe oder fehlende Voraussetzung erkennen' },
            { step: 'Action', text: 'Maßnahme ableiten, bewerten und priorisieren' },
            { step: 'Impact', text: 'Wirkung wirtschaftlich beziffern und umsetzen' },
            { step: 'Feedback', text: 'Wirkung erneut gegen die Prozessdaten messen' },
          ],
          questions: [
            'Hat sich die Durchlaufzeit tatsächlich verbessert?',
            'Ist ein Fehlermuster seltener geworden?',
            'Hat sich der betroffene Prozessabschnitt stabilisiert?',
            'Ist die erwartete Wirkung tatsächlich eingetreten?',
          ],
        },

        principlesHeading: 'Vier Prinzipien für die Analyse',
        principles: [
          { title: 'Granularität erhalten', text: 'Geschäftsobjekte und ihre Beziehungen werden nicht früh in einen flachen Eventlog aggregiert.' },
          { title: 'Komplexität fachlich reduzieren', text: 'Analysen beantworten konkrete Prozessfragen, ohne die zugrunde liegenden Informationen zu verlieren.' },
          { title: 'Ursachen statt nur Auffälligkeiten', text: 'Prozessverhalten wird gegen fachliche und kausale Abhängigkeiten bewertet.' },
          { title: 'Erkenntnisse operationalisieren', text: 'Findings werden zu Maßnahmen, wirtschaftlich bewertet und anschließend wieder gegen die Prozessdaten gemessen.' },
        ],

        faq: [
          {
            question: 'Was ist ein Lead-to-Activation-Prozess?',
            answer:
              'Lead-to-Activation ist der End-to-End-Prozess vom angelegten Lead bis zur aktiven Leistung beim Kunden. Im Fernwärmeanschluss reicht er von Lead-Qualifizierung, technischer Kalkulation, Angebot und Vertrag über die Koordination von Tiefbau, Material und Hausanschluss sowie Bau und Inbetriebnahme bis zu Übergabeprotokoll, Abrechnung und Lieferbeginn.',
          },
          {
            question: 'Warum ist der Fernwärmeanschluss für Process Mining besonders anspruchsvoll?',
            answer:
              'Weil der Prozess nach dem Auftrag in mehrere parallele Stränge verzweigt – Tiefbau beziehungsweise Fremdleistung, Materialbeschaffung, Hausanschluss und kaufmännische Voraussetzungen – mit unterschiedlichen Laufzeiten und Kardinalitäten. Ein Anschluss erzeugt mehrere Bestellungen, Lieferungen und Rechnungen, und gebündelte Tiefbaumaßnahmen schaffen Abhängigkeiten zwischen Fällen. Eine einzige Prozesskarte oder ein flacher Eventlog bildet das nicht ab.',
          },
          {
            question: 'Welche Engpässe zeigt die Analyse im Lead-to-Activation-Prozess?',
            answer:
              'Rund 13 % der Angebote gehen in die Nacharbeit (154 von 1.208), die Baudurchführung dauert im Winter rund 20 Tage länger, 121 Anschlüsse beginnen die Lieferung vor finalisiertem Übergabeprotokoll, und der Baustart hängt an mehreren Voraussetzungen – etwa fehlenden Genehmigungen in 119 Fällen. Der größte Zeithebel liegt zwischen Tiefbaugenehmigung und Baustart mit 77,8 Tagen.',
          },
          {
            question: 'Wie unterscheidet man einen Prozessfehler von einem Datenfehler?',
            answer:
              'Im Eventlog sehen beide gleich aus. Ein verspäteter Zeitstempel im ERP kann durch fehlende Konnektivität oder spätere Synchronisierung vor Ort entstehen, ohne dass der reale Prozess verspätet war. Erst die fachliche Bewertung gegen Objekte, Zustände und Abhängigkeiten zeigt, ob eine Prozess- oder eine Datenmaßnahme nötig ist.',
          },
          {
            question: 'Stammen die Kennzahlen von einem echten Energieversorger?',
            answer:
              'Nein. Die Kennzahlen stammen aus einem synthetischen Demonstrationsdatensatz. Sie veranschaulichen Analysewege und methodische Zusammenhänge und sind keine Produktivkennzahlen eines Kunden.',
          },
        ],

        caseHeading: 'Die vollständige Case-Beschreibung',
        caseText:
          'Event Knowledge Graph, Perspektiven, Fehlermuster, kausale Prozesslogik, Bündelung und der Weg vom Finding zur Verbesserungsinitiative – Schritt für Schritt im Noreja Help Center.',
        caseCta: 'Case im Help Center lesen',
      },

      en: {
        scenario: 'End-to-end process · District heating connection',
        metaTitle: 'Lead-to-Activation: Process Mining for District Heating | Noreja',
        metaDescription:
          'Lead-to-Activation from lead to start of supply: four process mining findings in district heating connections, from offer rework to trade coordination.',
        tagline:
          'From first customer interest to start of supply: how process intelligence exposes rework, seasonal construction times and compliance risks in district heating connections – and turns them into prioritised measures.',
        definition:
          'Lead-to-Activation is the end-to-end process from a newly created lead to an active service at the customer. For a district heating connection it covers sales and offer, the parallel coordination of civil works, materials and house connection, construction and commissioning, and finally the handover report, billing and start of supply. From the customer’s side it sounds simple – interest, offer, contract, construction, connection, heat. In reality it is one of the most complex processes in the energy sector.',
        demoNote:
          'Note: the figures shown come from a synthetic demonstration dataset. They illustrate analysis paths and methodological relationships and are not production figures of any customer.',

        keyFacts: [
          {
            value: '13%',
            label: 'Offers reworked',
            detail: '154 of 1,208 cases between offer preparation and sending',
          },
          {
            value: '+20 days',
            label: 'Construction in winter',
            detail: 'A recurring seasonal pattern from November to March',
          },
          {
            value: '121',
            label: 'Supply before handover',
            detail: 'connections start supply before the handover report is finalised; 45 skip it entirely',
          },
          {
            value: '119',
            label: 'Missing permits',
            detail: 'of 1,208 cases lack a timely official permit before construction starts',
          },
        ],

        phasesHeading: 'The process in four phases',
        phasesLead:
          'Even before the order, information sits in different systems and objects. After the order the flow branches into parallel strands that have to be joined again before construction, commissioning, billing and start of supply.',
        phases: [
          {
            title: 'Sales: from lead to order',
            summary:
              'A lead is created and qualified. Qualified leads get a technical calculation, on which the offer is prepared, sent and finally signed as a contract.',
            steps: [
              'Lead created',
              'Lead qualified',
              'Technical calculation completed',
              'Offer prepared',
              'Offer sent',
              'Contract signed',
              'Order received',
            ],
            objects: ['Lead', 'Calculation', 'Offer', 'Contract', 'Order'],
            question: 'How often does an offer go back for rework – and why?',
          },
          {
            title: 'Trade coordination: parallel strands up to construction start',
            summary:
              'After the order several strands run at once. They have different durations, objects and cardinalities – a single connection can create several purchase orders, deliveries and invoices.',
            strands: [
              {
                name: 'House connection & planning',
                steps: ['Order item for installation', 'WBS element', 'Work plan', 'Installation planning'],
              },
              {
                name: 'Subcontracting & civil works',
                steps: ['Order item for subcontractor', 'Subcontractor order', 'Official permit'],
              },
              {
                name: 'Materials: pipes, cables, equipment',
                steps: ['Ordered', 'Delivered', 'Invoice received', 'Payment'],
              },
            ],
            objects: ['Order item', 'WBS element', 'Purchase order', 'Delivery', 'Invoice', 'Permit'],
            question: 'Which prerequisite is holding back the shared next step – the start of construction?',
          },
          {
            title: 'Construction & commissioning',
            summary:
              'Construction only starts once all strands are joined. The end of construction is followed by acceptance and technical commissioning. When several connections are bundled into one civil-works job, the cases also depend on each other.',
            steps: ['Construction started', 'Construction completed', 'Acceptance', 'Commissioning'],
            objects: ['Construction job', 'Connection', 'Acceptance'],
            question: 'Which part of construction slows down, from when, by how much – and does it repeat?',
          },
          {
            title: 'Handover, billing & start of supply',
            summary:
              'The handover report has to reach certain states before supply starts. Commercial finalisation with billing runs in parallel.',
            steps: [
              'Handover report created',
              'Handover report in progress',
              'Handover report finalised',
              'Billing',
              'Start of supply',
            ],
            objects: ['Handover report', 'Invoice', 'Supply contract'],
            question: 'Were all prerequisites met at the moment supply started?',
          },
        ],
        objectsNote:
          'A business case is not the same as a single business object. What matters is that the analysis keeps objects and their relationships instead of aggregating them early into a flat event log – only then can every finding be traced back to the affected orders, purchase orders or reports.',

        findingsHeading: 'Four findings along the process',
        findingsLead:
          'The following patterns were uncovered with Noreja. Each answers a concrete business question – and moves it from “What happened?” to “Why did it happen and what follows from it?”.',
        findings: [
          {
            area: 'Sales',
            title: 'One offer in eight goes back for rework',
            metric: '154 / 1,208',
            metricLabel: 'reworks between “Offer prepared” and “Offer sent” (≈ 13%)',
            text: [
              'Instead of counting every repetition as a new process variant, it is interpreted as rework: a recurring error pattern that delays contract signature and ties up sales capacity.',
              'The same pattern shows up again later: in billing, about 106 of 1,089 cases show a later correction. Rework is therefore not an issue of one department but a cross-process theme.',
            ],
            shift: { from: 'Which variant is this?', to: 'Which error pattern is this, why does it occur and what is its impact?' },
            image: {
              ...IMG.salesRework,
              alt: 'Sales process graph for a district heating connection: loop from “Offer sent” back to “Offer prepared” highlighted as rework',
              caption: 'Rework in the offer process: loops between “Offer prepared” and “Offer sent”.',
            },
          },
          {
            area: 'Construction',
            title: 'Construction systematically slows down in winter',
            metric: '≈ 20 days',
            metricLabel: 'longer construction in the winter months',
            text: [
              'A long lead time in a single case says little. So the same activity is looked at across all process instances and turned into a time series: from November the duration of construction rises noticeably, stays high through the winter and drops again from April.',
              'The time series stays connected to the process structure and can be traced back to concrete periods, cases and objects.',
            ],
            shift: { from: 'Is the process slower in winter?', to: 'Which specific part slows down, from when, by how much – and does it repeat?' },
            image: {
              ...IMG.constructionSeasonality,
              alt: 'Time series of construction duration from start to end, May 2025 to May 2026, rising sharply from November',
              caption: 'Time series of construction (start → end): duration rises over the winter months.',
            },
          },
          {
            area: 'Compliance',
            title: 'Supply starts before the handover report is finalised',
            metric: '121 · 45',
            metricLabel: 'connections start supply before finalisation (≈ 11%) · finalisation skipped entirely (4.1%)',
            text: [
              'The handover report has to reach certain states before supply starts. The business question therefore matters more than the plain sequence of events.',
              'For field processes one distinction is crucial: a late timestamp in the ERP – caused by missing connectivity or later synchronisation – does not mean the real process was late. Process errors and data errors look the same in an event log but need completely different measures.',
            ],
            shift: { from: 'In which order did the events happen?', to: 'Were all prerequisites met when supply started?' },
            image: {
              ...IMG.handoverCompliance,
              alt: 'Handover report process graph: paths from “Handover Report created” and “in progress” straight to “Start Delivery”, bypassing “finalised”',
              caption: 'Compliance view of handover reports: not every connection reaches the expected states before supply starts.',
            },
          },
          {
            area: 'Trade coordination',
            title: 'Construction start depends on several prerequisites at once',
            metric: '393 · 119',
            metricLabel: 'units sourced from a second supplier · cases without a timely permit',
            text: [
              'No single activity decides when construction can start – several prerequisites have to be met together. 393 units had to be sourced from another supplier because the first could not deliver; 119 of 1,208 cases lack a timely official permit; and in some cases construction does not start despite completed technical work because a commercial prerequisite such as the customer’s down payment is missing.',
              'That is the core of causal process logic: not only knowing what happened, but which prerequisite is missing for the next step to happen.',
            ],
            shift: { from: 'Which activity takes longest?', to: 'Which prerequisite is holding back the shared next step?' },
            image: {
              ...IMG.tradeCoordination,
              alt: 'Process graph of parallel trades before construction start: installation, subcontracting and material strands for pipes, cables and equipment',
              caption: 'Parallel trades before construction start: subcontracting, house connection and material strands run at the same time.',
            },
            note: {
              title: 'Causes outside the individual case',
              text: 'When several connections are bundled into one civil-works job, a finished connection can wait for another. In the isolated case history this is just unexplained idle time – only the relationship to the other instances explains it. Cross-instance dependencies like these are a strong argument for a graph-based analysis approach.',
            },
          },
        ],

        levers: {
          heading: 'Where the biggest time levers are',
          lead:
            'The AI assistant Minerva summarises the process areas and names the biggest time levers. The process manager starts with a business question instead of first choosing a view, filter and visualisation.',
          rows: [
            {
              area: 'Sales',
              statement: 'High conversion of qualified leads into orders',
              lever: 'Technical calculation to offer',
              value: '27 days',
            },
            {
              area: 'Trade coordination',
              statement: 'Several parallel prerequisites decide construction start',
              lever: 'Civil-works permit to construction start',
              value: '77.8 days',
            },
            {
              area: 'Connection & commissioning',
              statement: 'Stable flow, but long construction and acceptance phase',
              lever: 'Construction plus wait until acceptance',
              value: '69.2 days',
            },
            {
              area: 'Handover reports',
              statement: 'Documentation marker before order receipt',
              lever: 'Time impact not measurable',
              value: '–',
            },
          ],
          image: {
            ...IMG.minervaSummary,
            alt: 'Minerva management summary of the sales, construction and commissioning analysis with a table of time levers and a prioritised action plan',
            caption: 'Minerva summarises process areas and identifies the biggest time levers.',
          },
        },

        measures: {
          heading: 'From finding to prioritised measure',
          lead:
            'A finding does not improve a process yet. In the Impact Board, findings are rated by impact, implementation effort and uncertainty – process excellence and the business decide together which measure pays off economically and organisationally.',
          quadrants: [
            { name: 'Quick wins', text: 'High impact, low effort' },
            { name: 'Strategic', text: 'High impact, higher effort' },
            { name: 'Low priority', text: 'Low impact, low effort' },
            { name: 'Postpone', text: 'Low impact, high effort' },
          ],
          costCategories: [
            'Waiting time',
            'Wasted resources',
            'SLA breach',
            'Tied-up capital',
            'Lost revenue',
            'Compliance risk',
            'Rework',
          ],
          items: [
            { measure: 'Bundle permit and construction-start management', benefit: 'Shorten the biggest bottleneck of 77.8 days' },
            { measure: 'Link construction planning to a binding start-approval process', benefit: 'Reduce the 55.7 days after planning ends' },
            { measure: 'Standardise technical calculation and offer preparation', benefit: 'Shorten the 27 days in sales' },
            { measure: 'Record handover reports completely, in time and content', benefit: 'Transparency on documentation and handover delays' },
            { measure: 'Prepare construction acceptance early', benefit: 'Reduce the 27.8 days between construction end and start of acceptance' },
            { measure: 'Analyse invoice and supplier approvals', benefit: 'Less waiting after deliveries and fewer invoice corrections' },
            { measure: 'Make multiple orders transparent', benefit: 'Fewer avoidable procurement and coordination loops' },
          ],
          image: {
            ...IMG.impactBoard,
            alt: 'Noreja Impact Board with an impact/effort matrix: district heating findings placed as quick wins, strategic, low priority and postpone',
            caption: 'Impact/effort matrix: findings are prioritised by impact and implementation effort.',
          },
        },

        loop: {
          heading: 'The loop: Insight → Action → Impact → Feedback',
          lead:
            'Improvement does not end with implementation. The question is not “Have we used AI now?” but “Has the process become faster, more stable or better in quality?”',
          steps: [
            { step: 'Insight', text: 'Spot the error pattern, time series or missing prerequisite' },
            { step: 'Action', text: 'Derive, rate and prioritise a measure' },
            { step: 'Impact', text: 'Quantify the economic effect and implement' },
            { step: 'Feedback', text: 'Measure the effect against the process data again' },
          ],
          questions: [
            'Has the lead time actually improved?',
            'Has an error pattern become less frequent?',
            'Has the affected process section stabilised?',
            'Did the expected effect actually materialise?',
          ],
        },

        principlesHeading: 'Four principles behind the analysis',
        principles: [
          { title: 'Keep granularity', text: 'Business objects and their relationships are not aggregated early into a flat event log.' },
          { title: 'Reduce complexity by business question', text: 'Analyses answer concrete process questions without losing the underlying information.' },
          { title: 'Causes, not just anomalies', text: 'Process behaviour is assessed against business and causal dependencies.' },
          { title: 'Operationalise insights', text: 'Findings become measures, are valued economically and then measured against the process data again.' },
        ],

        faq: [
          {
            question: 'What is a Lead-to-Activation process?',
            answer:
              'Lead-to-Activation is the end-to-end process from a newly created lead to an active service at the customer. For a district heating connection it runs from lead qualification, technical calculation, offer and contract through the coordination of civil works, materials and house connection, construction and commissioning, to the handover report, billing and start of supply.',
          },
          {
            question: 'Why is a district heating connection hard to analyse with process mining?',
            answer:
              'Because after the order the process branches into several parallel strands – civil works or subcontracting, material procurement, house connection and commercial prerequisites – with different durations and cardinalities. One connection creates several purchase orders, deliveries and invoices, and bundled civil-works jobs create dependencies between cases. A single process map or a flat event log cannot represent that.',
          },
          {
            question: 'Which bottlenecks does the analysis reveal in the Lead-to-Activation process?',
            answer:
              'About 13% of offers go back for rework (154 of 1,208), construction takes about 20 days longer in winter, 121 connections start supply before the handover report is finalised, and construction start depends on several prerequisites – such as missing permits in 119 cases. The biggest time lever lies between civil-works permit and construction start, at 77.8 days.',
          },
          {
            question: 'How do you tell a process error from a data error?',
            answer:
              'In the event log both look the same. A late ERP timestamp can come from missing connectivity or later synchronisation in the field without the real process being late. Only a business assessment against objects, states and dependencies shows whether a process measure or a data measure is needed.',
          },
          {
            question: 'Are the figures from a real energy supplier?',
            answer:
              'No. The figures come from a synthetic demonstration dataset. They illustrate analysis paths and methodological relationships and are not production figures of any customer.',
          },
        ],

        caseHeading: 'The full case description',
        caseText:
          'Event knowledge graph, perspectives, error patterns, causal process logic, bundling and the path from finding to improvement initiative – step by step in the Noreja Help Center (in German).',
        caseCta: 'Read the case in the Help Center',
      },
    },
  },
  {
    id: 'premium-to-tax',
    name: 'Premium-to-Tax',
    caseUrl: 'https://docs.noreja.com/de/article/premium-to-tax-p2t',
    dateModified: '2026-09-24',
    content: {
      de: {
        scenario: 'End-to-End-Prozess · Versicherungsteuer (IPT)',
        metaTitle: 'Premium-to-Tax: Process Mining in der Versicherungsteuer | Noreja',
        metaDescription:
          'Premium-to-Tax von der Prämie bis zur Steuerzahlung: sechs Abweichungen aus dem Process Mining der Versicherungsteuer, etwa übersprungene Kontrollen.',
        tagline:
          'Von der Versicherungsprämie bis zur bezahlten Steuererklärung: wie Process Intelligence übersprungene Kontrollen, falsche Reihenfolgen, Nacharbeit und offene Steuerpflichten in der Versicherungsteuer sichtbar macht.',
        definition:
          'Premium-to-Tax ist der End-to-End-Prozess von der steuerrelevanten Versicherungsprämientransaktion bis zur beglichenen Versicherungsteuer (Insurance Premium Tax, IPT). Jede Transaktion muss als steuerrelevant erkannt, der richtigen Jurisdiktion zugeordnet, korrekt berechnet, im Hauptbuch verbucht und abgestimmt werden, bevor sie in eine Steuererklärung eingeht, die geprüft, freigegeben, eingereicht und bezahlt wird. Aus der Vogelperspektive klingt das einfach – in der Realität durchläuft ein einzelner Fall operative Versicherungsdaten, Steuerermittlung, Buchhaltung, Abstimmung und Steuermeldung.',
        demoNote:
          'Hinweis: Der gezeigte Datensatz ist ein synthetischer Demonstrationsdatensatz mit bewusst eingebauten, realistischen Abweichungen. Die Kennzahlen veranschaulichen Analysewege und sind keine Produktivkennzahlen eines Kunden.',

        keyFacts: [
          {
            value: '11',
            label: 'Kernaktivitäten',
            detail: 'von der Prämientransaktion bis zur Steuerzahlung, jede gestützt durch ein eigenes Quellobjekt',
          },
          {
            value: '6',
            label: 'Abweichungsmuster',
            detail: 'Übersprung, falsche Reihenfolge, Nachbearbeitung und Abbruch – jeweils mit eigener Compliance-Frage',
          },
          {
            value: '≈ 5 %',
            label: 'Risikoort übersprungen',
            detail: 'Steuerermittlung ohne vorherige Bestimmung des Risikoorts – und damit der Jurisdiktion',
          },
          {
            value: '≈ 3 %',
            label: 'Einreichung vor Freigabe',
            detail: 'Steuererklärungen gehen an die Behörde, bevor die interne Kontrolle abgeschlossen ist',
          },
        ],

        phasesHeading: 'Der Prozess in vier Phasen',
        phasesLead:
          'Der vorgesehene Ablauf ist eine klare Abfolge aus elf Aktivitäten mit realistischen Wartezeiten dazwischen. Ein Fall ist erst abgeschlossen, wenn die Steuererklärung eingereicht und bezahlt ist – alles dazwischen ist ein Kontrollpunkt, den Process Mining sichtbar machen kann.',
        phases: [
          {
            title: 'Erfassung & Steuerermittlung: von der Prämie zum Steuerbetrag',
            summary:
              'Eine Prämientransaktion – Neu- oder Folgeprämie, Anpassung, Stornierung oder Erstattung – wird erfasst. Danach wird der Ort des versicherten Risikos bestimmt, die steuerliche Behandlung (Steuerart, Jurisdiktion, Steuercode, Satz) anhand zentral gepflegter Steuerregeln ermittelt und der Steuerbetrag berechnet. Zwischen den Schritten liegen typischerweise zwei bis vier Stunden.',
            steps: ['Prämientransaktion erfassen', 'Risikoort bestimmen', 'Steuerermittlung durchführen', 'Steuerbetrag berechnen'],
            objects: ['PREMIUM_TRANSACTION', 'RISK_LOCATION', 'TAX_DETERMINATION', 'TAX_RULE', 'TAX_CALCULATION'],
            question: 'Wurde vor der Steuerermittlung der Risikoort bestimmt – und damit die richtige Jurisdiktion?',
          },
          {
            title: 'Buchhaltung & Abstimmung: der zentrale Kontrollpunkt',
            summary:
              'Der Steuerbetrag wird mit Sachkonto, Buchungskreis und Belegreferenz im Hauptbuch verbucht. Anschließend wird die berechnete Steuer gegen die Buchung abgestimmt – Differenzen führen gegebenenfalls zu einer Steuerausnahme. Nach der Abstimmung vergehen typischerweise rund 24 Stunden bis zur Steuererklärung.',
            steps: ['Steuer im Hauptbuch verbuchen', 'Steuerbeträge abstimmen'],
            objects: ['GL_POSTING', 'TAX_RECONCILIATION', 'TAX_EXCEPTION'],
            question: 'Stimmen Berechnung und Buchung überein – und wie oft löst die Abstimmung eine Neuberechnung aus?',
          },
          {
            title: 'Steuererklärung & Freigabe: von der Transaktion zur Erklärung',
            summary:
              'Die Steuererklärung wird je Rechtsträger, Steuerart, Jurisdiktion und Meldezeitraum vorbereitet; einzelne Berechnungen werden ihr als Steuererklärungspositionen zugeordnet. Vor der externen Einreichung prüfen und geben Steuerexperten oder Führungskräfte die Erklärung frei – eine zentrale interne Compliance-Kontrolle.',
            steps: ['Steuererklärung vorbereiten', 'Steuererklärungsposition vorbereiten', 'Steuererklärung prüfen und freigeben'],
            objects: ['TAX_RETURN', 'TAX_RETURN_ITEM', 'TAX_APPROVAL', 'LEGAL_ENTITY', 'USER_ORG'],
            question: 'Erreicht jede abgestimmte Transaktion eine Erklärung – und wird diese vor der Einreichung freigegeben?',
          },
          {
            title: 'Einreichung & Zahlung: Meldepflicht und Zahlungspflicht',
            summary:
              'Nach der Freigabe wird die Erklärung mit Behördenreferenz und Bestätigung bei der zuständigen Steuerbehörde eingereicht. Der letzte Schritt ist die Zahlung der Steuerschuld; zwischen Einreichung und Zahlung liegen typischerweise rund 48 Stunden.',
            steps: ['Steuererklärung einreichen', 'Steuerzahlung ausführen'],
            objects: ['TAX_FILING', 'TAX_PAYMENT'],
            question: 'Wurde jede eingereichte Steuererklärung auch bezahlt?',
          },
        ],
        objectsNote:
          'Jedes Geschäftsobjekt trägt einen eigenen created_at-Zeitstempel; aus diesen Zeitstempeln wird der tatsächliche Ablauf rekonstruiert. Weil Objekte und Beziehungen im Event-Wissensgraphen erhalten bleiben, lässt sich jede Abweichung bis zur einzelnen Transaktion, Berechnung oder Erklärung zurückverfolgen.',

        contextObjects: {
          heading: 'Unterstützende Datenobjekte',
          lead:
            'Neben den operativen Aktivitäten liefert das Modell Kontextobjekte, die keine Pflichtschritte im Happy Path sind. Sie erlauben es, nicht nur zu fragen, was passiert ist – sondern wer beteiligt war, welche Regel galt und welche Ausnahme ausgelöst wurde.',
          items: [
            { name: 'POLICY', text: 'Der zugrunde liegende Versicherungsvertrag, der Transaktionen und Risikoinformationen mit dem Versicherungsgeschäft verknüpft.' },
            { name: 'LEGAL_ENTITY', text: 'Das meldende Unternehmen bzw. der Buchungskreis, verantwortlich für Transaktion und Steuererklärung.' },
            { name: 'TAX_RULE', text: 'Die bei der Ermittlung verwendeten Steuerregeln mit Jurisdiktion, Steuerart, Satz und Regelversion.' },
            { name: 'USER_ORG', text: 'Mitarbeitende, Rollen und Teams – für Verantwortlichkeiten, Ausnahmebehandlung und Freigaben.' },
            { name: 'TAX_EXCEPTION', text: 'Ausnahmen der Steuerverarbeitung, verknüpft mit fehlerhaften Berechnungen, Abstimmungsdifferenzen oder fehlenden Informationen.' },
          ],
        },

        findingsHeading: 'Sechs Abweichungen vom erwarteten Prozess',
        findingsLead:
          'Die interessanten Erkenntnisse liegen weniger im Happy Path als in den Abweichungen davon. Die zentrale Frage lautet: Wie läuft der Prozess tatsächlich ab im Vergleich zum erwarteten Prozess – und welche Abweichungen erzeugen Compliance- oder operative Risiken?',
        findings: [
          {
            area: 'Übersprung',
            title: 'Die Bestimmung des Risikoorts wird übersprungen',
            metric: '≈ 5 %',
            metricLabel: 'der Fälle gehen direkt von der Prämientransaktion zur Steuerermittlung',
            text: [
              'Erwartet ist Prämientransaktion → Risikoort → Steuerermittlung. In rund 5 % der Fälle fehlt der mittlere Schritt, und der Prozess springt direkt zur Steuerermittlung.',
              'Für die Versicherungsteuer kann der Ort des versicherten Risikos darüber entscheiden, welche Jurisdiktion die Steuer erheben darf. Fehlt er, drohen falsche Jurisdiktion, falscher Steuersatz, falsche steuerliche Behandlung – oder schlicht unzureichende Nachweise für die Steuerentscheidung.',
            ],
            shift: {
              from: 'Wurde die Steuer ermittelt?',
              to: 'Wie viele Transaktionen erhalten eine Steuerermittlung ohne vorherige Bestimmung des Risikoorts?',
            },
          },
          {
            area: 'Falsche Reihenfolge',
            title: 'Steuererklärungen werden vor der Freigabe eingereicht',
            metric: '≈ 3 %',
            metricLabel: 'der Erklärungen werden eingereicht, bevor sie geprüft und freigegeben sind',
            text: [
              'Beide Aktivitäten finden statt – aber in der falschen Reihenfolge: Die Erklärung geht an die Behörde, die Freigabe folgt erst danach.',
              'Die Freigabe ist eine wichtige interne Kontrolle. Eine Einreichung davor bedeutet, dass Informationen extern übermittelt werden, bevor die Prüfung abgeschlossen ist – mit dem Risiko nicht autorisierter oder fehlerhafter Erklärungen, zusätzlicher Korrekturen und Compliance-Feststellungen. Es reicht deshalb nicht zu prüfen, ob Aktivitäten stattgefunden haben: Auch die Reihenfolge ist entscheidend.',
            ],
            shift: {
              from: 'Wurde die Erklärung freigegeben?',
              to: 'Wurde sie freigegeben, bevor sie eingereicht wurde?',
            },
            image: {
              ...IMG.filingBeforeApproval,
              alt: 'Prozessgraph Steuererklärung: Pfad von „Prepare tax return item“ direkt zu „File tax return“ (150 Fälle, 3 %) und Rückpfeil von „File tax return“ zu „Review and approve tax return“',
              caption: 'Einreichung vor der Freigabe: ein Teil der Fälle springt von der Position direkt zu „File tax return“ und wird erst danach geprüft.',
            },
          },
          {
            area: 'Nachbearbeitung',
            title: 'Die Abstimmung löst eine erneute Steuerberechnung aus',
            metric: '≈ 2 %',
            metricLabel: 'der Fälle springen nach Buchung und Abstimmung zurück zur Steuerberechnung',
            text: [
              'Die Abstimmung findet ein Problem, und die Steuerberechnung wird erneut ausgeführt. Mögliche Ursachen: falscher Steuersatz, falsche Bemessungsgrundlage oder Jurisdiktion, eine Differenz zur Hauptbuchbuchung, eine veraltete Steuerregel oder unvollständige Quellinformationen.',
              'Das ist wahrscheinlich eine der wichtigsten operativen Ineffizienzen im Prozess: zusätzliche Bearbeitungszeit, manuelle Untersuchung, wiederholte Berechnungen, zusätzlicher Buchhaltungsaufwand und potenziell eine verzögerte Einreichung.',
            ],
            shift: {
              from: 'Ist die Steuer berechnet?',
              to: 'Welche Jurisdiktionen oder Steuerarten erzeugen die meiste Berechnungs-Nacharbeit – und wie viel Zeit kostet sie?',
            },
            image: {
              ...IMG.calculationRework,
              alt: 'Prozessgraph Steuerberechnung: Rückpfeil von „Post tax to general ledger“ zu „Calculate tax amount“ (19 Fälle, 2 %) vor „Reconcile tax amounts“',
              caption: 'Nacharbeit nach der Abstimmung: Rückläufer von der Hauptbuchbuchung zur erneuten Steuerberechnung.',
            },
          },
          {
            area: 'Nachbearbeitung',
            title: 'Erklärungen gehen während der Freigabe zur Korrektur zurück',
            metric: '≈ 5 %',
            metricLabel: 'der Erklärungen werden in der Prüfung zurückgegeben und erneut vorbereitet',
            text: [
              'Der Prüfer erkennt ein Problem mit dem Inhalt der Erklärung und gibt sie zur Korrektur zurück – etwa wegen fehlender oder fälschlich aufgenommener Transaktionen, falscher Beträge, falschem Meldezeitraum oder falscher Jurisdiktion.',
              'Späte Nachbearbeitung ist in der Regel teurer, als ein Problem früher zu erkennen, und sie schiebt den Prozess näher an die gesetzliche Einreichungsfrist.',
            ],
            shift: {
              from: 'Wurde die Erklärung freigegeben?',
              to: 'Welche Teams oder Jurisdiktionen erzeugen die höchsten Freigabe-Nachbearbeitungsraten – und wie viel Durchlaufzeit kostet das?',
            },
            image: {
              ...IMG.approvalRework,
              alt: 'Prozessgraph Freigabe: Schleife zwischen „Review and approve tax return“ und „File tax return“ mit rot markierten Rückläufern',
              caption: 'Freigabe-Nacharbeit: Erklärungen laufen aus der Prüfung zurück, bevor sie eingereicht werden können.',
            },
          },
          {
            area: 'Abbruch',
            title: 'Abgestimmte Transaktionen erreichen nie eine Steuererklärung',
            metric: '≈ 2 %',
            metricLabel: 'der Fälle enden direkt nach der Abstimmung',
            text: [
              'Die Transaktion wird verarbeitet und abgestimmt – danach wird keine Steuererklärung erstellt. Sie geht effektiv zwischen operativer Steuerverarbeitung und Steuermeldung verloren.',
              'Die möglichen Folgen: nicht gemeldete steuerpflichtige Transaktionen, unvollständige Erklärungen, zu niedrig ausgewiesene Steuerschulden und versäumte Meldepflichten. Ein klassischer unvollständiger Prozessfall.',
            ],
            shift: {
              from: 'Ist die Transaktion abgestimmt?',
              to: 'Welche abgestimmten Transaktionen erreichen nie die Erstellung der Steuererklärung?',
            },
            image: {
              ...IMG.stopAfterReconciliation,
              alt: 'Prozessgraph: Fälle enden nach „Reconcile tax amounts“, der Folgeschritt „Prepare tax return“ ist nur gestrichelt und wird nicht erreicht',
              caption: 'Abbruch nach der Abstimmung: der Schritt „Prepare tax return“ wird von diesen Fällen nie erreicht.',
            },
          },
          {
            area: 'Abbruch',
            title: 'Eingereicht, aber nie bezahlt',
            metric: '≈ 2 %',
            metricLabel: 'der Erklärungen enden nach der Einreichung ohne Steuerzahlung',
            text: [
              'Die Erklärung liegt bei der Behörde, doch der Prozess endet, bevor die Zahlung ausgeführt wird. Die Meldepflicht ist möglicherweise erfüllt, die finanzielle Verpflichtung bleibt offen.',
              'Das ist ein besonders wichtiges Compliance-Risiko: überfällige Steuerschulden, Zinsen, Strafzahlungen, Zahlungserinnerungen und zusätzliche manuelle Untersuchung. Daraus lässt sich eine sehr klare Kontrolle ableiten – eingereichte, aber nicht bezahlte Steuererklärungen.',
            ],
            shift: {
              from: 'Wurde eingereicht?',
              to: 'Welche eingereichten Steuererklärungen haben keine entsprechende Steuerzahlung?',
            },
            image: {
              ...IMG.filedNotPaid,
              alt: 'Prozessgraph: nach „File tax return“ führt nur ein gestrichelter Pfad zu „Execute tax payment“ und zum Prozessende – die Zahlung wird nicht erreicht',
              caption: 'Eingereicht, aber nicht bezahlt: nach „File tax return“ wird „Execute tax payment“ nicht mehr erreicht.',
            },
          },
        ],

        analysisQuestions: {
          heading: 'Fragen, die die Analyse beantwortet',
          lead: 'Der Datensatz erlaubt es, über die reine Visualisierung des Happy Path hinauszugehen.',
          items: [
            'Welcher Anteil der Fälle folgt dem erwarteten Prozess, und welche Varianten treten am häufigsten auf?',
            'Wo werden verpflichtende Aktivitäten übersprungen, und welche treten in der falschen Reihenfolge auf?',
            'Wie oft tritt Nachbearbeitung auf, und wie viel zusätzliche Durchlaufzeit erzeugt sie?',
            'Wo brechen Fälle vorzeitig ab?',
            'Welche Jurisdiktionen, Rechtsträger, Transaktionstypen oder Steuerarten haben die höchsten Abweichungsraten?',
            'Welche Fälle wurden ohne vorherige Freigabe eingereicht, und welche eingereichten Erklärungen wurden nicht bezahlt?',
            'Welche Transaktionen erreichten die Steuerermittlung ohne dokumentierte Bestimmung des Risikoorts?',
            'Wo liegen die größten Abstimmungsdifferenzen, und welche Prozessteile erzeugen die längsten Wartezeiten?',
          ],
        },

        principlesHeading: 'Von „Wurde eingereicht?“ zu „Wie sind wir dahin gekommen?“',
        principles: [
          {
            title: 'Compliance',
            text: 'Übersprungene Kontrollen, falsche Reihenfolgen, fehlende Freigaben und unvollständige Steuerpflichten identifizieren.',
          },
          {
            title: 'Effizienz',
            text: 'Nachbearbeitungsschleifen, Engpässe, unnötige Wiederholungen und lange Wartezeiten aufdecken.',
          },
          {
            title: 'Transparenz',
            text: 'Steuerverarbeitung auf Transaktionsebene, Buchhaltung, Meldung, Freigabe, Einreichung und Zahlung zu einer durchgängigen End-to-End-Sicht verbinden.',
          },
        ],

        faq: [
          {
            question: 'Was ist ein Premium-to-Tax-Prozess?',
            answer:
              'Premium-to-Tax ist der End-to-End-Prozess von der steuerrelevanten Versicherungsprämientransaktion bis zur bezahlten Versicherungsteuer. Er umfasst elf Kernaktivitäten: Prämientransaktion erfassen, Risikoort bestimmen, Steuerermittlung, Steuerberechnung, Hauptbuchbuchung, Abstimmung, Vorbereitung von Steuererklärung und Erklärungspositionen, Prüfung und Freigabe, Einreichung und Steuerzahlung.',
          },
          {
            question: 'Warum ist der Risikoort für die Versicherungsteuer so wichtig?',
            answer:
              'Der Ort des versicherten Risikos kann darüber entscheiden, welches Land bzw. welche Jurisdiktion das Recht hat, die Versicherungsteuer zu erheben. Wird er nicht bestimmt, können Jurisdiktion, Steuersatz und steuerliche Behandlung falsch sein – und es fehlt der Nachweis für die Steuerentscheidung.',
          },
          {
            question: 'Welche Abweichungen zeigt die Analyse im Premium-to-Tax-Prozess?',
            answer:
              'Sechs Muster: Die Bestimmung des Risikoorts wird übersprungen (ca. 5 %), Erklärungen werden vor der Freigabe eingereicht (ca. 3 %), die Abstimmung löst eine erneute Steuerberechnung aus (ca. 2 %), Erklärungen gehen in der Freigabe zur Korrektur zurück (ca. 5 %), abgestimmte Transaktionen erreichen nie eine Erklärung (ca. 2 %) und eingereichte Erklärungen werden nicht bezahlt (ca. 2 %).',
          },
          {
            question: 'Warum reicht es nicht zu prüfen, ob eine Steuererklärung eingereicht wurde?',
            answer:
              'Weil eine Einreichung nichts darüber aussagt, wie sie zustande kam. Process Mining zeigt, ob die Freigabe vor der Einreichung lag, ob Kontrollen wie die Risikoortbestimmung übersprungen wurden, wo Arbeit wiederholt werden musste und ob auf die Einreichung auch die Zahlung folgte.',
          },
          {
            question: 'Stammen die Kennzahlen von einem echten Versicherer?',
            answer:
              'Nein. Der Datensatz ist synthetisch und enthält bewusst eingebaute, realistische Abweichungen. Die Kennzahlen veranschaulichen Analysewege und sind keine Produktivkennzahlen eines Kunden.',
          },
        ],

        caseHeading: 'Die vollständige Case-Beschreibung',
        caseText:
          'Alle elf Prozessschritte mit Quelltabellen und typischen Wartezeiten, die unterstützenden Datenobjekte und die sechs Abweichungen im Detail – Schritt für Schritt im Noreja Help Center.',
        caseCta: 'Case im Help Center lesen',
      },

      en: {
        scenario: 'End-to-end process · Insurance premium tax (IPT)',
        metaTitle: 'Premium-to-Tax: Process Mining for Insurance Premium Tax | Noreja',
        metaDescription:
          'Premium-to-Tax from premium transaction to tax payment: six deviations from a process mining analysis of insurance premium tax, such as skipped controls.',
        tagline:
          'From the insurance premium to the paid tax return: how process intelligence exposes skipped controls, wrong sequences, rework and open tax obligations in insurance premium tax.',
        definition:
          'Premium-to-Tax is the end-to-end process from a tax-relevant insurance premium transaction to the settled insurance premium tax (IPT). Every transaction has to be recognised as taxable, assigned to the right jurisdiction, calculated correctly, posted to the general ledger and reconciled before it flows into a tax return that is reviewed, approved, filed and paid. From a bird’s-eye view it sounds simple – in reality a single case passes through operational insurance data, tax determination, accounting, reconciliation and tax reporting.',
        demoNote:
          'Note: the dataset shown is a synthetic demonstration dataset with deliberately built-in, realistic deviations. The figures illustrate analysis paths and are not production figures of any customer.',

        keyFacts: [
          {
            value: '11',
            label: 'Core activities',
            detail: 'from premium transaction to tax payment, each backed by its own source object',
          },
          {
            value: '6',
            label: 'Deviation patterns',
            detail: 'skips, wrong order, rework and abandonment – each with its own compliance question',
          },
          {
            value: '≈ 5%',
            label: 'Risk location skipped',
            detail: 'tax determination without prior determination of the risk location – and so the jurisdiction',
          },
          {
            value: '≈ 3%',
            label: 'Filed before approval',
            detail: 'tax returns reach the authority before the internal control is complete',
          },
        ],

        phasesHeading: 'The process in four phases',
        phasesLead:
          'The intended flow is a clear sequence of eleven activities with realistic waiting times in between. A case is only complete once the tax return has been filed and paid – everything in between is a control point that process mining can make visible.',
        phases: [
          {
            title: 'Capture & tax determination: from premium to tax amount',
            summary:
              'A premium transaction – new or renewal premium, adjustment, cancellation or refund – is captured. The location of the insured risk is then determined, the tax treatment (tax type, jurisdiction, tax code, rate) is derived from centrally maintained tax rules, and the tax amount is calculated. Two to four hours typically pass between steps.',
            steps: ['Capture premium transaction', 'Determine risk location', 'Perform tax determination', 'Calculate tax amount'],
            objects: ['PREMIUM_TRANSACTION', 'RISK_LOCATION', 'TAX_DETERMINATION', 'TAX_RULE', 'TAX_CALCULATION'],
            question: 'Was the risk location – and so the right jurisdiction – determined before the tax determination?',
          },
          {
            title: 'Accounting & reconciliation: the central control point',
            summary:
              'The tax amount is posted to the general ledger with GL account, company code and document reference. The calculated tax is then reconciled against the posting – differences may raise a tax exception. About 24 hours typically pass between reconciliation and the tax return.',
            steps: ['Post tax to general ledger', 'Reconcile tax amounts'],
            objects: ['GL_POSTING', 'TAX_RECONCILIATION', 'TAX_EXCEPTION'],
            question: 'Do calculation and posting match – and how often does reconciliation trigger a recalculation?',
          },
          {
            title: 'Tax return & approval: from transaction to return',
            summary:
              'The tax return is prepared per legal entity, tax type, jurisdiction and reporting period; individual calculations are assigned to it as tax return items. Before external filing, tax experts or managers review and approve the return – a key internal compliance control.',
            steps: ['Prepare tax return', 'Prepare tax return item', 'Review and approve tax return'],
            objects: ['TAX_RETURN', 'TAX_RETURN_ITEM', 'TAX_APPROVAL', 'LEGAL_ENTITY', 'USER_ORG'],
            question: 'Does every reconciled transaction reach a return – and is that return approved before filing?',
          },
          {
            title: 'Filing & payment: reporting and payment obligation',
            summary:
              'After approval the return is filed with the competent tax authority, with an authority reference and confirmation. The final step is paying the tax liability; about 48 hours typically pass between filing and payment.',
            steps: ['File tax return', 'Execute tax payment'],
            objects: ['TAX_FILING', 'TAX_PAYMENT'],
            question: 'Was every filed tax return actually paid?',
          },
        ],
        objectsNote:
          'Every business object carries its own created_at timestamp; these timestamps are used to reconstruct the actual flow. Because objects and relationships are kept in the event knowledge graph, every deviation can be traced back to the individual transaction, calculation or return.',

        contextObjects: {
          heading: 'Supporting data objects',
          lead:
            'Besides the operational activities, the model contains context objects that are not mandatory happy-path steps. They make it possible to ask not only what happened – but who was involved, which rule applied and which exception was raised.',
          items: [
            { name: 'POLICY', text: 'The underlying insurance contract that links transactions and risk information to the insurance business.' },
            { name: 'LEGAL_ENTITY', text: 'The reporting company or company code responsible for the transaction and the tax return.' },
            { name: 'TAX_RULE', text: 'The tax rules used in determination, with jurisdiction, tax type, rate and rule version.' },
            { name: 'USER_ORG', text: 'Employees, roles and teams – for responsibilities, exception handling and approvals.' },
            { name: 'TAX_EXCEPTION', text: 'Tax processing exceptions linked to faulty calculations, reconciliation differences or missing information.' },
          ],
        },

        findingsHeading: 'Six deviations from the expected process',
        findingsLead:
          'The interesting insights lie less in the happy path than in the deviations from it. The central question is: how does the process actually run compared to the expected one – and which deviations create compliance or operational risk?',
        findings: [
          {
            area: 'Skip',
            title: 'The risk location is never determined',
            metric: '≈ 5%',
            metricLabel: 'of cases go straight from the premium transaction to tax determination',
            text: [
              'The expected flow is premium transaction → risk location → tax determination. In about 5% of cases the middle step is missing and the process jumps straight to tax determination.',
              'For insurance premium tax, the location of the insured risk can decide which jurisdiction may levy the tax. Without it, the case risks the wrong jurisdiction, the wrong rate, the wrong tax treatment – or simply insufficient evidence for the tax decision.',
            ],
            shift: {
              from: 'Was the tax determined?',
              to: 'How many transactions get a tax determination without a prior risk-location determination?',
            },
          },
          {
            area: 'Wrong order',
            title: 'Tax returns are filed before approval',
            metric: '≈ 3%',
            metricLabel: 'of returns are filed before they are reviewed and approved',
            text: [
              'Both activities happen – but in the wrong order: the return goes to the authority and the approval only follows afterwards.',
              'Approval is an important internal control. Filing before it means information is sent externally before the review is complete – with the risk of unauthorised or incorrect returns, additional corrections and compliance findings. Checking whether activities happened is therefore not enough: the order matters too.',
            ],
            shift: {
              from: 'Was the return approved?',
              to: 'Was it approved before it was filed?',
            },
            image: {
              ...IMG.filingBeforeApproval,
              alt: 'Tax return process graph: path from “Prepare tax return item” straight to “File tax return” (150 cases, 3%) and a back arrow from “File tax return” to “Review and approve tax return”',
              caption: 'Filing before approval: some cases jump from the item straight to “File tax return” and are only reviewed afterwards.',
            },
          },
          {
            area: 'Rework',
            title: 'Reconciliation triggers a new tax calculation',
            metric: '≈ 2%',
            metricLabel: 'of cases jump back to tax calculation after posting and reconciliation',
            text: [
              'Reconciliation finds a problem and the tax calculation is run again. Possible causes: wrong tax rate, wrong tax base or jurisdiction, a difference to the GL posting, an outdated tax rule or incomplete source information.',
              'This is probably one of the most important operational inefficiencies in the process: extra processing time, manual investigation, repeated calculations, additional accounting effort and potentially a delayed filing.',
            ],
            shift: {
              from: 'Has the tax been calculated?',
              to: 'Which jurisdictions or tax types cause the most calculation rework – and how much time does it cost?',
            },
            image: {
              ...IMG.calculationRework,
              alt: 'Tax calculation process graph: back arrow from “Post tax to general ledger” to “Calculate tax amount” (19 cases, 2%) before “Reconcile tax amounts”',
              caption: 'Rework after reconciliation: loops from the GL posting back to a new tax calculation.',
            },
          },
          {
            area: 'Rework',
            title: 'Returns are sent back for correction during approval',
            metric: '≈ 5%',
            metricLabel: 'of returns are sent back in review and prepared again',
            text: [
              'The reviewer spots a problem with the content of the return and sends it back for correction – for example missing or wrongly included transactions, wrong amounts, the wrong reporting period or the wrong jurisdiction.',
              'Late rework is usually more expensive than catching a problem earlier, and it pushes the process closer to the statutory filing deadline.',
            ],
            shift: {
              from: 'Was the return approved?',
              to: 'Which teams or jurisdictions have the highest approval rework rates – and how much lead time does that cost?',
            },
            image: {
              ...IMG.approvalRework,
              alt: 'Approval process graph: loop between “Review and approve tax return” and “File tax return” with rework paths highlighted in red',
              caption: 'Approval rework: returns loop back out of review before they can be filed.',
            },
          },
          {
            area: 'Abandonment',
            title: 'Reconciled transactions never reach a tax return',
            metric: '≈ 2%',
            metricLabel: 'of cases end right after reconciliation',
            text: [
              'The transaction is processed and reconciled – but no tax return is created afterwards. It is effectively lost between operational tax processing and tax reporting.',
              'Possible consequences: unreported taxable transactions, incomplete returns, understated tax liabilities and missed reporting obligations. A classic incomplete process case.',
            ],
            shift: {
              from: 'Is the transaction reconciled?',
              to: 'Which reconciled transactions never reach the creation of a tax return?',
            },
            image: {
              ...IMG.stopAfterReconciliation,
              alt: 'Process graph: cases end after “Reconcile tax amounts”; the next step “Prepare tax return” is only dashed and never reached',
              caption: 'Abandonment after reconciliation: these cases never reach “Prepare tax return”.',
            },
          },
          {
            area: 'Abandonment',
            title: 'Filed, but never paid',
            metric: '≈ 2%',
            metricLabel: 'of returns end after filing without a tax payment',
            text: [
              'The return is with the authority, but the process ends before payment is executed. The reporting obligation may be met while the financial obligation stays open.',
              'This is a particularly important compliance risk: overdue tax liabilities, interest, penalties, payment reminders and extra manual investigation. It translates into a very clear control – filed but unpaid tax returns.',
            ],
            shift: {
              from: 'Was it filed?',
              to: 'Which filed tax returns have no matching tax payment?',
            },
            image: {
              ...IMG.filedNotPaid,
              alt: 'Process graph: after “File tax return” only a dashed path leads to “Execute tax payment” and the process end – payment is not reached',
              caption: 'Filed but not paid: after “File tax return”, “Execute tax payment” is never reached.',
            },
          },
        ],

        analysisQuestions: {
          heading: 'Questions the analysis answers',
          lead: 'The dataset lets the analysis go beyond simply visualising the happy path.',
          items: [
            'What share of cases follows the expected process, and which variants occur most often?',
            'Where are mandatory activities skipped, and which occur in the wrong order?',
            'How often does rework occur, and how much extra lead time does it create?',
            'Where do cases end prematurely?',
            'Which jurisdictions, legal entities, transaction types or tax types have the highest deviation rates?',
            'Which cases were filed without prior approval, and which filed returns were not paid?',
            'Which transactions reached tax determination without a documented risk-location determination?',
            'Where are the largest reconciliation differences, and which parts of the process cause the longest waits?',
          ],
        },

        principlesHeading: 'From “Was it filed?” to “How did we get there?”',
        principles: [
          {
            title: 'Compliance',
            text: 'Identify skipped controls, wrong sequences, missing approvals and incomplete tax obligations.',
          },
          {
            title: 'Efficiency',
            text: 'Uncover rework loops, bottlenecks, unnecessary repetitions and long waiting times.',
          },
          {
            title: 'Transparency',
            text: 'Connect transaction-level tax processing, accounting, reporting, approval, filing and payment into one end-to-end view.',
          },
        ],

        faq: [
          {
            question: 'What is a Premium-to-Tax process?',
            answer:
              'Premium-to-Tax is the end-to-end process from a tax-relevant insurance premium transaction to the paid insurance premium tax. It comprises eleven core activities: capture premium transaction, determine risk location, tax determination, tax calculation, GL posting, reconciliation, preparation of the tax return and return items, review and approval, filing and tax payment.',
          },
          {
            question: 'Why does the risk location matter so much for insurance premium tax?',
            answer:
              'The location of the insured risk can decide which country or jurisdiction has the right to levy insurance premium tax. If it is not determined, jurisdiction, tax rate and tax treatment may be wrong – and the evidence for the tax decision is missing.',
          },
          {
            question: 'Which deviations does the analysis reveal in the Premium-to-Tax process?',
            answer:
              'Six patterns: the risk-location determination is skipped (about 5%), returns are filed before approval (about 3%), reconciliation triggers a new tax calculation (about 2%), returns are sent back for correction during approval (about 5%), reconciled transactions never reach a return (about 2%) and filed returns are not paid (about 2%).',
          },
          {
            question: 'Why is it not enough to check whether a tax return was filed?',
            answer:
              'Because a filing says nothing about how it came about. Process mining shows whether approval came before filing, whether controls such as the risk-location determination were skipped, where work had to be repeated and whether the filing was actually followed by payment.',
          },
          {
            question: 'Are the figures from a real insurer?',
            answer:
              'No. The dataset is synthetic and contains deliberately built-in, realistic deviations. The figures illustrate analysis paths and are not production figures of any customer.',
          },
        ],

        caseHeading: 'The full case description',
        caseText:
          'All eleven process steps with source tables and typical waiting times, the supporting data objects and the six deviations in detail – step by step in the Noreja Help Center (in German).',
        caseCta: 'Read the case in the Help Center',
      },
    },
  },
  {
    id: 'purchase-to-pay',
    name: 'Purchase-to-Pay',
    caseUrl: 'https://docs.noreja.com/de/article/purchase-to-pay-einkauf-im-sondermaschinenbau',
    dateModified: '2026-09-24',
    content: {
      de: {
        scenario: 'End-to-End-Prozess · Einkauf im Sondermaschinenbau',
        metaTitle: 'Purchase-to-Pay Prozess: Causal Process Mining im Einkauf | Noreja',
        metaDescription:
          'Purchase-to-Pay vom Bedarf bis zur Zahlung: fünf Findings aus Causal Process Mining im Sondermaschinenbau, von Maverick Buying bis Skontoverlust.',
        tagline:
          'Vom internen Bedarf bis zur Zahlung: wie Causal Process Mining Freigabeumgehungen, Nacharbeit, Kapazitätsabhängigkeiten und Lieferantenperformance im Purchase-to-Pay-Prozess sichtbar und erklärbar macht.',
        definition:
          'Purchase-to-Pay (P2P) beschreibt den End-to-End-Prozess vom entstehenden Beschaffungsbedarf bis zur Bezahlung einer Rechnung. Im Sondermaschinenbau umfasst er Bestellanforderung und Freigabe, Bestellung und Bestellpositionen, die physische oder digitale Bereitstellung, Wareneingang und Prüfung sowie Rechnung, Freigabe und Zahlung. Auf einer Prozessfolie wirkt das linear – in den operativen Daten ist P2P ein Netz aus verbundenen Geschäftsobjekten. Noreja übernimmt diese Daten granular in den Event Knowledge Graph und leitet erst für eine konkrete Fachfrage die passende Prozessperspektive ab.',
        demoNote:
          'Hinweis: Alle Kennzahlen stammen aus einem synthetischen Demonstrationsdatensatz. Sie veranschaulichen Analysewege, fachliche Zusammenhänge und Methoden von Causal Process Mining und sind keine Produktivkennzahlen eines Kunden.',
        definitionImage: {
          ...IMG.eventKnowledgeGraph,
          alt: 'Event Knowledge Graph des Purchase-to-Pay-Prozesses: Bestellanforderung, Freigaben A und B, Bestellung, Bestellpositionen für Hardware und Software, Wareneingang, Prüfung, Rechnung, Rechnungslauf und Zahlung als verbundene Objekte',
          caption: 'Event Knowledge Graph des Purchase-to-Pay-Prozesses: Geschäftsobjekte und ihre Beziehungen bleiben erhalten.',
        },

        keyFacts: [
          {
            value: '1.145',
            label: 'Maverick Buying',
            detail: '26,3 % der freigabepflichtigen Bestellanforderungen umgehen den vorgesehenen Freigabepfad',
          },
          {
            value: '647',
            label: 'Rechnungsnacharbeit',
            detail: 'Fälle in zwei sichtbaren Wiederholungsschleifen mit 554 und 93 Fällen',
          },
          {
            value: '92',
            label: 'Prüfkapazität überschritten',
            detail: '1,62 % von 5.670 Wareneingangsprüfungen',
          },
          {
            value: '2.209',
            label: 'Zahlungen nach Skontofrist',
            detail: 'gegenüber 2.717 Zahlungen innerhalb der Skontofrist',
          },
          {
            value: '≈ 1,02 Mio. €',
            label: 'Modellierter Skontoverlust',
            detail: 'perspektivweiter Demonstrationswert über alle Zahlungen außerhalb der Skontofrist',
          },
          {
            value: '3',
            label: 'Auffällige Lieferantengruppen',
            detail: 'rund 14 bis 15,5 Tage statt überwiegend rund 5,5 bis 6,2 Tage bei den übrigen Lieferanten',
          },
        ],

        phasesHeading: 'Der Prozess in vier Phasen',
        phasesLead:
          'Die End-to-End-Perspektive verbindet die für die Fachfrage relevanten Teile des gemeinsamen Prozesswissens. Sie reduziert die Komplexität für den Prozessmanager, ohne die zugrunde liegenden Objektbeziehungen zu verlieren.',
        phasesImage: {
          ...IMG.endToEndPerspective,
          alt: 'End-to-End-Perspektive des Purchase-to-Pay-Prozesses von der Bestellanforderung mit und ohne Freigabe über Bestellung, Wareneingang und Prüfung bis zu Rechnung und Zahlung innerhalb bzw. außerhalb der Skontofrist',
          caption: 'End-to-End-Perspektive des Purchase-to-Pay-Prozesses.',
        },
        phases: [
          {
            title: 'Bedarf & Freigabe',
            summary:
              'Eine Bestellanforderung wird angelegt. Abhängig von Wert und Beschaffungskontext läuft sie direkt weiter oder durchläuft einen mehrstufigen Freigabepfad. Erst danach wird die Bestellung erzeugt.',
            steps: ['Bestellanforderung erstellt', 'Freigabebedarf bestimmen', 'Freigabe A', 'Freigabe B', 'Bestellung erstellt'],
            objects: ['Bestellanforderung', 'Freigabe A', 'Freigabe B', 'Bestellung', 'Anforderer', 'Kostenstelle'],
            question: 'Werden die für diesen konkreten Bedarf vorgesehenen Freigaben tatsächlich durchlaufen?',
          },
          {
            title: 'Bestellung & Erfüllungsweg',
            summary:
              'Nach der Bestellung entstehen Bestellpositionen. Je nach Produktgruppe unterscheiden sich die weiteren Wege: Physische Beschaffung benötigt Lieferung und Wareneingang, Software kann über eine Bereitstellung geführt werden.',
            strands: [
              { name: 'Physische Ware', steps: ['Bestellposition angelegt (HW)', 'Lieferung', 'Wareneingang', 'Wareneingangsprüfung'] },
              { name: 'Software', steps: ['Bestellposition angelegt (SW)', 'Software-Bereitstellung'] },
            ],
            objects: ['Bestellung', 'Bestellposition', 'Material', 'Lieferant', 'Vertrag', 'Lieferung', 'Software-Bereitstellung'],
            question: 'Welcher Beschaffungsweg ist für die jeweilige Position fachlich vorgesehen – und wo entstehen Unterschiede in Laufzeit oder Verhalten?',
            image: {
              ...IMG.fulfilmentPaths,
              alt: 'Prozessgraph mit physischem Pfad über Wareneingang, geplante und gebündelte Prüfung sowie Software-Pfad über Software-Bereitstellung, die beide in die Rechnungserfassung münden',
              caption: 'Physischer Pfad und Software-Pfad bis zur Rechnung.',
            },
          },
          {
            title: 'Wareneingang & Prüfung',
            summary:
              'Physische Waren werden nach dem Eingang geprüft. Dabei arbeitet nicht jeder Vorgang für sich: Viele Wareneingänge teilen sich gemeinsame Prüfressourcen und werden in gebündelten Prüfläufen verarbeitet.',
            steps: ['Wareneingang eingegangen', 'Wareneingangsprüfung geplant', 'Prüfung gebündelt durchgeführt'],
            objects: ['Wareneingang', 'Wareneingangsprüfung', 'Prüfplatz', 'Prüf-Batch'],
            question: 'Wartet ein Vorgang wegen seines eigenen Ablaufs – oder weil mehrere Vorgänge dieselbe Ressource und denselben Prüflauf teilen?',
          },
          {
            title: 'Rechnung, Freigabe & Zahlung',
            summary:
              'Nach Erfüllung der Bestellung wird die Rechnung erfasst, freigegeben und im Rechnungslauf verarbeitet. Fachliche Abweichungen können eine manuelle Klärung oder Nachbearbeitung auslösen. Für die Zahlungssteuerung ist außerdem relevant, ob die Zahlung innerhalb der Skontofrist erfolgt.',
            steps: ['Rechnung erfasst', 'Rechnung freigegeben', 'Rechnungslauf durchgeführt', 'Zahlung ausgeführt'],
            objects: ['Rechnung', 'Rechnungsfreigabe', 'Rechnungslauf', 'Zahlung', 'Lieferantenklärung', 'Skontofrist'],
            question: 'Welche Prozessbedingungen erzeugen Nacharbeit, Wartezeit oder einen messbaren finanziellen Effekt?',
          },
        ],
        objectsNote:
          'Eine Bestellanforderung kann unterschiedliche Freigabelogiken auslösen, eine Bestellung mehrere Positionen enthalten, mehrere Wareneingänge teilen sich Prüfkapazitäten, und Rechnungen stehen in Beziehung zu Bestellung, Wareneingang, Konditionen und Zahlung. Genau diese Beziehungen bleiben im Event Knowledge Graph erhalten.',

        findingsHeading: 'Fünf Findings entlang des Purchase-to-Pay-Prozesses',
        findingsLead:
          'Die Findings beantworten unterschiedliche Fachfragen. Entscheidend ist nicht nur, was auffällig ist, sondern warum es passiert, welche Bedingungen dahinterstehen und welcher Hebel sich daraus ableiten lässt.',
        findings: [
          {
            area: 'Compliance',
            title: 'Der schnellste Pfad ist der falsche',
            metric: '1.145',
            metricLabel: 'freigabepflichtige Bestellanforderungen führen direkt zur Bestellung (26,3 %)',
            text: [
              'Nicht jedes Prozessproblem zeigt sich als Verzögerung. Im Einkauf kann ein Vorgang sogar besonders schnell sein, weil notwendige Kontrollschritte fehlen. Der Analyzer interpretiert den direkten Übergang deshalb nicht als zusätzliche Prozessvariante, sondern klassifiziert ihn fachlich als Ignorieren eines vorgesehenen Freigabepfads.',
              'Der Direktpfad benötigt im Mittel nur rund 15 Minuten bis zur Bestellung, der reguläre Weg über die Freigaben mehrere Stunden. Genau darin liegt der Konflikt: Was aus Performance-Sicht attraktiv wirkt, ist aus Governance- und Compliance-Sicht problematisch.',
            ],
            shift: {
              from: 'Welche Variante ist besonders schnell?',
              to: 'Welche fachlich notwendige Kontrolle fehlt – und bei welchen Geschäftsobjekten konzentriert sich das Verhalten?',
            },
            image: {
              ...IMG.maverickBuying,
              alt: 'Prozessgraph Bestellanforderung: roter Direktpfad von der Bestellanforderung mit Freigabepflicht zur Bestellung (1.145 Fälle, 26 %, rund 15 Minuten) an Bestellfreigabe A und B vorbei',
              caption: 'Maverick Buying als Fehlermuster „Ignorieren“: der Direktpfad umgeht Bestellfreigabe A und B.',
            },
            deepDive: {
              title: 'Von 1.145 Fällen zu einer konkreten Ursachenhypothese',
              text: [
                'Im nächsten Schritt werden die betroffenen Geschäftsobjekte nach gemeinsamen Merkmalen untersucht. Von den 1.145 Fällen entfallen 597 auf den Anforderer Kaya und 515 auf Braun – zusammen rund 97 % der sichtbaren Maverick-Buying-Fälle. Die Kostenstellen sind dagegen wesentlich gleichmäßiger verteilt.',
                'Aus einem abstrakten Compliance-Finding wird so eine konkrete organisatorische Hypothese: Warum konzentriert sich die Freigabeumgehung auf diese Anforderergruppe? Mögliche Erklärungen – Berechtigungen, Zeitdruck, lokale Arbeitsweisen oder nicht dokumentierte Sonderregeln – müssen fachlich geprüft werden. Die Analyse grenzt die relevante Population ein, ohne den organisatorischen Grund zu erfinden.',
              ],
              images: [
                {
                  ...IMG.maverickAttributes,
                  alt: 'Attributverteilung der 1.145 Maverick-Buying-Fälle: Anforderer Kaya 52,14 % und Braun 44,98 %, Kostenstellen KS-100 bis KS-400 nahezu gleich verteilt',
                  caption: 'Attributverteilung der Maverick-Buying-Fälle: zwei Anforderer, gleichmäßig verteilte Kostenstellen.',
                },
              ],
            },
            note: {
              title: 'Geschwindigkeit ist nur eine Dimension',
              text: 'Der schnellste Prozesspfad ist nicht automatisch der beste Prozesspfad. Ein schneller Ablauf kann fachlich schlechter sein als ein langsamerer, aber regelkonformer.',
            },
          },
          {
            area: 'Rechnungsbearbeitung',
            title: 'Nacharbeit ist ein Symptom, Kontext liefert die Erklärung',
            metric: '647',
            metricLabel: 'Fälle in zwei sichtbaren Wiederholungsschleifen (554 und 93 Fälle)',
            text: [
              'Lange Rechnungsdurchlaufzeiten können durch Wartezeit, Freigabe, Klärung oder echte Nacharbeit entstehen. Deshalb wird nicht nur die Dauer gemessen, sondern das beobachtete Verhalten als Fehlermuster klassifiziert: Zwei Nachbearbeitungsschleifen umfassen 554 beziehungsweise 93 Fälle.',
              'Die Aussage „Rechnungen werden nachbearbeitet“ reicht für eine Verbesserung aber noch nicht aus. Entscheidend ist, warum eine manuelle Klärung notwendig wird.',
            ],
            shift: {
              from: 'Wo ist die Durchlaufzeit lang?',
              to: 'Welche fachliche Inkonsistenz erzeugt die Nacharbeit – und welche Informationen außerhalb der operativen Prozessdaten erklären sie?',
            },
            image: {
              ...IMG.invoiceRework,
              alt: 'Prozessgraph Rechnungsbearbeitung mit aktivem Fehlermuster „Nachbearbeitung“: rote Schleifen von der Rechnungserfassung über die manuelle Klärung (554 Fälle) und vom Rechnungslauf zurück (93 Fälle)',
              caption: 'Nachbearbeitung in der Rechnungsbearbeitung: zwei sichtbare Wiederholungsschleifen.',
            },
            deepDive: {
              title: 'Prozessdaten plus Fachkontext',
              text: [
                'In der Demo wurden zusätzliche Informationen aus einem IT-/Support-Ticketsystem in Noreja Context eingebunden. Minerva verbindet die betroffenen Rechnungen über ihre Rechnungs-ID mit diesem Kontext. Sichtbar werden konkrete Klärungsgründe: Abweichung zwischen Rechnung und Bestellung, unklare Rechnungspositionen und Preisabweichung zu hinterlegten Konditionen.',
                'Die Aussage verändert sich damit zu: „Diese fachlichen Gründe lösen die Nacharbeit aus.“ Das ist für die Maßnahmenableitung entscheidend – Mengen- oder Bestellabweichungen verlangen andere Gegenmaßnahmen als unklare Rechnungspositionen oder falsche Konditionsdaten.',
              ],
              images: [
                {
                  ...IMG.invoiceTicketContext,
                  alt: 'Minerva-Antwort neben dem Prozessgraphen: Tabelle mit den Rechnungs-IDs 1669, 1945 und 2644 und ihren Klärungsgründen – Abweichung zur Bestellung, unklare Positionen, Preisabweichung',
                  caption: 'Minerva verbindet Rechnungsnacharbeit mit Kontext aus dem Ticketsystem.',
                },
              ],
            },
          },
          {
            area: 'Shared Capacity',
            title: 'Wenn mehrere Vorgänge dieselbe Ressource teilen',
            metric: '92',
            metricLabel: 'Wareneingangsprüfungen mit überschrittener Prüfkapazität (1,62 % von 5.670)',
            text: [
              'Wareneingangsprüfungen sind nicht nur isolierte Schritte einer einzelnen Bestellung. Mehrere Prüfungen können demselben Prüflauf zugeordnet sein und teilen sich die verfügbaren Ressourcen. Ein Vorgang kann fachlich korrekt sein und trotzdem warten, weil andere Vorgänge denselben Prüfslot beanspruchen.',
              'Die Zeitperspektive macht diese Logik sichtbar: Während Bestellungen und Wareneingänge über die Zeit verteilt entstehen, konzentrieren sich die gebündelt durchgeführten Prüfungen auf wiederkehrende Zeitpunkte.',
            ],
            shift: {
              from: 'Die Prüfung ist langsam.',
              to: 'Welche gemeinsame Ressource hält diese konkreten Vorgänge zurück – und unter welchen Bedingungen entsteht der Rückstau?',
            },
            image: {
              ...IMG.inspectionBatches,
              alt: 'Prozessgraph von „Wareneingangsprüfung geplant“ zu „Prüfung gebündelt durchgeführt“ mit Zeitachse',
              caption: 'Geplante Wareneingangsprüfungen und gemeinsame Prüf-Batches.',
            },
            extraImages: [
              {
                ...IMG.inspectionTimePattern,
                alt: 'Punktdiagramm über die Zeit: Bestellungen verteilt, gebündelt durchgeführte Prüfungen konzentriert auf wiederkehrende Zeitpunkte',
                caption: 'Zeitmuster der gebündelten Wareneingangsprüfung.',
              },
            ],
            deepDive: {
              title: 'Kapazitätsüberschreitung gezielt isolieren',
              text: [
                'Im synthetischen Lauf lassen sich 92 Wareneingangsprüfungen identifizieren, bei denen die verfügbare Prüfkapazität zum vorgesehenen Zeitpunkt überschritten war. Aus dem allgemeinen Zeitmuster wird so ein konkretes operatives Finding: Die Wartezeit ist mit einer dokumentierten Prozessbedingung verknüpft – die gemeinsam genutzte Kapazität reichte für diese Vorgänge nicht aus.',
              ],
              questions: [
                'Sind die Prüfintervalle passend dimensioniert?',
                'Müssen bestimmte Warengruppen priorisiert werden?',
                'Ist zusätzliche Kapazität sinnvoll?',
                'Können Prüfregeln differenziert werden?',
                'Welche Objekte verursachen wiederkehrend den Backlog?',
              ],
            },
            note: {
              title: 'Ursachen außerhalb des einzelnen Falls',
              text: 'Nicht jede Ursache eines Prozessproblems liegt innerhalb derselben Prozessinstanz. In der isolierten Fallhistorie ist kein Fehler erkennbar – erst die gemeinsam genutzte Ressource erklärt die Wartezeit.',
            },
          },
          {
            area: 'Zahlung',
            title: 'Vom sichtbaren Zusammenhang zur geprüften Wirkung',
            metric: '2.209',
            metricLabel: 'Zahlungen außerhalb der Skontofrist (gegenüber 2.717 innerhalb) · modellierter Skontoverlust rund 1,02 Mio. €',
            text: [
              'Im End-to-End-Prozess ist sichtbar, ob Zahlungen innerhalb oder außerhalb der Skontofrist erfolgen. Der Skontoverlust wird als eigenes Zahlungsattribut bis auf Euro-Ebene quantifiziert; für die 2.209 Zahlungen außerhalb der Frist ergibt sich ein modellierter Gesamtwert von rund 1,02 Mio. €.',
              'Damit entsteht eine wirtschaftlich relevante Frage: Welche Prozessbedingungen tragen tatsächlich dazu bei, dass die Skontofrist verfehlt wird?',
            ],
            shift: {
              from: 'Wo sehen wir gleichzeitig Wartezeit und Kosten?',
              to: 'Welche veränderbare Bedingung erklärt den wirtschaftlichen Effekt tatsächlich?',
            },
            image: {
              ...IMG.cashDiscountPayments,
              alt: 'Prozessgraph ab dem Rechnungslauf: Verzweigung in „Zahlung außerhalb Skontofrist“ (2.209) und „Zahlung innerhalb Skontofrist“ (2.717)',
              caption: 'Zahlungen innerhalb und außerhalb der Skontofrist.',
            },
            extraImages: [
              {
                ...IMG.cashDiscountLoss,
                alt: 'Attributauswertung skonto_verlust_eur über 2.209 Zahlungen mit Verteilung und Summe von 1.022.005,75 €',
                caption: 'Modellierter Skontoverlust als Zahlungsattribut: Summe 1.022.005,75 € im Demodatensatz.',
              },
            ],
            deepDive: {
              title: 'Kausalität bedeutet auch, Hypothesen zu schärfen',
              text: [
                'Eine plausible erste Hypothese: Der Rückstau in der Wareneingangsprüfung verzögert spätere Zahlungen. Noreja verfolgt deshalb die tatsächlich kapazitätsüberschrittenen Prüfungen entlang ihrer Beziehungen bis zur Zahlung.',
                'Die Analyse trennt dabei zwei Dinge, die in einer reinen End-to-End-Sicht leicht verwechselt werden: Ein operativer Engpass kann real sein, ohne automatisch der alleinige Treiber eines später sichtbaren finanziellen Effekts zu sein. Der Prüfstau bleibt ein relevantes operatives Finding; für den Skontoverlust müssen zusätzlich Rechnungslauf, Zahlungssteuerung, fachliche Klärungen und weitere Bedingungen betrachtet werden.',
              ],
              images: [
                {
                  ...IMG.capacityToPayment,
                  alt: 'Prozessgraph der kapazitätsüberschrittenen Prüfungen: von „Prüfung gebündelt durchgeführt“ über Rechnungserfassung, Freigabe und Rechnungslauf bis „Zahlung außerhalb Skontofrist“',
                  caption: 'Kapazitätsüberschrittene Prüfungen, verfolgt bis zur Zahlung.',
                },
              ],
            },
            note: {
              title: 'Keine vorschnelle Root Cause',
              text: 'Causal Process Mining prüft Ursachenhypothesen entlang derselben betroffenen Geschäftsobjekte – statt zeitliche Nähe mit Ursache gleichzusetzen.',
            },
          },
          {
            area: 'Lieferantenperformance',
            title: 'Derselbe Standardprozess, andere Laufzeit',
            metric: '≈ 2×',
            metricLabel: 'so lange bei drei Lieferantengruppen: rund 14 bis 15,5 Tage statt überwiegend 5,5 bis 6,2 Tage',
            text: [
              'Nicht jede Verzögerung entsteht im eigenen Prozess. Die Lieferantenanalyse vergleicht dieselbe Beschaffungslogik entlang der verbundenen Lieferantenobjekte. Die zusätzliche Zeit konzentriert sich vor allem auf den Übergang Bestellung erstellt → Wareneingang eingegangen.',
              'Gleichzeitig folgen die langsamen Lieferanten überwiegend dem normalen Prozesspfad, und auch eine außergewöhnlich hohe Nacharbeitsrate erklärt ihre längere Dauer nicht. Ein interner Workflow-Umbau adressiert keine externe Lieferverzögerung – stattdessen rücken Lieferzeiten, Disposition, Vereinbarungen und Lieferantensteuerung in den Fokus.',
            ],
            shift: {
              from: 'Warum ist unser P2P-Prozess langsam?',
              to: 'Warum benötigt derselbe Standardprozess bei bestimmten Lieferanten deutlich länger?',
            },
            image: {
              ...IMG.supplierPerformance,
              alt: 'Lieferantenanalyse: Prozessgraph Bestellung erstellt → Wareneingang eingegangen neben einer Minerva-Auswertung mit drei Lieferanten bei rund 14 bis 15 Tagen Durchlaufzeit',
              caption: 'Analyse der Lieferantenperformance: die Verzögerung liegt zwischen Bestellung und Wareneingang.',
            },
          },
        ],

        causeModel: {
          heading: 'Von einzelnen Findings zu einem Ursachenbild',
          lead:
            'Die Findings gehören zum selben End-to-End-Prozess, haben aber unterschiedliche Wirkmechanismen. Minerva führt die Ergebnisse aus den verschiedenen Perspektiven zusammen – nicht, um eine universelle „Root Cause“ zu konstruieren, sondern um die Ursache-Wirkungs-Mechanismen sauber zu trennen.',
          rows: [
            { area: 'Freigabe', observation: '1.145 Maverick-Buying-Fälle', question: 'Warum konzentriert sich die Umgehung auf bestimmte Anforderer?' },
            { area: 'Rechnung', observation: '647 sichtbare Rework-Fälle', question: 'Welche fachlichen Klärungsgründe wiederholen sich?' },
            { area: 'Wareneingangsprüfung', observation: '92 Kapazitätsüberschreitungen', question: 'Welche gemeinsame Ressource erzeugt den Backlog?' },
            { area: 'Zahlung', observation: '2.209 Zahlungen außerhalb Skontofrist', question: 'Welche Prozessbedingungen treiben den monetären Effekt?' },
            { area: 'Lieferanten', observation: 'drei deutlich langsamere Gruppen', question: 'Liegt der Hebel intern oder beim externen Partner?' },
          ],
          images: [
            {
              ...IMG.minervaStructuralDeviations,
              alt: 'Minerva-Analyse der Prozessauslassungen: Tabelle struktureller Defekte im P2P-Prozess, angeführt von Maverick Buying (1.145) und Rechnungsnacharbeit (554)',
              caption: 'Minerva fasst strukturelle Abweichungen im P2P-Prozess zusammen.',
            },
            {
              ...IMG.minervaCauseModel,
              alt: 'Minerva-Auswertung: Tortendiagramm der pausierten Objekte und Ursachendiagramm mit Maverick Buying, Rechnungsnacharbeit, gebündelter Bearbeitung und Zahlung außerhalb der Skontofrist',
              caption: 'Minerva verdichtet die Findings zu einem Ursachenmodell.',
            },
            {
              ...IMG.minervaKeyStatements,
              alt: 'Kernursachen laut Minerva: Maverick Buying als größtes strukturelles Risiko, Rechnungserfassung als wichtigste Nacharbeitsquelle, gebündelte Prüfung und Rechnungslauf als Verzögerungsursache',
              caption: 'Verdichtete Kernaussagen aus der Minerva-Analyse.',
            },
          ],
          note: 'Die Business-Frage steht am Anfang – nicht die Bedienlogik des Analysewerkzeugs.',
        },

        measures: {
          heading: 'Vom Finding zur priorisierten Maßnahme',
          lead:
            'Ein Finding verändert noch keinen Prozess. Im Business Impact Board werden Findings nach Wirkung, Umsetzungsaufwand und Unsicherheit bewertet – Process Excellence und Fachbereich entscheiden gemeinsam, welche Verbesserungsinitiative zuerst umgesetzt wird und welche bewusst später folgt.',
          tableHeading: 'Beispielhafte Maßnahmenfelder',
          items: [
            {
              finding: 'Maverick Buying',
              measure: 'Berechtigungen und legitime Sonderregeln prüfen, Bypass-Verhalten gezielt adressieren',
              benefit: 'Compliance, Governance, Risiko',
            },
            {
              finding: 'Rechnungsnacharbeit',
              measure: 'Validierungen zwischen Bestellung, Rechnung und Konditionen früher ausführen',
              benefit: 'Nacharbeitsaufwand, Durchlaufzeit, Qualität',
            },
            {
              finding: 'Prüfkapazität / Batching',
              measure: 'Prüfintervalle, Priorisierung und Ressourcensteuerung optimieren',
              benefit: 'Wartezeit, Ressourcennutzung, Stabilität',
            },
            {
              finding: 'Skontoverlust',
              measure: 'Rechnungslauf und Zahlungslogik auf vermeidbare Verzögerungen untersuchen',
              benefit: 'Kosten, Cashflow, Skontonutzung',
            },
            {
              finding: 'Lieferantenperformance',
              measure: 'Langsame Lieferantengruppen gezielt mit Lieferzeit- und Dispositionsdaten analysieren',
              benefit: 'Versorgungssicherheit, Durchlaufzeit',
            },
          ],
          note: 'Die Priorisierung ist eine fachliche Entscheidung. Minerva bereitet Analysewege, Kontext und Handlungsoptionen vor; die Verantwortung für die Maßnahme bleibt beim Prozessverantwortlichen und Fachbereich.',
        },

        loop: {
          heading: 'Der Kreislauf: Insight → Action → Impact → Feedback',
          lead:
            'Die Analyse endet nicht mit dem Finding und auch nicht mit der Umsetzung einer Maßnahme. Entscheidend ist, ob sich das Prozessverhalten danach tatsächlich verändert.',
          steps: [
            { step: 'Insight', text: 'Fehlermuster, Zeitmuster, fehlende Voraussetzung oder auffällige Objektgruppe erkennen' },
            { step: 'Action', text: 'Ursache verstehen, Verbesserungshypothese formulieren, Wirkung und Aufwand bewerten und priorisieren' },
            { step: 'Impact', text: 'Maßnahme umsetzen und den erwarteten fachlichen bzw. wirtschaftlichen Effekt definieren' },
            { step: 'Feedback', text: 'Wirkung erneut mit denselben granularen Daten und derselben Prozesslogik messen' },
          ],
          questions: [
            'Wird Maverick Buying tatsächlich seltener?',
            'Sinkt die Rechnungsnacharbeit bei den adressierten Klärungsgründen?',
            'Geht der Backlog an der Wareneingangsprüfung zurück?',
            'Werden Lieferzeiten bei den betroffenen Lieferanten stabiler?',
            'Verbessert sich die Skontonutzung tatsächlich?',
            'Hat sich das Problem verschoben oder wurde es wirklich gelöst?',
          ],
        },

        principlesHeading: 'Fünf Prinzipien für die Analyse',
        principles: [
          {
            title: 'Granularität erhalten',
            text: 'Bestellanforderung, Freigabe, Bestellung, Position, Wareneingang, Prüfung, Rechnung und Zahlung bleiben mitsamt ihren Beziehungen erhalten – nicht vorab auf eine lineare Prozesssicht reduziert.',
          },
          {
            title: 'Komplexität fachlich reduzieren',
            text: 'Für eine konkrete Fachfrage entsteht eine passende Perspektive auf den Event Knowledge Graph – einfacher, ohne die Beziehungen zu verlieren.',
          },
          {
            title: 'Kausale Hypothesen prüfen',
            text: 'Auffälligkeiten werden nicht automatisch als Ursache interpretiert, sondern entlang derselben Geschäftsobjekte gegen den beobachteten Effekt geprüft.',
          },
          {
            title: 'Kontext einbeziehen',
            text: 'Tickets, Kommentare, Qualitätsmeldungen oder andere Fachinformationen werden mit den betroffenen Geschäftsobjekten verbunden.',
          },
          {
            title: 'Erkenntnisse operationalisieren',
            text: 'Findings werden zu Verbesserungshypothesen, nach Wirkung, Aufwand und Unsicherheit priorisiert und nach der Umsetzung erneut gemessen.',
          },
        ],

        faq: [
          {
            question: 'Was ist ein Purchase-to-Pay-Prozess?',
            answer:
              'Purchase-to-Pay ist der End-to-End-Prozess vom entstehenden Beschaffungsbedarf bis zur Zahlung. Im gezeigten Sondermaschinenbau-Szenario umfasst er Bestellanforderung, Freigaben, Bestellung und Bestellpositionen, physische bzw. digitale Erfüllung, Wareneingang und Prüfung sowie Rechnung, Freigabe und Zahlung.',
          },
          {
            question: 'Warum ist P2P für Causal Process Mining besonders interessant?',
            answer:
              'Weil viele fachlich unterschiedliche Geschäftsobjekte und Abhängigkeiten zusammenspielen. Eine Bestellung kann mehrere Positionen enthalten, physische und digitale Beschaffung folgen unterschiedlichen Wegen, Prüfressourcen werden von mehreren Vorgängen gleichzeitig genutzt und Rechnungen beziehen sich auf Bestellung, Wareneingang und Konditionen. Ursachen sind deshalb nicht immer dort sichtbar, wo ihre Wirkung später auftritt.',
          },
          {
            question: 'Was ist Maverick Buying?',
            answer:
              'Maverick Buying bezeichnet hier den Fall, dass eine eigentlich freigabepflichtige Bestellanforderung direkt zur Bestellung führt und vorgesehene Freigabeschritte umgangen werden. Im synthetischen Demo-Run betrifft das 1.145 Fälle bzw. 26,3 % der freigabepflichtigen Anforderungen.',
          },
          {
            question: 'Warum ist eine kurze Durchlaufzeit nicht automatisch positiv?',
            answer:
              'Weil Geschwindigkeit nur eine Dimension von Prozessqualität ist. Der Maverick-Buying-Pfad ist deutlich schneller als der reguläre Freigabepfad, gerade weil Kontrollen fehlen. Ein schneller Prozess kann damit fachlich schlechter sein als ein langsamerer, aber regelkonformer.',
          },
          {
            question: 'Wie hilft zusätzlicher Kontext bei Rechnungsnacharbeit?',
            answer:
              'Der Analyzer zeigt zunächst, dass Nacharbeit oder manuelle Klärung stattfindet. Über Noreja Context werden zusätzliche Fachinformationen – etwa aus einem Ticketsystem – mit der betroffenen Rechnungs-ID verbunden. So werden konkrete Gründe wie Bestellabweichungen, unklare Rechnungspositionen oder Konditionsprobleme sichtbar.',
          },
          {
            question: 'Was bedeutet Cross-Case-Abhängigkeit bei der Wareneingangsprüfung?',
            answer:
              'Mehrere Wareneingänge teilen sich gemeinsame Prüfressourcen und werden in denselben Batchläufen verarbeitet. Ein einzelner Vorgang kann deshalb warten, obwohl in seiner eigenen Historie kein Fehler erkennbar ist – die Ursache liegt in einer gemeinsam genutzten Ressource außerhalb dieses einen Vorgangs.',
          },
          {
            question: 'Verursacht der Prüfstau automatisch den Skontoverlust?',
            answer:
              'Nein. Die Wareneingangsprüfung kann ein realer operativer Engpass sein. Für die wirtschaftliche Wirkung muss aber separat geprüft werden, ob dieselben betroffenen Geschäftsobjekte später tatsächlich überproportional die Skontofrist verfehlen. Causal Process Mining trennt sichtbare Korrelationen von geprüften Ursache-Wirkungs-Hypothesen.',
          },
          {
            question: 'Welche Rolle spielt Minerva?',
            answer:
              'Minerva unterstützt den Prozessmanager dabei, fachliche Fragen über Prozesswissen, Analyseergebnisse und zusätzlichen Kontext hinweg zu untersuchen. Sie führt Findings zusammen, bildet Vergleichsgruppen, strukturiert Ursachenhypothesen und bereitet Analysewege vor. Die Entscheidung über Maßnahmen bleibt beim Menschen.',
          },
          {
            question: 'Wie werden Findings priorisiert?',
            answer:
              'Prozessverantwortliche bewerten Findings beispielsweise nach Wirkung, Umsetzungsaufwand und Unsicherheit. So wird aus einer analytischen Auffälligkeit eine priorisierte Verbesserungsinitiative, deren Wirkung nach der Umsetzung erneut gegen die granularen Prozessdaten gemessen wird.',
          },
          {
            question: 'Stammen die Kennzahlen von einem echten Sondermaschinenbauer?',
            answer:
              'Nein. Alle Kennzahlen stammen aus einem synthetischen Demonstrationsdatensatz. Sie machen Analysewege, kausale Fragestellungen und die Verbindung von Prozessdaten mit fachlichem Kontext nachvollziehbar.',
          },
        ],

        caseHeading: 'Die vollständige Case-Beschreibung',
        caseText:
          'Event Knowledge Graph, End-to-End-Perspektive, alle fünf Findings mit ihren Analyseschritten, das Minerva-Ursachenmodell und der Weg zur priorisierten Maßnahme – Schritt für Schritt im Noreja Help Center.',
        caseCta: 'Case im Help Center lesen',
      },

      en: {
        scenario: 'End-to-end process · Procurement in special machine building',
        metaTitle: 'Purchase-to-Pay Process: Causal Process Mining in Procurement | Noreja',
        metaDescription:
          'Purchase-to-Pay from requirement to payment: five causal process mining findings in special machine building, from maverick buying to lost cash discounts.',
        tagline:
          'From internal requirement to payment: how causal process mining makes approval bypasses, rework, capacity dependencies and supplier performance in purchase-to-pay visible and explainable.',
        definition:
          'Purchase-to-Pay (P2P) is the end-to-end process from an emerging procurement need to the payment of an invoice. In special machine building it covers purchase requisition and approval, purchase order and order items, physical or digital fulfilment, goods receipt and inspection, and invoice, approval and payment. On a process slide it looks linear – in the operational data P2P is a network of connected business objects. Noreja takes this data in at full granularity in the event knowledge graph and derives the fitting process perspective only for a concrete business question.',
        demoNote:
          'Note: all figures come from a synthetic demonstration dataset. They illustrate analysis paths, business relationships and methods of causal process mining and are not production figures of any customer.',
        definitionImage: {
          ...IMG.eventKnowledgeGraph,
          alt: 'Event knowledge graph of the purchase-to-pay process: purchase requisition, approvals A and B, purchase order, order items for hardware and software, goods receipt, inspection, invoice, invoice run and payment as connected objects',
          caption: 'Event knowledge graph of the purchase-to-pay process: business objects and their relationships are preserved.',
        },

        keyFacts: [
          {
            value: '1,145',
            label: 'Maverick buying',
            detail: '26.3% of requisitions requiring approval bypass the intended approval path',
          },
          {
            value: '647',
            label: 'Invoice rework',
            detail: 'cases in two visible rework loops with 554 and 93 cases',
          },
          {
            value: '92',
            label: 'Inspection capacity exceeded',
            detail: '1.62% of 5,670 goods-receipt inspections',
          },
          {
            value: '2,209',
            label: 'Payments after discount period',
            detail: 'compared to 2,717 payments within the cash discount period',
          },
          {
            value: '≈ €1.02m',
            label: 'Modelled lost cash discount',
            detail: 'perspective-wide demonstration value across all payments outside the discount period',
          },
          {
            value: '3',
            label: 'Conspicuous supplier groups',
            detail: 'about 14 to 15.5 days instead of mostly about 5.5 to 6.2 days for the other suppliers',
          },
        ],

        phasesHeading: 'The process in four phases',
        phasesLead:
          'The end-to-end perspective connects the parts of the shared process knowledge that matter for the business question. It reduces complexity for the process manager without losing the underlying object relationships.',
        phasesImage: {
          ...IMG.endToEndPerspective,
          alt: 'End-to-end perspective of the purchase-to-pay process from purchase requisition with and without approval through purchase order, goods receipt and inspection to invoice and payment within or outside the cash discount period',
          caption: 'End-to-end perspective of the purchase-to-pay process.',
        },
        phases: [
          {
            title: 'Requirement & approval',
            summary:
              'A purchase requisition is created. Depending on value and procurement context it either continues directly or passes through a multi-level approval path. Only then is the purchase order created.',
            steps: ['Requisition created', 'Determine approval need', 'Approval A', 'Approval B', 'Purchase order created'],
            objects: ['Purchase requisition', 'Approval A', 'Approval B', 'Purchase order', 'Requester', 'Cost centre'],
            question: 'Are the approvals intended for this specific requirement actually carried out?',
          },
          {
            title: 'Purchase order & fulfilment path',
            summary:
              'After the purchase order, order items are created. Depending on the product group the paths differ: physical procurement needs delivery and goods receipt, software can be handled through a provisioning step.',
            strands: [
              { name: 'Physical goods', steps: ['Order item created (HW)', 'Delivery', 'Goods receipt', 'Goods-receipt inspection'] },
              { name: 'Software', steps: ['Order item created (SW)', 'Software provisioning'] },
            ],
            objects: ['Purchase order', 'Order item', 'Material', 'Supplier', 'Contract', 'Delivery', 'Software provisioning'],
            question: 'Which procurement path is intended for each item – and where do lead time or behaviour differ?',
            image: {
              ...IMG.fulfilmentPaths,
              alt: 'Process graph with the physical path via goods receipt, planned and batched inspection, and the software path via software provisioning, both leading into invoice capture',
              caption: 'Physical path and software path up to the invoice.',
            },
          },
          {
            title: 'Goods receipt & inspection',
            summary:
              'Physical goods are inspected after receipt. Not every case works on its own: many goods receipts share inspection resources and are processed in batched inspection runs.',
            steps: ['Goods received', 'Inspection planned', 'Batched inspection performed'],
            objects: ['Goods receipt', 'Goods-receipt inspection', 'Inspection station', 'Inspection batch'],
            question: 'Is a case waiting because of its own flow – or because several cases share the same resource and inspection run?',
          },
          {
            title: 'Invoice, approval & payment',
            summary:
              'Once the order is fulfilled, the invoice is captured, approved and processed in the invoice run. Business deviations can trigger manual clarification or rework. For payment control it also matters whether payment happens within the cash discount period.',
            steps: ['Invoice captured', 'Invoice approved', 'Invoice run performed', 'Payment executed'],
            objects: ['Invoice', 'Invoice approval', 'Invoice run', 'Payment', 'Supplier clarification', 'Cash discount period'],
            question: 'Which process conditions create rework, waiting time or a measurable financial effect?',
          },
        ],
        objectsNote:
          'A requisition can trigger different approval logics, a purchase order can contain several items, several goods receipts share inspection capacity, and invoices relate to purchase order, goods receipt, conditions and payment. Exactly these relationships are preserved in the event knowledge graph.',

        findingsHeading: 'Five findings along the purchase-to-pay process',
        findingsLead:
          'The findings answer different business questions. What matters is not only what stands out, but why it happens, which conditions are behind it and which lever follows from it.',
        findings: [
          {
            area: 'Compliance',
            title: 'The fastest path is the wrong one',
            metric: '1,145',
            metricLabel: 'requisitions requiring approval go straight to a purchase order (26.3%)',
            text: [
              'Not every process problem shows up as a delay. In procurement a case can even be particularly fast because necessary control steps are missing. The Analyzer therefore does not treat the direct transition as just another process variant but classifies it as ignoring an intended approval path.',
              'The direct path takes only about 15 minutes to the purchase order on average; the regular path through the approvals takes several hours. That is the conflict: what looks attractive from a performance view is problematic from a governance and compliance view.',
            ],
            shift: {
              from: 'Which variant is particularly fast?',
              to: 'Which necessary control is missing – and on which business objects does the behaviour concentrate?',
            },
            image: {
              ...IMG.maverickBuying,
              alt: 'Purchase requisition process graph: red direct path from the requisition requiring approval to the purchase order (1,145 cases, 26%, about 15 minutes), bypassing approvals A and B',
              caption: 'Maverick buying as the error pattern “ignore”: the direct path bypasses approvals A and B.',
            },
            deepDive: {
              title: 'From 1,145 cases to a concrete cause hypothesis',
              text: [
                'The next step examines the affected business objects for shared characteristics. Of the 1,145 cases, 597 belong to the requester Kaya and 515 to Braun – together about 97% of the visible maverick buying cases. The cost centres, by contrast, are distributed much more evenly.',
                'An abstract compliance finding thus becomes a concrete organisational hypothesis: why does the approval bypass concentrate on this group of requesters? Possible explanations – permissions, time pressure, local ways of working or undocumented special rules – have to be checked by the business. The analysis narrows down the relevant population without inventing the organisational reason.',
              ],
              images: [
                {
                  ...IMG.maverickAttributes,
                  alt: 'Attribute distribution of the 1,145 maverick buying cases: requester Kaya 52.14% and Braun 44.98%, cost centres KS-100 to KS-400 almost evenly distributed',
                  caption: 'Attribute distribution of maverick buying cases: two requesters, evenly distributed cost centres.',
                },
              ],
            },
            note: {
              title: 'Speed is only one dimension',
              text: 'The fastest process path is not automatically the best one. A fast flow can be worse from a business perspective than a slower but compliant one.',
            },
          },
          {
            area: 'Invoice processing',
            title: 'Rework is a symptom, context provides the explanation',
            metric: '647',
            metricLabel: 'cases in two visible rework loops (554 and 93 cases)',
            text: [
              'Long invoice lead times can come from waiting, approval, clarification or genuine rework. So the analysis does not just measure duration but classifies the observed behaviour as an error pattern: two rework loops cover 554 and 93 cases.',
              'The statement “invoices are reworked” is not yet enough for an improvement, though. What matters is why manual clarification becomes necessary.',
            ],
            shift: {
              from: 'Where is lead time long?',
              to: 'Which business inconsistency creates the rework – and which information outside the operational process data explains it?',
            },
            image: {
              ...IMG.invoiceRework,
              alt: 'Invoice processing graph with the error pattern “rework” active: red loops from invoice capture via manual clarification (554 cases) and back from the invoice run (93 cases)',
              caption: 'Rework in invoice processing: two visible rework loops.',
            },
            deepDive: {
              title: 'Process data plus business context',
              text: [
                'In the demo, additional information from an IT/support ticket system was brought into Noreja Context. Minerva links the affected invoices to this context via their invoice ID. Concrete clarification reasons become visible: mismatch between invoice and purchase order, unclear invoice items and price deviation from the agreed conditions.',
                'The statement thus changes to: “These business reasons trigger the rework.” That is decisive for deriving measures – quantity or order mismatches need different countermeasures than unclear invoice items or wrong condition data.',
              ],
              images: [
                {
                  ...IMG.invoiceTicketContext,
                  alt: 'Minerva answer next to the process graph: table with invoice IDs 1669, 1945 and 2644 and their clarification reasons – mismatch to the order, unclear items, price deviation',
                  caption: 'Minerva links invoice rework with context from the ticket system.',
                },
              ],
            },
          },
          {
            area: 'Shared capacity',
            title: 'When several cases share the same resource',
            metric: '92',
            metricLabel: 'goods-receipt inspections with exceeded inspection capacity (1.62% of 5,670)',
            text: [
              'Goods-receipt inspections are not just isolated steps of a single purchase order. Several inspections can be assigned to the same inspection run and share the available resources. A case can be correct and still wait because other cases claim the same inspection slot.',
              'The time perspective makes this logic visible: while purchase orders and goods receipts arise spread out over time, the batched inspections concentrate on recurring points in time.',
            ],
            shift: {
              from: 'The inspection is slow.',
              to: 'Which shared resource is holding back these specific cases – and under which conditions does the backlog build up?',
            },
            image: {
              ...IMG.inspectionBatches,
              alt: 'Process graph from “inspection planned” to “batched inspection performed” with a time axis',
              caption: 'Planned goods-receipt inspections and shared inspection batches.',
            },
            extraImages: [
              {
                ...IMG.inspectionTimePattern,
                alt: 'Dotted chart over time: purchase orders spread out, batched inspections concentrated on recurring points in time',
                caption: 'Time pattern of batched goods-receipt inspection.',
              },
            ],
            deepDive: {
              title: 'Isolating capacity overruns',
              text: [
                'In the synthetic run, 92 goods-receipt inspections can be identified where the available inspection capacity was exceeded at the planned time. The general time pattern thus becomes a concrete operational finding: the waiting time is linked to a documented process condition – the shared capacity was not sufficient for these cases.',
              ],
              questions: [
                'Are the inspection intervals sized appropriately?',
                'Do certain material groups need to be prioritised?',
                'Does additional capacity make sense?',
                'Can inspection rules be differentiated?',
                'Which objects repeatedly cause the backlog?',
              ],
            },
            note: {
              title: 'Causes outside the individual case',
              text: 'Not every cause of a process problem lies within the same process instance. The isolated case history shows no error – only the shared resource explains the waiting time.',
            },
          },
          {
            area: 'Payment',
            title: 'From a visible correlation to a tested effect',
            metric: '2,209',
            metricLabel: 'payments outside the cash discount period (vs. 2,717 within) · modelled lost discount about €1.02m',
            text: [
              'The end-to-end process shows whether payments happen within or outside the cash discount period. The lost discount is quantified down to the euro as a separate payment attribute; for the 2,209 payments outside the period the modelled total is about €1.02m.',
              'This raises an economically relevant question: which process conditions actually contribute to the discount period being missed?',
            ],
            shift: {
              from: 'Where do we see waiting time and cost at the same time?',
              to: 'Which changeable condition actually explains the economic effect?',
            },
            image: {
              ...IMG.cashDiscountPayments,
              alt: 'Process graph from the invoice run: branching into “payment outside discount period” (2,209) and “payment within discount period” (2,717)',
              caption: 'Payments within and outside the cash discount period.',
            },
            extraImages: [
              {
                ...IMG.cashDiscountLoss,
                alt: 'Attribute evaluation skonto_verlust_eur across 2,209 payments with distribution and a sum of €1,022,005.75',
                caption: 'Modelled lost cash discount as a payment attribute: €1,022,005.75 in the demo dataset.',
              },
            ],
            deepDive: {
              title: 'Causality also means sharpening hypotheses',
              text: [
                'A plausible first hypothesis: the backlog in goods-receipt inspection delays later payments. Noreja therefore follows the inspections that actually exceeded capacity along their relationships all the way to payment.',
                'The analysis separates two things that are easily confused in a plain end-to-end view: an operational bottleneck can be real without automatically being the sole driver of a financial effect visible later. The inspection backlog remains a relevant operational finding; for the lost discount, invoice run, payment control, business clarifications and further conditions also have to be considered.',
              ],
              images: [
                {
                  ...IMG.capacityToPayment,
                  alt: 'Process graph of the capacity-exceeding inspections: from “batched inspection performed” through invoice capture, approval and invoice run to “payment outside discount period”',
                  caption: 'Capacity-exceeding inspections, followed through to payment.',
                },
              ],
            },
            note: {
              title: 'No premature root cause',
              text: 'Causal process mining tests cause hypotheses along the same affected business objects – instead of equating proximity in time with cause.',
            },
          },
          {
            area: 'Supplier performance',
            title: 'Same standard process, different lead time',
            metric: '≈ 2×',
            metricLabel: 'as long for three supplier groups: about 14 to 15.5 days instead of mostly 5.5 to 6.2 days',
            text: [
              'Not every delay originates in your own process. The supplier analysis compares the same procurement logic along the connected supplier objects. The extra time concentrates mainly on the transition purchase order created → goods received.',
              'At the same time the slow suppliers mostly follow the normal process path, and an unusually high rework rate does not explain their longer duration either. An internal workflow redesign does not address an external delivery delay – instead delivery times, material planning, agreements and supplier management move into focus.',
            ],
            shift: {
              from: 'Why is our P2P process slow?',
              to: 'Why does the same standard process take much longer with certain suppliers?',
            },
            image: {
              ...IMG.supplierPerformance,
              alt: 'Supplier analysis: process graph purchase order created → goods received next to a Minerva evaluation showing three suppliers at about 14 to 15 days lead time',
              caption: 'Supplier performance analysis: the delay lies between purchase order and goods receipt.',
            },
          },
        ],

        causeModel: {
          heading: 'From individual findings to a picture of causes',
          lead:
            'The findings belong to the same end-to-end process but have different mechanisms. Minerva brings together the results from the different perspectives – not to construct one universal “root cause”, but to separate the cause–effect mechanisms cleanly.',
          rows: [
            { area: 'Approval', observation: '1,145 maverick buying cases', question: 'Why does the bypass concentrate on certain requesters?' },
            { area: 'Invoice', observation: '647 visible rework cases', question: 'Which business clarification reasons recur?' },
            { area: 'Goods-receipt inspection', observation: '92 capacity overruns', question: 'Which shared resource creates the backlog?' },
            { area: 'Payment', observation: '2,209 payments outside discount period', question: 'Which process conditions drive the monetary effect?' },
            { area: 'Suppliers', observation: 'three much slower groups', question: 'Is the lever internal or with the external partner?' },
          ],
          images: [
            {
              ...IMG.minervaStructuralDeviations,
              alt: 'Minerva analysis of process omissions: table of structural defects in the P2P process, led by maverick buying (1,145) and invoice rework (554)',
              caption: 'Minerva summarises structural deviations in the P2P process.',
            },
            {
              ...IMG.minervaCauseModel,
              alt: 'Minerva evaluation: pie chart of paused objects and a cause diagram with maverick buying, invoice rework, batched processing and payment outside the discount period',
              caption: 'Minerva condenses the findings into a cause model.',
            },
            {
              ...IMG.minervaKeyStatements,
              alt: 'Core causes according to Minerva: maverick buying as the biggest structural risk, invoice capture as the main source of rework, batched inspection and invoice run as causes of delay',
              caption: 'Condensed key statements from the Minerva analysis.',
            },
          ],
          note: 'The business question comes first – not the operating logic of the analysis tool.',
        },

        measures: {
          heading: 'From finding to prioritised measure',
          lead:
            'A finding does not change a process yet. In the Business Impact Board, findings are rated by impact, implementation effort and uncertainty – process excellence and the business decide together which improvement initiative comes first and which deliberately follows later.',
          tableHeading: 'Example fields of action',
          items: [
            {
              finding: 'Maverick buying',
              measure: 'Review permissions and legitimate special rules, address bypass behaviour specifically',
              benefit: 'Compliance, governance, risk',
            },
            {
              finding: 'Invoice rework',
              measure: 'Run validations between purchase order, invoice and conditions earlier',
              benefit: 'Rework effort, lead time, quality',
            },
            {
              finding: 'Inspection capacity / batching',
              measure: 'Optimise inspection intervals, prioritisation and resource control',
              benefit: 'Waiting time, resource utilisation, stability',
            },
            {
              finding: 'Lost cash discount',
              measure: 'Examine invoice run and payment logic for avoidable delays',
              benefit: 'Cost, cash flow, discount utilisation',
            },
            {
              finding: 'Supplier performance',
              measure: 'Analyse slow supplier groups specifically with delivery-time and material-planning data',
              benefit: 'Security of supply, lead time',
            },
          ],
          note: 'Prioritisation is a business decision. Minerva prepares analysis paths, context and options; responsibility for the measure stays with the process owner and the business.',
        },

        loop: {
          heading: 'The loop: Insight → Action → Impact → Feedback',
          lead:
            'The analysis does not end with the finding, nor with implementing a measure. What matters is whether process behaviour actually changes afterwards.',
          steps: [
            { step: 'Insight', text: 'Spot the error pattern, time pattern, missing prerequisite or conspicuous object group' },
            { step: 'Action', text: 'Understand the cause, formulate an improvement hypothesis, rate and prioritise impact and effort' },
            { step: 'Impact', text: 'Implement the measure and define the expected business or economic effect' },
            { step: 'Feedback', text: 'Measure the effect again with the same granular data and the same process logic' },
          ],
          questions: [
            'Is maverick buying actually becoming less frequent?',
            'Does invoice rework drop for the addressed clarification reasons?',
            'Is the backlog at goods-receipt inspection going down?',
            'Are delivery times of the affected suppliers becoming more stable?',
            'Is cash discount utilisation actually improving?',
            'Has the problem shifted, or has it really been solved?',
          ],
        },

        principlesHeading: 'Five principles behind the analysis',
        principles: [
          {
            title: 'Keep granularity',
            text: 'Requisition, approval, purchase order, item, goods receipt, inspection, invoice and payment are kept with their relationships – not reduced up front to one linear process view.',
          },
          {
            title: 'Reduce complexity by business question',
            text: 'A concrete business question gets a fitting perspective on the event knowledge graph – simpler, without losing the relationships.',
          },
          {
            title: 'Test causal hypotheses',
            text: 'Anomalies are not automatically read as causes but tested against the observed effect along the same business objects.',
          },
          {
            title: 'Include context',
            text: 'Tickets, comments, quality notifications or other business information are linked to the affected business objects.',
          },
          {
            title: 'Operationalise insights',
            text: 'Findings become improvement hypotheses, are prioritised by impact, effort and uncertainty and measured again after implementation.',
          },
        ],

        faq: [
          {
            question: 'What is a purchase-to-pay process?',
            answer:
              'Purchase-to-pay is the end-to-end process from an emerging procurement need to payment. In the special machine building scenario shown, it covers purchase requisition, approvals, purchase order and order items, physical or digital fulfilment, goods receipt and inspection, and invoice, approval and payment.',
          },
          {
            question: 'Why is P2P particularly interesting for causal process mining?',
            answer:
              'Because many different business objects and dependencies interact. A purchase order can contain several items, physical and digital procurement follow different paths, inspection resources are used by several cases at once, and invoices relate to purchase order, goods receipt and conditions. Causes are therefore not always visible where their effect appears later.',
          },
          {
            question: 'What is maverick buying?',
            answer:
              'Here, maverick buying means that a purchase requisition that actually requires approval leads straight to a purchase order and the intended approval steps are bypassed. In the synthetic demo run this affects 1,145 cases, or 26.3% of requisitions requiring approval.',
          },
          {
            question: 'Why is a short lead time not automatically positive?',
            answer:
              'Because speed is only one dimension of process quality. The maverick buying path is much faster than the regular approval path precisely because controls are missing. A fast process can therefore be worse from a business perspective than a slower but compliant one.',
          },
          {
            question: 'How does additional context help with invoice rework?',
            answer:
              'The Analyzer first shows that rework or manual clarification takes place. Through Noreja Context, additional business information – for example from a ticket system – is linked to the affected invoice ID. This reveals concrete reasons such as order mismatches, unclear invoice items or condition problems.',
          },
          {
            question: 'What does cross-case dependency mean in goods-receipt inspection?',
            answer:
              'Several goods receipts share inspection resources and are processed in the same batch runs. A single case can therefore wait although its own history shows no error – the cause lies in a shared resource outside that one case.',
          },
          {
            question: 'Does the inspection backlog automatically cause the lost cash discount?',
            answer:
              'No. Goods-receipt inspection can be a real operational bottleneck. For the economic effect, however, it has to be checked separately whether the same affected business objects later actually miss the discount period disproportionately. Causal process mining separates visible correlations from tested cause–effect hypotheses.',
          },
          {
            question: 'What role does Minerva play?',
            answer:
              'Minerva helps the process manager investigate business questions across process knowledge, analysis results and additional context. It brings findings together, forms comparison groups, structures cause hypotheses and prepares analysis paths. The decision about measures stays with people.',
          },
          {
            question: 'How are findings prioritised?',
            answer:
              'Process owners rate findings for example by impact, implementation effort and uncertainty. An analytical anomaly thus becomes a prioritised improvement initiative whose effect is measured again against the granular process data after implementation.',
          },
          {
            question: 'Are the figures from a real special machine builder?',
            answer:
              'No. All figures come from a synthetic demonstration dataset. They make analysis paths, causal questions and the connection of process data with business context understandable.',
          },
        ],

        caseHeading: 'The full case description',
        caseText:
          'Event knowledge graph, end-to-end perspective, all five findings with their analysis steps, the Minerva cause model and the path to a prioritised measure – step by step in the Noreja Help Center (in German).',
        caseCta: 'Read the case in the Help Center',
      },
    },
  },
  {
    id: 'order-to-cash',
    name: 'Order-to-Cash',
    caseUrl: 'https://docs.noreja.com/de/article/order-to-cash-touchless-aber-nicht-um-jeden-preis',
    dateModified: '2026-10-22',
    content: {
      de: {
        scenario: 'End-to-End-Prozess · Touchless-Auftragsabwicklung',
        metaTitle: 'Order-to-Cash Prozess: Touchless & Causal Process Mining | Noreja',
        metaDescription:
          'Order-to-Cash vom Auftrag bis zur Zahlung: fünf Findings aus Causal Process Mining zu Touchless-Rate, OTIF, Reklamationen und risikobasierter Prüfung.',
        keywords: [
          'Order-to-Cash',
          'O2C',
          'Touchless Processing',
          'Touchless-Rate',
          'OTIF',
          'Auftragsmanagement',
          'Auftragsprüfung',
          'Reklamationsmanagement',
          'Sonderkonfigurationen',
          'KI-Assistent',
          'Event Knowledge Graph',
          'Causal Process Mining',
          'Root-Cause-Analyse',
        ],
        tagline:
          'Wie Causal Process Mining zeigt, welche Kundenaufträge touchless laufen können – und wo gezielte Prüfung Qualität schützt.',
        intro: {
          heading: 'Touchless, aber nicht um jeden Preis',
          text: [
            'Viele Order-to-Cash-Initiativen verfolgen dieselben Ziele: mehr Automatisierung, zuverlässige Lieferungen und weniger Reklamationen. Eine hohe Touchless-Rate wirkt dabei zunächst wie die logische Zielgröße.',
            'Doch nicht jeder manuelle Schritt ist Verschwendung. Manche Prüfungen verhindern Fehler, andere kosten tatsächlich nur Zeit.',
          ],
          quote: 'Touchless ist kein Ziel an sich. Entscheidend ist, welche Aufträge einen Menschen brauchen – und welche nicht.',
        },
        definition:
          'Order-to-Cash (O2C) beschreibt den End-to-End-Prozess vom Auftragseingang bis zum Zahlungsausgleich. Dazu gehören Auftragserfassung und Freigabe, Lieferabwicklung und Faktura, Zahlung und Mahnwesen sowie Reklamationen und Nachbearbeitung. Auf einer Prozessfolie wirkt O2C oft linear – in den operativen Daten ist der Ablauf jedoch ein Netz aus Geschäftsobjekten und fachlichen Abhängigkeiten: Kundenauftrag, Position, Konfiguration, Änderung, Prüfung, Lieferung, Rechnung, Zahlung und Reklamation hängen miteinander zusammen. Causal Process Mining erhält diese Granularität und bildet erst für die konkrete Fachfrage die passende Causal Perspective.',
        demoNote:
          'Hinweis: Die Kennzahlen auf dieser Seite stammen aus einem synthetischen Order-to-Cash-Datensatz. Sie zeigen die Analysemethode und sind keine Produktivkennzahlen eines Kunden.',
        definitionImage: {
          ...IMG.o2cEntityGraph,
          alt: 'Event Knowledge Graph des Order-to-Cash-Prozesses: Kundenauftrag im Zentrum, verbunden mit Auftragseingang, Kreditsperre, Auftragsänderung, Auftragsprüfung, Freigabe, Auftragsposition und Konfiguration, Reklamation und Gutschrift, Lieferung mit Lieferschein, Kommissionierung, Warenausgang, Versand, Transport und Zustellnachweis sowie Rechnung mit Zahlung, Mahnwesen und Forderungsausbuchung',
          caption:
            'Event Knowledge Graph des O2C-Prozesses: Geschäftsobjekte und ihre Beziehungen bleiben erhalten – Komplexität wird bei der Analyse reduziert, nicht bereits beim Datenimport.',
        },

        keyFacts: [
          {
            value: '4.500',
            label: 'Kundenaufträge',
            detail: 'gesamter synthetischer O2C-Datenbestand',
          },
          {
            value: '46,37 %',
            label: 'Touchless-Rate',
            detail: '1.978 von 4.266 einheitlich bewertbaren Aufträgen',
          },
          {
            value: '86,92 %',
            label: 'OTIF-Rate',
            detail: '3.708 von 4.266 einheitlich bewertbaren Aufträgen',
          },
          {
            value: '207',
            label: 'Reklamierte Aufträge',
            detail: '4,60 % bezogen auf alle 4.500 Aufträge',
          },
          {
            value: '76,33 %',
            label: 'Reklamationen aus Konfigurationen',
            detail: 'technische und Service-Konfigurationen – bei nur 35,42 % Anteil am Auftragsbestand',
          },
          {
            value: '197 / 340',
            label: 'Änderungen ohne Prüfpfad',
            detail: 'vor der Freigabe geänderte Aufträge gehen direkt zur Freigabe (rund 58 %)',
          },
        ],

        phasesHeading: 'Der Prozess in drei Phasen',
        phasesLead:
          'Die End-to-End Causal Perspective verbindet Auftragseingang, Lieferung, Rechnung, Zahlung und Reklamation in einer fachlichen Sicht. Komplexität wird bei der Analyse reduziert – nicht bereits beim Datenimport.',
        phasesImage: {
          ...IMG.o2cCausalPerspective,
          alt: 'End-to-End Causal Perspective des Order-to-Cash-Prozesses vom Auftragseingang über Kundenauftrag, Kreditsperre, Auftragsänderung, Auftragsprüfung und Freigabe, Lieferung mit Kommissionierung, Versand und Transport bis zu Rechnung, Zahlungsausgleich, Reklamation, Gutschrift und Forderungsausbuchung',
          caption: 'End-to-End Causal Perspective des O2C-Prozesses vom Auftragseingang bis zu Zahlung und Reklamation.',
        },
        phases: [
          {
            title: 'Auftragseingang, Konfiguration & Freigabe',
            summary:
              'Aufträge werden automatisch oder manuell erfasst und als Kundenauftrag mit Positionen und Konfiguration angelegt. Je nach Auftrag folgen eine Kreditprüfung, Änderungen vor der Freigabe und eine Auftragsprüfung, bevor der Auftrag freigegeben wird.',
            steps: [
              'Auftragseingang erstellen',
              'Kundenauftrag anlegen',
              'Auftragsposition angelegt',
              'Konfiguration angelegt',
              'Auftrag ändern (vor Freigabe)',
              'Auftrag prüfen',
              'Auftrag freigeben',
            ],
            objects: ['Kundenauftrag', 'Auftragsposition', 'Konfiguration', 'Auftragsänderung', 'Auftragsprüfung', 'Kreditprüfung'],
            question: 'Welche Aufträge können automatisiert freigegeben werden – und welche benötigen aufgrund ihres Risikos eine Prüfung?',
            image: {
              ...IMG.orderEntryRelease,
              alt: 'Prozessgraph Auftragseingang: automatische und manuelle Auftragserfassung, Kundenauftrag anlegen, Auftragsposition und Konfiguration, Kreditsperren, Auftrag ändern (vor Freigabe), Auftrag prüfen und Auftrag freigeben',
              caption: 'Auftragseingang, Konfiguration, Änderung, Prüfung und Freigabe.',
            },
          },
          {
            title: 'Lieferabwicklung & Faktura',
            summary:
              'Nach der Freigabe startet die Lieferung mit dem Lieferschein. Kommissionierung und Warenausgang, Versand sowie Transport und Zustellung laufen als eigene Stränge mit eigenen Objekten und münden gemeinsam in die Rechnung.',
            strands: [
              { name: 'Kommissionierung', steps: ['Lieferschein erstellen', 'Auftrag kommissionieren', 'Warenausgang buchen'] },
              { name: 'Versand', steps: ['Sendung anlegen', 'Versandavis senden'] },
              { name: 'Transport & Zustellung', steps: ['Transport vorbereiten', 'Zustellnachweis erhalten'] },
            ],
            objects: ['Kundenauftrag', 'Lieferung', 'Sendung', 'Transport', 'Zustellnachweis', 'Rechnung'],
            question: 'Wo entstehen Abweichungen bei Liefertreue und Laufzeit – im eigenen Ablauf oder in verbundenen Liefer- und Transportobjekten?',
            image: {
              ...IMG.deliveryInvoicing,
              alt: 'Prozessgraph der Lieferabwicklung mit Zeitachse: vom Kundenauftrag über Lieferschein, Kommissionierung und Warenausgang, Sendung und Versandavis sowie Transport und Zustellnachweis bis zur Rechnung',
              caption: 'Lieferabwicklung vom Lieferschein über Kommissionierung und Transport bis zur Rechnung.',
            },
          },
          {
            title: 'Zahlung, Mahnung & Reklamation',
            summary:
              'Nach der Rechnungsstellung führt der Prozess direkt in den Zahlungsausgleich oder verläuft über Zahlungserinnerung, Mahnung, Gutschrift beziehungsweise Ausbuchung. Reklamationen bilden einen zusätzlichen fachlichen Pfad.',
            strands: [
              { name: 'Zahlung', steps: ['Rechnung erstellen', 'Zahlung ausgeglichen'] },
              { name: 'Mahnwesen', steps: ['Zahlungserinnerung senden', 'Mahnung durchführen', 'Letzte Mahnung durchführen', 'Forderung ausbuchen'] },
              { name: 'Reklamation', steps: ['Reklamation erfasst', 'Gutschrift erstellt (keine Zahlung)'] },
            ],
            objects: ['Rechnung', 'Zahlung', 'Forderung', 'Gutschrift', 'Reklamation'],
            question: 'Welche vorgelagerten Prozessbedingungen erklären Reklamationen und andere nachgelagerte Effekte?',
            image: {
              ...IMG.paymentDunningComplaints,
              alt: 'Prozessgraph nach der Rechnung: direkter Zahlungsausgleich (83 %), Zahlungserinnerung, Mahnung und letzte Mahnung bis zur Forderungsausbuchung sowie Reklamation mit Gutschrift; eingeblendet sind Pfadinfo, Happy-Path-Hervorhebung und Fehlermuster',
              caption: 'Zahlungs-, Mahn- und Reklamationspfade nach der Rechnungsstellung.',
            },
          },
        ],
        objectsNote:
          'Ein Kundenauftrag kann mehrere Positionen und Konfigurationen haben, mehrere Lieferungen auslösen und über Rechnung, Zahlung, Mahnung oder Reklamation abgeschlossen werden. Die Kennzahlen dieser Seite werden deshalb auf Kundenauftragsebene gemessen – ohne Mehrfachgewichtung durch Positionen oder Teillieferungen.',

        findingsHeading: 'Fünf Findings entlang des Order-to-Cash-Prozesses',
        findingsLead:
          'Die Findings führen von der Management-Kennzahl bis zur überprüfbaren Prüfregel. Jedes verschiebt die Frage von „Was ist passiert?“ zu „Warum ist es passiert – und was folgt daraus?“.',
        findings: [
          {
            area: 'Touchless',
            title: 'Touchless zeigt das Was – aber noch nicht das Warum',
            metric: '46,37 %',
            metricLabel: 'Touchless-Rate: 1.978 von 4.266 einheitlich bewertbaren Aufträgen laufen ohne manuellen Eingriff',
            text: [
              'Mit 46,37 % läuft nicht einmal jeder zweite bewertete Auftrag vollständig touchless. Die naheliegende Reaktion wäre, manuelle Schritte möglichst weit zu reduzieren.',
              'Doch die Kennzahl sagt nicht, welcher Eingriff überflüssig ist und welcher Qualität schützt. Dasselbe gilt für die übrigen Management-KPIs auf Auftragsebene: Die OTIF-Rate liegt bei 86,92 %, 207 Aufträge wurden reklamiert – sichtbar ist das Ergebnis, nicht seine Ursache.',
            ],
            shift: {
              from: 'Wie entfernen wir mehr manuelle Schritte?',
              to: 'Welche manuellen Schritte erzeugen keinen zusätzlichen Nutzen – und welche schützen einen riskanten Auftrag vor einem teuren Fehler?',
            },
            image: {
              ...IMG.o2cKpiReport,
              alt: 'KPI-Report Kundenaufträge im Order-to-Cash: Touchless-Rate 46,37 % (1.978 von 4.266 bewerteten Aufträgen), OTIF-Rate 86,92 % (3.708 von 4.266) und Reklamationsrate 4,85 % (207 von 4.266)',
              caption:
                'Management-KPIs auf Auftragsebene. Die Reklamationsrate bezieht sich hier auf 4.266 bewertete Aufträge (4,85 %); bezogen auf alle 4.500 Aufträge sind es 4,60 %.',
            },
          },
          {
            area: 'Reklamationen',
            title: 'Reklamationen konzentrieren sich auf konfigurierte Aufträge',
            metric: '76,33 %',
            metricLabel: 'aller Reklamationen stammen aus technischen und Service-Konfigurationen – bei nur 35,42 % Anteil am Auftragsbestand',
            text: [
              '207 von 4.500 Aufträgen wurden reklamiert (4,60 %). Die Reklamationsquote unterscheidet sich jedoch deutlich nach Auftragsart: von 1,69 % bei Standardprodukten über 8,01 % bei technischen Konfigurationen bis zu 12,90 % bei Service-Konfigurationen.',
              'Auch die Reklamationsgründe konzentrieren sich: „Serviceeinsatz nicht wie vereinbart“ und „Falsche Konfiguration“ stehen gemeinsam für rund 72,5 % der dokumentierten Gründe.',
            ],
            table: {
              caption: 'Reklamationsquote je Auftragsart',
              head: ['Auftragsart', 'Aufträge', 'Reklamiert', 'Quote', 'Anteil an allen Reklamationen'],
              rows: [
                ['Standardprodukt', '2.906', '49', '1,69 %', '23,67 %'],
                ['Technische Konfiguration', '974', '78', '8,01 %', '37,68 %'],
                ['Service-Konfiguration', '620', '80', '12,90 %', '38,65 %'],
                ['Gesamt', '4.500', '207', '4,60 %', '100 %'],
              ],
            },
            shift: {
              from: 'Warum haben wir 4,6 % Reklamationen?',
              to: 'Welche Auftragsarten und Merkmale unterscheiden riskante von unkritischen Fällen?',
            },
            image: {
              ...IMG.complaintsManagementView,
              alt: 'Management-Dashboard „Reklamationen im Managementblick“: Reklamationsquote 4,60 % (207 von 4.500 Aufträgen), Quote je Auftragsart – Standardprodukt 1,69 %, technische Konfiguration 8,01 %, Service-Konfiguration 12,90 % – und Reklamationsgründe, angeführt von „Serviceeinsatz nicht wie vereinbart“ und „Falsche Konfiguration“',
              caption: 'Reklamationen im Managementblick: Quote je Auftragsart und Reklamationsgründe.',
            },
          },
          {
            area: 'Fehlermuster',
            title: 'Nicht jeder Fehler ist eine neue Variante',
            metric: '197 / 340',
            metricLabel: 'vor der Freigabe geänderte technische Aufträge gehen ohne die vorgesehene Auftragsprüfung direkt zur Freigabe (rund 58 %)',
            text: [
              'Für technische Aufträge gilt eine klare fachliche Soll-Logik: Wird ein Auftrag vor seiner Freigabe geändert, ist anschließend eine Auftragsprüfung vorgesehen – Auftragsänderung → Auftragsprüfung → Freigabe. Von 340 geänderten Aufträgen durchlaufen jedoch nur 143 diesen Prüfpfad; 197 gehen direkt zur Freigabe.',
              'Noreja behandelt solche Abweichungen nicht als zusätzliche Prozessvarianten, sondern als Fehlermuster. So bleiben die fachlich relevanten Varianten überschaubar, während Abweichungen gezielt separat analysiert werden. In klassischen, eventlog-basierten Process-Mining-Ansätzen erscheint dagegen schnell jede Abweichung als eigene Variante – die Variantenanzahl wächst stark und die Analyse wird unübersichtlich.',
              'Die Causal Perspective beschreibt den erwarteten Ablauf. Fehlermuster zeigen, wo dieser Ablauf verletzt wird – etwa durch Überspringen, falsche Reihenfolge, Nachbearbeitung, Verzögerung, Bündelung oder offene Fälle.',
            ],
            shift: {
              from: 'Welche neue Variante ist das?',
              to: 'Wo wird die fachliche Soll-Logik verletzt – und warum?',
            },
            image: {
              ...IMG.skippedOrderReview,
              alt: 'Causal Perspective der 974 technischen Konfigurationsaufträge mit aktiviertem Fehlermuster: roter Pfad von „Auftrag ändern (vor Freigabe)“ direkt zu „Auftrag freigeben“ (197 Fälle, 58 %) am vorgesehenen Schritt „Auftrag prüfen“ (143 Fälle, 42 %) vorbei',
              caption: 'Fehlermuster „Ignorieren“: Nach einer Auftragsänderung wird die vorgesehene Auftragsprüfung übersprungen.',
            },
            deepDive: {
              title: 'Vom Fehlermuster zur Root-Cause-Analyse',
              prompt: 'Analysiere alle Gründe, die zu einer Reklamation führen.',
              text: [
                'Die breite Ursachenanalyse startet bewusst offen. Minerva strukturiert dokumentierte Reklamationsgründe, vorgelagerte Faktoren und noch offene Hypothesen – und trennt dabei belegte Befunde klar von Ursachenhypothesen.',
                'Ein erster Schwerpunkt entsteht bei den technischen Konfigurationsaufträgen: Von 78 reklamierten technischen Aufträgen weisen 70 keine dokumentierte Auftragsprüfung auf, 8 wurden trotz Prüfung reklamiert. Bei Service ist das Bild deutlich weniger eindeutig – 43 Reklamationen ohne und 37 trotz Prüfung.',
                'Die fehlende Prüfung wird damit zu einem relevanten Analysepfad – aber noch nicht zur bewiesenen Ursache.',
              ],
              images: [
                {
                  ...IMG.minervaComplaintReasons,
                  alt: 'Minerva-Antwort zur Root-Cause-Analyse: Tabelle der fünf dokumentierten Reklamationsgründe – Serviceeinsatz nicht wie vereinbart 38,6 %, Falsche Konfiguration 33,8 %, Mengenabweichung 13,0 %, Produkt nicht passend 12,1 %, Transportschaden 2,4 % – jeweils mit den noch offenen Ursachenfragen',
                  caption: 'Minerva strukturiert die dokumentierten Reklamationsgründe und trennt belegte Befunde von offenen Ursachenhypothesen.',
                },
                {
                  ...IMG.minervaFirstCausePicture,
                  alt: 'Erstes Ursachenbild aus Minerva: 158 reklamierte Konfigurationsaufträge, davon technisch 78 (70 ohne dokumentierte Prüfung, 8 trotz Prüfung) und Service 80 (43 ohne, 37 trotz Prüfung), jeweils mit einer zu prüfenden Hypothese',
                  caption: 'Erstes Ursachenbild: Bei technischen Aufträgen fehlt in 70 von 78 Reklamationsfällen die dokumentierte Prüfung.',
                },
              ],
            },
            note: {
              title: 'Wie läuft mein Prozess? → Wo weicht er ab? → Warum?',
              text: 'Das Fehlermuster ist nicht die Ursache selbst, sondern der Startpunkt für die Root-Cause-Analyse. Die Business-Frage steht am Anfang – nicht die Bedienlogik des Analysewerkzeugs.',
            },
          },
          {
            area: 'Ursachenanalyse',
            title: 'Die erste plausible Erklärung hält der Gegenprüfung nicht stand',
            metric: '2,23 % → 35,82 %',
            metricLabel: 'Reklamationsquote zugestellter technischer Aufträge ohne Prüfung – von 0 auf mindestens 2 Sonderwerte',
            text: [
              'Das erste Ursachenbild legt eine naheliegende Erklärung nahe: Geänderte, ungeprüfte Technikaufträge werden häufiger reklamiert. Ob diese Erklärung trägt, klärt die nächste Frage an Minerva – bewusst einfach formuliert.',
            ],
            prompt:
              'Analysiere die ungeprüften technischen Aufträge genauer. Welchen Einfluss haben Sonderwerte und Änderungen vor der Freigabe auf die Reklamationsquote?',
            table: {
              caption: 'Zugestellte technische Aufträge ohne Prüfung – Reklamationsquote nach Sonderwerten',
              head: ['Sonderwerte', 'Reklamiert / Aufträge', 'Reklamationsquote'],
              rows: [
                ['0', '6 / 269', '2,23 %'],
                ['1', '40 / 186', '21,51 %'],
                ['2 oder mehr', '24 / 67', '35,82 %'],
                ['Gesamt', '70 / 522', '13,41 %'],
              ],
            },
            shift: {
              from: 'Geänderte Aufträge sind riskant.',
              to: 'Welche Aufträge waren bereits aufgrund ihrer Konfiguration riskant?',
            },
            image: {
              ...IMG.specialValuesRefinement,
              alt: 'Minerva-Tabelle zu 522 zugestellten Technikaufträgen ohne dokumentierte Prüfung: Reklamationsquote nach Sonderwerteanzahl (0: 2,23 %, 1: 21,51 %, 2 oder mehr: 35,82 %), jeweils mit und ohne Änderung vor Freigabe',
              caption: 'Gegenprüfung: Sonderwerte trennen das Risiko deutlich stärker als die pauschale Änderungs-Hypothese.',
            },
            deepDive: {
              title: 'WHY statt WHAT: welches Sondermerkmal auffällig wird',
              text: [
                'Die Zahl der Sonderwerte trennt das Risiko deutlich. Die pauschale Aussage „Änderung = Risiko“ hält der Gegenprüfung dagegen nicht allgemein stand: Bei genau einem Sonderwert liegt die Quote mit Änderung höher als ohne, bei mindestens zwei Sonderwerten kehrt sich die Richtung um.',
                'Ein weiterer Drill-down zeigt, dass auch die Art des Sondermerkmals zählt. Besonders markant ist die Kombination aus Firmware-Sonderstand, Änderung vor Freigabe und fehlender Prüfung: 11 von 25 dieser Aufträge wurden reklamiert (44,00 %), ohne Änderung 6 von 51 (11,76 %).',
              ],
              images: [
                {
                  ...IMG.specialFeaturesDrilldown,
                  alt: 'Drill-down auf einzelne Sondermerkmale bei genau einem Sonderwert: Schaltschrankmaß 17,11 %, Firmware 22,37 %, Schnittstelle 29,41 %; Firmware mit Änderung vor Freigabe 44,00 % gegenüber 11,76 % ohne Änderung',
                  caption: 'WHY statt WHAT: Nicht nur die Zahl, auch die Art des Sondermerkmals ist relevant.',
                },
                {
                  ...IMG.o2cHypothesisTree,
                  alt: 'Hypothesenbaum: zugestellte Technikaufträge ohne Prüfung (13,41 %) nach 0, 1 und mindestens 2 Sonderwerten sowie mit und ohne Änderung; bei einem Sonderwert führt der Zweig zur Firmware-Konstellation (44,00 % mit Änderung) und zur Hypothese eines unzureichenden Spezifikationsabgleichs',
                  caption: 'Verfeinertes Ursachenbild: Die Firmware-Konstellation bleibt bewusst als zu prüfende Hypothese gekennzeichnet.',
                },
              ],
            },
            note: {
              title: 'Hypothese, kein nachgewiesener Mechanismus',
              text: 'Der Änderungsdatensatz nennt nicht das tatsächlich geänderte Merkmal. Die Zahlen belegen deshalb eine auffällige Risikokombination – noch nicht den Mechanismus „Firmware wurde falsch geändert“.',
            },
          },
          {
            area: 'Prüfregel',
            title: 'Von der Ursache zur risikobasierten Prüfregel',
            metric: '≥ 1 Sonderwert',
            metricLabel: 'als Kriterium für eine priorisierte Prüfung technischer Aufträge – ohne Sonderwert ist in den Daten kein Qualitätsvorteil durch zusätzliche Prüfung erkennbar',
            text: [
              'Für die Managemententscheidung zählt am Ende nicht nur die Erklärung, sondern die Frage, wann eine Prüfung tatsächlich sinnvoll erscheint.',
              'Bei technischen Aufträgen ohne Sonderwert ist in diesen Daten kein Qualitätsvorteil durch eine zusätzliche Prüfung erkennbar. Ab einem Sonderwert unterscheiden sich geprüfte und ungeprüfte Aufträge dagegen deutlich. Auch wirtschaftlich ist die Differenz relevant: Im Demo-Datensatz liegt der hinterlegte Aufwand einer Reklamation deutlich über dem einer einzelnen Prüfung.',
            ],
            shift: {
              from: 'Wie erreichen wir eine möglichst hohe Touchless-Rate?',
              to: 'Wann schützt eine Prüfung Qualität – und wann kann ein Auftrag ohne Eingriff durchlaufen?',
            },
            deepDive: {
              title: 'Eine überprüfbare Entscheidungshypothese',
              text: [
                'Aus der Analyse entsteht keine pauschale Regel, sondern eine Hypothese, die im Pilot gemessen werden kann:',
              ],
              points: [
                {
                  title: 'Bestehende Pflicht beibehalten',
                  text: 'Wird ein Auftrag vor der Freigabe verändert, bleibt die vorgesehene Prüfung bestehen.',
                },
                {
                  title: 'Risikobasiert ergänzen',
                  text: 'Technische Aufträge mit mindestens einem Sonderwert werden zusätzlich priorisiert geprüft.',
                },
                {
                  title: 'Automatisierungspotenzial nutzen',
                  text: 'Technische Aufträge ohne Sonderwert können eher ohne zusätzliche Prüfung durchlaufen, sofern kein anderer Prüfgrund vorliegt.',
                },
              ],
            },
            note: {
              title: 'So viel Touchless wie möglich. So viel wirksame Prüfung wie nötig.',
              text: 'Die Regel wird als Pilot umgesetzt und ihre Wirkung anschließend an Touchless-Rate, Reklamationsquote, OTIF und Kosten gemessen.',
            },
          },
        ],

        aiContext: {
          heading: 'Warum KI Causal Process Mining braucht',
          lead:
            'Generative KI kann Muster schnell zusammenfassen und Maßnahmen formulieren. Für Prozessautomatisierung reicht Geschwindigkeit allein jedoch nicht.',
          blocks: [
            {
              title: 'Prozessdaten allein liefern noch keine Bedeutung',
              text: [
                'Systemdaten zeigen Werte und Ereignisse. Sie erklären aber nicht automatisch, was ein Merkmal fachlich bedeutet oder welche Regel im Unternehmen dahintersteht.',
                'Unternehmenskontext ergänzt diese Bedeutung. Causal Process Mining prüft anschließend, wie Merkmale, Prozessverhalten und Ergebnisse zusammenhängen. Minerva verbindet diese Ebenen im Dialog und macht die Analyse für den Anwender zugänglich.',
              ],
              quote: 'Prozessdaten liefern die Fakten. Unternehmenskontext liefert die Bedeutung. Causal Process Mining prüft die Ursachenhypothesen.',
            },
            {
              title: 'Automatisieren auf Basis der richtigen Analyse',
              text: [
                'Für KI-gestützte Prozessentscheidungen sind vier Dinge entscheidend: die richtige fachliche Granularität, Beziehungen zwischen Geschäftsobjekten, Unternehmenskontext und eine Analyse, die Korrelationen nicht vorschnell als Ursachen interpretiert.',
              ],
              quote: 'Einen Prozess auf Basis der falschen Analyse zu automatisieren, macht ihn nicht besser – nur schneller falsch.',
            },
          ],
          image: {
            ...IMG.minervaAgentsVsLlm,
            alt: 'Übersicht „Was Minerva-Agenten leisten, was ein LLM allein nicht kann“: Architektur, Agenten & Skills, Konfigurierbarkeit, belegte Antworten, Governance, Kontext, Kausalität und kontinuierlicher Kreislauf 24/7',
            caption: 'Was Minerva-Agenten leisten, was ein LLM allein nicht kann.',
          },
          note: 'Causal Process Mining schafft die analytische Grundlage. Minerva macht sie im Dialog nutzbar.',
        },

        measures: {
          heading: 'Vom Finding zur priorisierten Maßnahme',
          lead:
            'Ein Finding verändert noch keinen Prozess. Im Business Impact Board werden Findings nach erwarteter Wirkung, Umsetzungsaufwand, Risiko und Unsicherheit bewertet – Process Excellence und Fachbereich priorisieren anschließend gemeinsam die nächste Verbesserungsinitiative.',
          tableHeading: 'Mögliche Verbesserungsrichtungen',
          items: [
            {
              finding: 'Prüfung nach Änderungen wird häufig übersprungen',
              measure: 'Bestehende Prüfregel konsequenter umsetzen und Ursachen des Überspringens untersuchen',
              benefit: 'Qualität, Compliance, Reklamationsrisiko',
            },
            {
              finding: 'Sonderkonfigurationen zeigen deutlich höhere Risiken',
              measure: 'Technische Aufträge ab einem Sonderwert risikobasiert zur Prüfung priorisieren',
              benefit: 'Reklamationsquote, Qualität, Prüfaufwand',
            },
            {
              finding: 'Risikoarme Aufträge ohne Sonderwert',
              measure: 'Zusätzliche Prüfung gezielt reduzieren und als Pilot testen',
              benefit: 'Touchless-Rate, Durchlaufzeit, Automatisierungsgrad',
            },
            {
              finding: 'Firmware-Konstellation besonders auffällig',
              measure: 'Hypothese gezielt weiter untersuchen',
              benefit: 'Qualität, Reklamationsrisiko, Unsicherheit',
            },
            {
              finding: 'Service-Reklamationen bleiben trotz Prüfung hoch',
              measure: 'Separaten Ursachenpfad untersuchen',
              benefit: 'Servicequalität, Kundenzufriedenheit',
            },
          ],
          image: {
            ...IMG.impactBoardMatrix,
            alt: 'Business Impact Board mit fünf O2C-Findings in der Impact-/Aufwand-Matrix: drei Quick Wins, ein strategisches Finding und eines mit niedriger Priorität',
            caption: 'Business Impact Board: Findings nach Wirkung und Aufwand eingeordnet.',
          },
          extraImages: [
            {
              ...IMG.impactBoardKanban,
              alt: 'Kanban-Ansicht des Business Impact Board mit den Spalten Backlog, In Bearbeitung, Pausiert, Impact generiert und Verworfen; alle fünf Findings im Backlog',
              caption: 'Kanban: Findings wandern vom Backlog bis „Impact generiert“.',
            },
            {
              ...IMG.impactBoardQuadrangle,
              alt: 'Devil’s Quadrangle über alle Findings mit den Dimensionen Zeit, Kosten, Qualität und Komplexität sowie Impact-Timeline mit dem Kick-off-Workshop als erstem Meilenstein',
              caption: 'Devil’s Quadrangle und Impact-Timeline für die Findings.',
            },
            {
              ...IMG.impactBoardRoi,
              alt: 'ROI-Rechner im Business Impact Board: jährliches Einsparpotenzial, Umsetzungskosten, Netto-ROI im ersten Jahr, kumulative Einsparung über fünf Jahre und Einsparpotenzial je Finding',
              caption: 'ROI-Rechner: Einsparpotenzial, Umsetzungskosten und Payback je Finding – Werte aus dem Demo-Datensatz.',
            },
          ],
          note: 'Die Priorisierung ist eine fachliche Entscheidung. Minerva kann Analysewege, Kontext und Handlungsoptionen vorbereiten; Kontrolle und Entscheidungshoheit bleiben jederzeit nachvollziehbar beim Prozessverantwortlichen und Fachbereich.',
        },

        loop: {
          heading: 'Der Kreislauf: Insight → Action → Impact → Feedback',
          lead:
            'Nach der Priorisierung wird eine Maßnahme als Pilot umgesetzt und ihre Wirkung anhand derselben Prozessdaten erneut gemessen. Minerva Frontier Agents können diesen Regelkreis kontinuierlich begleiten: neue Findings erkennen, Hypothesen weiterentwickeln und die Wirkung umgesetzter Maßnahmen beobachten.',
          steps: [
            { step: 'Insight', text: 'Sonderkonfigurationen zeigen unterschiedliche Risikoprofile; „Änderung = Risiko“ reicht als Erklärung nicht aus.' },
            { step: 'Action', text: 'Pflichtprüfungen beibehalten und technische Sonderkonfigurationen risikobasiert priorisieren.' },
            { step: 'Impact', text: 'Touchless-Rate, Reklamationsquote, OTIF und Kosten erneut messen.' },
            { step: 'Feedback', text: 'Bestätigt sich die erwartete Wirkung nicht, wird die Hypothese angepasst.' },
          ],
          questions: [
            'Steigt die Touchless-Rate bei risikoarmen Aufträgen ohne Sonderwert?',
            'Sinkt die Reklamationsquote bei technischen Sonderkonfigurationen?',
            'Wird die Prüfung nach Auftragsänderungen konsequenter durchlaufen?',
            'Bleibt die OTIF-Rate stabil oder verbessert sie sich?',
            'Stehen Prüfaufwand und vermiedene Reklamationskosten in einem sinnvollen Verhältnis?',
            'Bestätigt sich die Hypothese – oder muss sie angepasst werden?',
          ],
        },

        principlesHeading: 'Vier Prinzipien für die Analyse',
        principles: [
          {
            title: 'Granularität erhalten',
            text: 'Geschäftsobjekte und ihre Beziehungen bleiben erhalten, statt den Prozess vorab auf eine einzige lineare Case-Logik zu reduzieren.',
          },
          {
            title: 'Mit der Business-Frage beginnen',
            text: 'Die Causal Perspective wird für die konkrete Fachfrage gebildet – nicht die Bedienlogik des Werkzeugs bestimmt die Analyse.',
          },
          {
            title: 'Fehlermuster von Ursachen trennen',
            text: 'Eine sichtbare Abweichung ist ein Analyseausgangspunkt, noch keine Root Cause.',
          },
          {
            title: 'Kontext einbeziehen',
            text: 'Systemdaten zeigen Werte; Unternehmenskontext erklärt ihre fachliche Bedeutung.',
          },
        ],

        conclusion: {
          heading: 'Fazit: Touchless allein ist keine Steuerungslogik',
          text: [
            'Eine hohe Touchless-Rate allein ist keine ausreichende Steuerungslogik. Entscheidend ist, wo ein manueller Eingriff keinen Mehrwert liefert und wo er einen riskanten Auftrag vor einem späteren Qualitätsproblem schützt.',
            'Causal Process Mining verbindet fachliche Soll-Logik, beobachtete Fehlermuster, Unternehmenskontext und gezielte Gegenprüfungen. Im O2C-Beispiel wird dadurch eine zunächst plausible Erklärung korrigiert: Nicht die Änderung allein trennt gute und schlechte Fälle, sondern vor allem das Risikoprofil der Sonderkonfiguration.',
            'Aus „mehr Touchless“ wird damit eine konkretere Handlungsoption: risikoarme Aufträge stärker automatisieren, technische Sonderkonfigurationen gezielt prüfen und anschließend messen, ob die Regel tatsächlich Qualität und Effizienz verbessert.',
          ],
          claim: 'Verstehen. Priorisieren. Wirksam automatisieren. Qualität schützen.',
        },

        faq: [
          {
            question: 'Was ist ein Order-to-Cash-Prozess?',
            answer:
              'Order-to-Cash (O2C) ist der End-to-End-Prozess vom Auftragseingang bis zum Zahlungsausgleich. Er umfasst Auftragserfassung, Konfiguration und Freigabe, Lieferabwicklung und Faktura, Zahlung und Mahnwesen sowie Reklamationen und Nachbearbeitung. In den operativen Daten ist O2C kein linearer Ablauf, sondern ein Netz aus Geschäftsobjekten wie Kundenauftrag, Position, Konfiguration, Lieferung, Rechnung, Zahlung und Reklamation.',
          },
          {
            question: 'Was bedeutet Touchless im Order-to-Cash-Prozess?',
            answer:
              'Ein Auftrag gilt als touchless, wenn er ohne manuellen Eingriff durch den Prozess läuft. Die Touchless-Rate misst den Anteil solcher Aufträge – im synthetischen Demo-Datensatz 46,37 %, also 1.978 von 4.266 einheitlich bewertbaren Kundenaufträgen.',
          },
          {
            question: 'Sollte die Touchless-Rate möglichst hoch sein?',
            answer:
              'Nicht um jeden Preis. Manche manuellen Schritte kosten nur Zeit, andere verhindern teure Fehler. Im O2C-Beispiel steigt die Reklamationsquote ungeprüfter technischer Aufträge mit der Zahl der Sonderwerte deutlich an. Entscheidend ist deshalb, welche Aufträge einen Menschen brauchen und welche nicht: so viel Touchless wie möglich, so viel wirksame Prüfung wie nötig.',
          },
          {
            question: 'Was misst die OTIF-Rate?',
            answer:
              'OTIF steht für „On Time In Full“: Ein Auftrag wurde termingerecht und vollständig geliefert. Im Demo-Datensatz erfüllen 3.708 von 4.266 einheitlich bewertbaren Aufträgen dieses Kriterium – die OTIF-Rate liegt damit bei 86,92 %.',
          },
          {
            question: 'Warum behandelt Noreja Abweichungen als Fehlermuster statt als Varianten?',
            answer:
              'In eventlog-basierten Ansätzen erscheint jede Abweichung schnell als eigene Variante; die Variantenanzahl wächst und die Analyse wird unübersichtlich. Noreja beschreibt den erwarteten Ablauf in der Causal Perspective und klassifiziert Verletzungen – etwa Überspringen, falsche Reihenfolge oder Nachbearbeitung – als Fehlermuster. Im O2C-Beispiel gehen 197 von 340 vor der Freigabe geänderten technischen Aufträgen ohne die vorgesehene Prüfung direkt zur Freigabe.',
          },
          {
            question: 'Ist ein Fehlermuster schon die Ursache eines Problems?',
            answer:
              'Nein. Ein Fehlermuster zeigt, wo der erwartete Ablauf verletzt wird. Es ist der Startpunkt der Root-Cause-Analyse, nicht ihr Ergebnis. Im O2C-Beispiel ist die fehlende Prüfung zunächst ein relevanter Analysepfad – erst die Gegenprüfung zeigt, dass vor allem das Risikoprofil der Sonderkonfiguration gute und schlechte Fälle trennt.',
          },
          {
            question: 'Warum ist „Änderung vor Freigabe“ nicht automatisch die Ursache von Reklamationen?',
            answer:
              'Weil die Gegenprüfung die pauschale Hypothese nicht allgemein bestätigt. Bei zugestellten technischen Aufträgen ohne Prüfung steigt die Reklamationsquote vor allem mit der Zahl der Sonderwerte – von 2,23 % ohne Sonderwert auf 21,51 % bei einem und 35,82 % bei mindestens zwei Sonderwerten. Innerhalb gleicher Sonderwerteanzahl zeigt die Änderung kein einheitliches Bild.',
          },
          {
            question: 'Welche Rolle spielt der KI-Assistent Minerva?',
            answer:
              'Minerva beantwortet fachliche Fragen im Dialog, strukturiert Reklamationsgründe, bildet Vergleichsgruppen und trennt belegte Befunde von Ursachenhypothesen. Sie verbindet Prozessdaten, Unternehmenskontext und Causal Process Mining. Die Entscheidung über Maßnahmen bleibt beim Prozessverantwortlichen und Fachbereich.',
          },
          {
            question: 'Warum braucht KI Causal Process Mining?',
            answer:
              'Generative KI kann Muster schnell zusammenfassen, unterscheidet aber nicht von selbst zwischen Korrelation und Ursache. Für KI-gestützte Prozessentscheidungen braucht es die richtige fachliche Granularität, Beziehungen zwischen Geschäftsobjekten, Unternehmenskontext und eine Analyse, die Ursachenhypothesen prüft. Einen Prozess auf Basis der falschen Analyse zu automatisieren, macht ihn nur schneller falsch.',
          },
          {
            question: 'Wie wird aus einem Finding eine Maßnahme?',
            answer:
              'Im Business Impact Board werden Findings nach erwarteter Wirkung, Umsetzungsaufwand, Risiko und Unsicherheit bewertet und priorisiert. Die gewählte Maßnahme wird als Pilot umgesetzt; danach werden Touchless-Rate, Reklamationsquote, OTIF und Kosten mit denselben Prozessdaten erneut gemessen.',
          },
          {
            question: 'Stammen die Kennzahlen aus einem echten Unternehmen?',
            answer:
              'Nein. Alle Kennzahlen stammen aus einem synthetischen Order-to-Cash-Datensatz. Sie zeigen die Analysemethode und sind keine Produktivkennzahlen eines Kunden.',
          },
        ],

        caseHeading: 'Die vollständige Case-Beschreibung',
        caseText:
          'Event Knowledge Graph, End-to-End Causal Perspective, alle fünf Findings mit ihren Analyseschritten, die Root-Cause-Analyse mit Minerva und der Weg zur risikobasierten Prüfregel – Schritt für Schritt im Noreja Help Center.',
        caseCta: 'Case im Help Center lesen',
      },

      en: {
        scenario: 'End-to-end process · Touchless order processing',
        metaTitle: 'Order-to-Cash Process: Touchless & Causal Process Mining | Noreja',
        metaDescription:
          'Order-to-cash from order entry to payment: five findings from causal process mining on touchless rate, OTIF, complaints and risk-based review rules.',
        keywords: [
          'order-to-cash',
          'O2C',
          'touchless processing',
          'touchless rate',
          'OTIF',
          'order management',
          'order review',
          'complaint management',
          'special configurations',
          'AI assistant',
          'event knowledge graph',
          'causal process mining',
          'root cause analysis',
        ],
        tagline:
          'How causal process mining shows which customer orders can run touchless – and where a targeted review protects quality.',
        intro: {
          heading: 'Touchless, but not at any price',
          text: [
            'Many order-to-cash initiatives pursue the same goals: more automation, reliable deliveries and fewer complaints. A high touchless rate initially looks like the logical target.',
            'But not every manual step is waste. Some reviews prevent errors, others really only cost time.',
          ],
          quote: 'Touchless is not a goal in itself. What matters is which orders need a human – and which do not.',
        },
        definition:
          'Order-to-cash (O2C) is the end-to-end process from order entry to payment clearing. It covers order capture and release, delivery and invoicing, payment and dunning, and complaints and rework. On a process slide O2C often looks linear – in the operational data, however, it is a network of business objects and dependencies: customer order, item, configuration, change, review, delivery, invoice, payment and complaint are all connected. Causal process mining keeps this granularity and builds the fitting causal perspective only for the concrete business question.',
        demoNote:
          'Note: the figures on this page come from a synthetic order-to-cash dataset. They illustrate the analysis method and are not production figures of any customer.',
        definitionImage: {
          ...IMG.o2cEntityGraph,
          alt: 'Event knowledge graph of the order-to-cash process: the customer order at the centre, connected to order entry, credit block, order change, order review, release, order item and configuration, complaint and credit note, delivery with delivery note, picking, goods issue, shipping, transport and proof of delivery, and invoice with payment, dunning and write-off',
          caption:
            'Event knowledge graph of the O2C process: business objects and their relationships are preserved – complexity is reduced during analysis, not already at data import.',
        },

        keyFacts: [
          {
            value: '4,500',
            label: 'Customer orders',
            detail: 'entire synthetic O2C dataset',
          },
          {
            value: '46.37%',
            label: 'Touchless rate',
            detail: '1,978 of 4,266 consistently assessable orders',
          },
          {
            value: '86.92%',
            label: 'OTIF rate',
            detail: '3,708 of 4,266 consistently assessable orders',
          },
          {
            value: '207',
            label: 'Orders with complaints',
            detail: '4.60% of all 4,500 orders',
          },
          {
            value: '76.33%',
            label: 'Complaints from configurations',
            detail: 'technical and service configurations – at only 35.42% of the order volume',
          },
          {
            value: '197 / 340',
            label: 'Changes without review',
            detail: 'orders changed before release go straight to release (about 58%)',
          },
        ],

        phasesHeading: 'The process in three phases',
        phasesLead:
          'The end-to-end causal perspective brings order entry, delivery, invoice, payment and complaint together in one business view. Complexity is reduced during analysis – not already at data import.',
        phasesImage: {
          ...IMG.o2cCausalPerspective,
          alt: 'End-to-end causal perspective of the order-to-cash process from order entry through customer order, credit block, order change, order review and release, delivery with picking, shipping and transport, to invoice, payment clearing, complaint, credit note and write-off',
          caption: 'End-to-end causal perspective of the O2C process from order entry to payment and complaint.',
        },
        phases: [
          {
            title: 'Order entry, configuration & release',
            summary:
              'Orders are captured automatically or manually and created as a customer order with items and configuration. Depending on the order, a credit check, changes before release and an order review follow before the order is released.',
            steps: [
              'Create order entry',
              'Create customer order',
              'Order item created',
              'Configuration created',
              'Change order (before release)',
              'Review order',
              'Release order',
            ],
            objects: ['Customer order', 'Order item', 'Configuration', 'Order change', 'Order review', 'Credit check'],
            question: 'Which orders can be released automatically – and which need a review because of their risk?',
            image: {
              ...IMG.orderEntryRelease,
              alt: 'Order entry process graph: automatic and manual order capture, create customer order, order item and configuration, credit blocks, change order (before release), review order and release order',
              caption: 'Order entry, configuration, change, review and release.',
            },
          },
          {
            title: 'Delivery & invoicing',
            summary:
              'After release, delivery starts with the delivery note. Picking and goods issue, shipping, and transport and delivery run as separate strands with their own objects and join again in the invoice.',
            strands: [
              { name: 'Picking', steps: ['Create delivery note', 'Pick order', 'Post goods issue'] },
              { name: 'Shipping', steps: ['Create shipment', 'Send shipping notification'] },
              { name: 'Transport & delivery', steps: ['Prepare transport', 'Receive proof of delivery'] },
            ],
            objects: ['Customer order', 'Delivery', 'Shipment', 'Transport', 'Proof of delivery', 'Invoice'],
            question: 'Where do deviations in delivery reliability and lead time arise – in your own flow or in connected delivery and transport objects?',
            image: {
              ...IMG.deliveryInvoicing,
              alt: 'Delivery process graph with a time axis: from the customer order via delivery note, picking and goods issue, shipment and shipping notification, and transport and proof of delivery to the invoice',
              caption: 'Delivery from the delivery note through picking and transport to the invoice.',
            },
          },
          {
            title: 'Payment, dunning & complaint',
            summary:
              'After invoicing, the process leads straight to payment clearing or runs through payment reminder, dunning, credit note or write-off. Complaints form an additional business path.',
            strands: [
              { name: 'Payment', steps: ['Create invoice', 'Payment cleared'] },
              { name: 'Dunning', steps: ['Send payment reminder', 'Dunning notice', 'Final dunning notice', 'Write off receivable'] },
              { name: 'Complaint', steps: ['Complaint recorded', 'Credit note issued (no payment)'] },
            ],
            objects: ['Invoice', 'Payment', 'Receivable', 'Credit note', 'Complaint'],
            question: 'Which upstream process conditions explain complaints and other downstream effects?',
            image: {
              ...IMG.paymentDunningComplaints,
              alt: 'Process graph after the invoice: direct payment clearing (83%), payment reminder, dunning and final dunning up to the write-off, and complaint with credit note; path info, happy-path highlighting and error patterns are shown',
              caption: 'Payment, dunning and complaint paths after invoicing.',
            },
          },
        ],
        objectsNote:
          'A customer order can have several items and configurations, trigger several deliveries and be closed through invoice, payment, dunning or complaint. The figures on this page are therefore measured at customer-order level – without multiple weighting through items or partial deliveries.',

        findingsHeading: 'Five findings along the order-to-cash process',
        findingsLead:
          'The findings lead from the management KPI to a testable review rule. Each one shifts the question from “What happened?” to “Why did it happen – and what follows from it?”.',
        findings: [
          {
            area: 'Touchless',
            title: 'Touchless shows the what – but not yet the why',
            metric: '46.37%',
            metricLabel: 'touchless rate: 1,978 of 4,266 consistently assessable orders run without manual intervention',
            text: [
              'At 46.37%, not even every second assessed order runs fully touchless. The obvious reaction would be to remove as many manual steps as possible.',
              'But the KPI does not say which intervention is superfluous and which protects quality. The same is true of the other management KPIs at order level: the OTIF rate is 86.92% and 207 orders received complaints – the result is visible, its cause is not.',
            ],
            shift: {
              from: 'How do we remove more manual steps?',
              to: 'Which manual steps add no value – and which protect a risky order from a costly error?',
            },
            image: {
              ...IMG.o2cKpiReport,
              alt: 'Order-to-cash KPI report on customer orders: touchless rate 46.37% (1,978 of 4,266 assessed orders), OTIF rate 86.92% (3,708 of 4,266) and complaint rate 4.85% (207 of 4,266)',
              caption:
                'Management KPIs at order level. The complaint rate here refers to 4,266 assessed orders (4.85%); relative to all 4,500 orders it is 4.60%.',
            },
          },
          {
            area: 'Complaints',
            title: 'Complaints concentrate on configured orders',
            metric: '76.33%',
            metricLabel: 'of all complaints come from technical and service configurations – at only 35.42% of the order volume',
            text: [
              '207 of 4,500 orders received a complaint (4.60%). The complaint rate differs markedly by order type, though: from 1.69% for standard products through 8.01% for technical configurations to 12.90% for service configurations.',
              'The complaint reasons are concentrated too: “service visit not as agreed” and “wrong configuration” together account for about 72.5% of the documented reasons.',
            ],
            table: {
              caption: 'Complaint rate by order type',
              head: ['Order type', 'Orders', 'Complaints', 'Rate', 'Share of all complaints'],
              rows: [
                ['Standard product', '2,906', '49', '1.69%', '23.67%'],
                ['Technical configuration', '974', '78', '8.01%', '37.68%'],
                ['Service configuration', '620', '80', '12.90%', '38.65%'],
                ['Total', '4,500', '207', '4.60%', '100%'],
              ],
            },
            shift: {
              from: 'Why do we have 4.6% complaints?',
              to: 'Which order types and characteristics separate risky cases from uncritical ones?',
            },
            image: {
              ...IMG.complaintsManagementView,
              alt: 'Management dashboard “complaints at a glance”: complaint rate 4.60% (207 of 4,500 orders), rate by order type – standard product 1.69%, technical configuration 8.01%, service configuration 12.90% – and complaint reasons, led by “service visit not as agreed” and “wrong configuration”',
              caption: 'Complaints at a glance: rate by order type and complaint reasons.',
            },
          },
          {
            area: 'Error pattern',
            title: 'Not every error is a new variant',
            metric: '197 / 340',
            metricLabel: 'technical orders changed before release go straight to release without the intended order review (about 58%)',
            text: [
              'Technical orders follow a clear business rule: if an order is changed before its release, an order review is required afterwards – order change → order review → release. Of 340 changed orders, however, only 143 follow this review path; 197 go straight to release.',
              'Noreja does not treat such deviations as additional process variants but as error patterns. The relevant variants stay manageable while deviations are analysed separately and specifically. In classic event-log-based process mining approaches, by contrast, every deviation quickly appears as a variant of its own – the number of variants grows sharply and the analysis becomes confusing.',
              'The causal perspective describes the expected flow. Error patterns show where this flow is violated – for example by skipping, wrong order, rework, delay, batching or open cases.',
            ],
            shift: {
              from: 'Which new variant is this?',
              to: 'Where is the business logic violated – and why?',
            },
            image: {
              ...IMG.skippedOrderReview,
              alt: 'Causal perspective of the 974 technical configuration orders with the error pattern view active: red path from “change order (before release)” straight to “release order” (197 cases, 58%), bypassing the intended “review order” step (143 cases, 42%)',
              caption: 'Error pattern “ignore”: after an order change, the intended order review is skipped.',
            },
            deepDive: {
              title: 'From error pattern to root cause analysis',
              prompt: 'Analyse all reasons that lead to a complaint.',
              text: [
                'The broad cause analysis deliberately starts open. Minerva structures documented complaint reasons, upstream factors and open hypotheses – and clearly separates documented findings from cause hypotheses.',
                'A first focus emerges among the technical configuration orders: of 78 technical orders with complaints, 70 have no documented order review and 8 received a complaint despite a review. For service orders the picture is much less clear – 43 complaints without and 37 despite a review.',
                'The missing review thus becomes a relevant path of analysis – but not yet a proven cause.',
              ],
              images: [
                {
                  ...IMG.minervaComplaintReasons,
                  alt: 'Minerva answer on root cause analysis: table of the five documented complaint reasons – service visit not as agreed 38.6%, wrong configuration 33.8%, quantity deviation 13.0%, product not suitable 12.1%, transport damage 2.4% – each with the open cause questions',
                  caption: 'Minerva structures the documented complaint reasons and separates documented findings from open cause hypotheses.',
                },
                {
                  ...IMG.minervaFirstCausePicture,
                  alt: 'First picture of causes from Minerva: 158 configuration orders with complaints, of which 78 technical (70 without documented review, 8 despite review) and 80 service (43 without, 37 despite review), each with a hypothesis to be tested',
                  caption: 'First picture of causes: for technical orders, 70 of 78 complaint cases have no documented review.',
                },
              ],
            },
            note: {
              title: 'How does my process run? → Where does it deviate? → Why?',
              text: 'The error pattern is not the cause itself but the starting point for root cause analysis. The business question comes first – not the operating logic of the analysis tool.',
            },
          },
          {
            area: 'Root cause analysis',
            title: 'The first plausible explanation does not survive the cross-check',
            metric: '2.23% → 35.82%',
            metricLabel: 'complaint rate of delivered technical orders without review – from 0 to at least 2 special values',
            text: [
              'The first picture of causes suggests an obvious explanation: changed, unreviewed technical orders receive more complaints. Whether this explanation holds is answered by the next question to Minerva – deliberately kept simple.',
            ],
            prompt:
              'Analyse the unreviewed technical orders in more detail. What influence do special values and changes before release have on the complaint rate?',
            table: {
              caption: 'Delivered technical orders without review – complaint rate by special values',
              head: ['Special values', 'Complaints / orders', 'Complaint rate'],
              rows: [
                ['0', '6 / 269', '2.23%'],
                ['1', '40 / 186', '21.51%'],
                ['2 or more', '24 / 67', '35.82%'],
                ['Total', '70 / 522', '13.41%'],
              ],
            },
            shift: {
              from: 'Changed orders are risky.',
              to: 'Which orders were already risky because of their configuration?',
            },
            image: {
              ...IMG.specialValuesRefinement,
              alt: 'Minerva table on 522 delivered technical orders without documented review: complaint rate by number of special values (0: 2.23%, 1: 21.51%, 2 or more: 35.82%), each with and without a change before release',
              caption: 'Cross-check: special values separate the risk much more clearly than the blanket change hypothesis.',
            },
            deepDive: {
              title: 'WHY instead of WHAT: which special feature stands out',
              text: [
                'The number of special values clearly separates the risk. The blanket statement “change = risk”, by contrast, does not generally survive the cross-check: with exactly one special value the rate is higher with a change than without, with two or more special values the direction reverses.',
                'A further drill-down shows that the type of special feature matters too. The combination of a special firmware version, a change before release and a missing review stands out in particular: 11 of 25 of these orders received a complaint (44.00%), compared with 6 of 51 without a change (11.76%).',
              ],
              images: [
                {
                  ...IMG.specialFeaturesDrilldown,
                  alt: 'Drill-down on individual special features with exactly one special value: control cabinet dimensions 17.11%, firmware 22.37%, interface 29.41%; firmware with a change before release 44.00% versus 11.76% without a change',
                  caption: 'WHY instead of WHAT: not only the number but also the type of special feature matters.',
                },
                {
                  ...IMG.o2cHypothesisTree,
                  alt: 'Hypothesis tree: delivered technical orders without review (13.41%) split by 0, 1 and at least 2 special values and with or without a change; with one special value the branch leads to the firmware constellation (44.00% with a change) and to the hypothesis of an insufficient specification check',
                  caption: 'Refined picture of causes: the firmware constellation is deliberately marked as a hypothesis still to be tested.',
                },
              ],
            },
            note: {
              title: 'A hypothesis, not a proven mechanism',
              text: 'The change record does not name the feature that was actually changed. The figures therefore show a conspicuous risk combination – not yet the mechanism “the firmware was changed incorrectly”.',
            },
          },
          {
            area: 'Review rule',
            title: 'From cause to a risk-based review rule',
            metric: '≥ 1 special value',
            metricLabel: 'as the criterion for a prioritised review of technical orders – without a special value the data show no quality benefit from an additional review',
            text: [
              'For the management decision, what ultimately counts is not only the explanation but the question of when a review actually makes sense.',
              'For technical orders without a special value, these data show no quality benefit from an additional review. From one special value onwards, however, reviewed and unreviewed orders differ clearly. The difference also matters economically: in the demo dataset, the stored effort of a complaint is well above that of a single review.',
            ],
            shift: {
              from: 'How do we reach the highest possible touchless rate?',
              to: 'When does a review protect quality – and when can an order run through without intervention?',
            },
            deepDive: {
              title: 'A testable decision hypothesis',
              text: [
                'The analysis does not produce a blanket rule but a hypothesis that can be measured in a pilot:',
              ],
              points: [
                {
                  title: 'Keep the existing obligation',
                  text: 'If an order is changed before release, the intended review remains in place.',
                },
                {
                  title: 'Add risk-based reviews',
                  text: 'Technical orders with at least one special value are additionally reviewed with priority.',
                },
                {
                  title: 'Use the automation potential',
                  text: 'Technical orders without a special value can more readily run through without an additional review, provided there is no other reason for one.',
                },
              ],
            },
            note: {
              title: 'As much touchless as possible. As much effective review as necessary.',
              text: 'The rule is implemented as a pilot and its effect is then measured against touchless rate, complaint rate, OTIF and cost.',
            },
          },
        ],

        aiContext: {
          heading: 'Why AI needs causal process mining',
          lead:
            'Generative AI can summarise patterns and formulate measures quickly. For process automation, however, speed alone is not enough.',
          blocks: [
            {
              title: 'Process data alone does not carry meaning',
              text: [
                'System data shows values and events. It does not automatically explain what a characteristic means in business terms or which company rule lies behind it.',
                'Company context adds this meaning. Causal process mining then tests how characteristics, process behaviour and outcomes are related. Minerva connects these levels in dialogue and makes the analysis accessible to the user.',
              ],
              quote: 'Process data provides the facts. Company context provides the meaning. Causal process mining tests the cause hypotheses.',
            },
            {
              title: 'Automating on the basis of the right analysis',
              text: [
                'Four things are decisive for AI-supported process decisions: the right business granularity, relationships between business objects, company context and an analysis that does not prematurely read correlations as causes.',
              ],
              quote: 'Automating a process on the basis of the wrong analysis does not make it better – only wrong faster.',
            },
          ],
          image: {
            ...IMG.minervaAgentsVsLlm,
            alt: 'Overview “What Minerva agents do that an LLM alone cannot”: architecture, agents and skills, configurability, evidenced answers, governance, context, causality and a continuous 24/7 loop',
            caption: 'What Minerva agents do that an LLM alone cannot (in German).',
          },
          note: 'Causal process mining provides the analytical foundation. Minerva makes it usable in dialogue.',
        },

        measures: {
          heading: 'From finding to prioritised measure',
          lead:
            'A finding does not change a process yet. In the Business Impact Board, findings are rated by expected impact, implementation effort, risk and uncertainty – process excellence and the business then prioritise the next improvement initiative together.',
          tableHeading: 'Possible improvement directions',
          items: [
            {
              finding: 'Review after changes is often skipped',
              measure: 'Enforce the existing review rule more consistently and investigate why it is skipped',
              benefit: 'Quality, compliance, complaint risk',
            },
            {
              finding: 'Special configurations show much higher risks',
              measure: 'Prioritise technical orders with at least one special value for a risk-based review',
              benefit: 'Complaint rate, quality, review effort',
            },
            {
              finding: 'Low-risk orders without a special value',
              measure: 'Reduce additional reviews specifically and test this as a pilot',
              benefit: 'Touchless rate, lead time, degree of automation',
            },
            {
              finding: 'Firmware constellation particularly conspicuous',
              measure: 'Investigate the hypothesis further in a targeted way',
              benefit: 'Quality, complaint risk, uncertainty',
            },
            {
              finding: 'Service complaints stay high despite review',
              measure: 'Investigate a separate cause path',
              benefit: 'Service quality, customer satisfaction',
            },
          ],
          image: {
            ...IMG.impactBoardMatrix,
            alt: 'Business Impact Board with five O2C findings in the impact/effort matrix: three quick wins, one strategic finding and one with low priority',
            caption: 'Business Impact Board: findings placed by impact and effort.',
          },
          extraImages: [
            {
              ...IMG.impactBoardKanban,
              alt: 'Kanban view of the Business Impact Board with the columns backlog, in progress, paused, impact generated and discarded; all five findings in the backlog',
              caption: 'Kanban: findings move from the backlog to “impact generated”.',
            },
            {
              ...IMG.impactBoardQuadrangle,
              alt: 'Devil’s Quadrangle across all findings with the dimensions time, cost, quality and complexity, and an impact timeline with the kick-off workshop as the first milestone',
              caption: 'Devil’s Quadrangle and impact timeline for the findings.',
            },
            {
              ...IMG.impactBoardRoi,
              alt: 'ROI calculator in the Business Impact Board: annual savings potential, implementation cost, net ROI in year one, cumulative savings over five years and savings potential per finding',
              caption: 'ROI calculator: savings potential, implementation cost and payback per finding – values from the demo dataset.',
            },
          ],
          note: 'Prioritisation is a business decision. Minerva can prepare analysis paths, context and options; control and decision-making authority stay traceably with the process owner and the business at all times.',
        },

        loop: {
          heading: 'The loop: Insight → Action → Impact → Feedback',
          lead:
            'After prioritisation, a measure is implemented as a pilot and its effect is measured again against the same process data. Minerva Frontier Agents can accompany this loop continuously: spotting new findings, developing hypotheses further and observing the effect of implemented measures.',
          steps: [
            { step: 'Insight', text: 'Special configurations show different risk profiles; “change = risk” is not enough as an explanation.' },
            { step: 'Action', text: 'Keep mandatory reviews and prioritise technical special configurations on a risk basis.' },
            { step: 'Impact', text: 'Measure touchless rate, complaint rate, OTIF and cost again.' },
            { step: 'Feedback', text: 'If the expected effect is not confirmed, the hypothesis is adjusted.' },
          ],
          questions: [
            'Does the touchless rate rise for low-risk orders without a special value?',
            'Does the complaint rate fall for technical special configurations?',
            'Is the review after order changes carried out more consistently?',
            'Does the OTIF rate stay stable or improve?',
            'Are review effort and avoided complaint costs in a sensible proportion?',
            'Is the hypothesis confirmed – or does it need adjusting?',
          ],
        },

        principlesHeading: 'Four principles behind the analysis',
        principles: [
          {
            title: 'Keep granularity',
            text: 'Business objects and their relationships are preserved instead of reducing the process up front to a single linear case logic.',
          },
          {
            title: 'Start with the business question',
            text: 'The causal perspective is built for the concrete business question – the operating logic of the tool does not drive the analysis.',
          },
          {
            title: 'Separate error patterns from causes',
            text: 'A visible deviation is a starting point for analysis, not yet a root cause.',
          },
          {
            title: 'Include context',
            text: 'System data shows values; company context explains what they mean in business terms.',
          },
        ],

        conclusion: {
          heading: 'Conclusion: touchless alone is no control logic',
          text: [
            'A high touchless rate alone is not a sufficient control logic. What matters is where a manual intervention adds no value and where it protects a risky order from a later quality problem.',
            'Causal process mining connects the business target logic, observed error patterns, company context and targeted cross-checks. In the O2C example this corrects an initially plausible explanation: it is not the change alone that separates good from bad cases, but above all the risk profile of the special configuration.',
            '“More touchless” thus becomes a more concrete course of action: automate low-risk orders more, review technical special configurations specifically, and then measure whether the rule actually improves quality and efficiency.',
          ],
          claim: 'Understand. Prioritise. Automate effectively. Protect quality.',
        },

        faq: [
          {
            question: 'What is an order-to-cash process?',
            answer:
              'Order-to-cash (O2C) is the end-to-end process from order entry to payment clearing. It covers order capture, configuration and release, delivery and invoicing, payment and dunning, and complaints and rework. In the operational data O2C is not a linear flow but a network of business objects such as customer order, item, configuration, delivery, invoice, payment and complaint.',
          },
          {
            question: 'What does touchless mean in order-to-cash?',
            answer:
              'An order counts as touchless when it runs through the process without manual intervention. The touchless rate measures the share of such orders – 46.37% in the synthetic demo dataset, i.e. 1,978 of 4,266 consistently assessable customer orders.',
          },
          {
            question: 'Should the touchless rate be as high as possible?',
            answer:
              'Not at any price. Some manual steps only cost time, others prevent costly errors. In the O2C example, the complaint rate of unreviewed technical orders rises markedly with the number of special values. What matters is therefore which orders need a human and which do not: as much touchless as possible, as much effective review as necessary.',
          },
          {
            question: 'What does the OTIF rate measure?',
            answer:
              'OTIF stands for “on time in full”: an order was delivered on schedule and complete. In the demo dataset, 3,708 of 4,266 consistently assessable orders meet this criterion – an OTIF rate of 86.92%.',
          },
          {
            question: 'Why does Noreja treat deviations as error patterns rather than variants?',
            answer:
              'In event-log-based approaches every deviation quickly appears as a variant of its own; the number of variants grows and the analysis becomes confusing. Noreja describes the expected flow in the causal perspective and classifies violations – such as skipping, wrong order or rework – as error patterns. In the O2C example, 197 of 340 technical orders changed before release go straight to release without the intended review.',
          },
          {
            question: 'Is an error pattern already the cause of a problem?',
            answer:
              'No. An error pattern shows where the expected flow is violated. It is the starting point of root cause analysis, not its result. In the O2C example the missing review is first a relevant path of analysis – only the cross-check shows that it is above all the risk profile of the special configuration that separates good from bad cases.',
          },
          {
            question: 'Why is a change before release not automatically the cause of complaints?',
            answer:
              'Because the cross-check does not generally confirm the blanket hypothesis. For delivered technical orders without review, the complaint rate rises above all with the number of special values – from 2.23% without a special value to 21.51% with one and 35.82% with two or more. Within the same number of special values, the change shows no consistent picture.',
          },
          {
            question: 'What role does the AI assistant Minerva play?',
            answer:
              'Minerva answers business questions in dialogue, structures complaint reasons, forms comparison groups and separates documented findings from cause hypotheses. It connects process data, company context and causal process mining. The decision about measures stays with the process owner and the business.',
          },
          {
            question: 'Why does AI need causal process mining?',
            answer:
              'Generative AI can summarise patterns quickly but does not by itself distinguish correlation from cause. AI-supported process decisions need the right business granularity, relationships between business objects, company context and an analysis that tests cause hypotheses. Automating a process on the basis of the wrong analysis only makes it wrong faster.',
          },
          {
            question: 'How does a finding become a measure?',
            answer:
              'In the Business Impact Board, findings are rated and prioritised by expected impact, implementation effort, risk and uncertainty. The chosen measure is implemented as a pilot; afterwards touchless rate, complaint rate, OTIF and cost are measured again with the same process data.',
          },
          {
            question: 'Are the figures from a real company?',
            answer:
              'No. All figures come from a synthetic order-to-cash dataset. They illustrate the analysis method and are not production figures of any customer.',
          },
        ],

        caseHeading: 'The full case description',
        caseText:
          'Event knowledge graph, end-to-end causal perspective, all five findings with their analysis steps, the root cause analysis with Minerva and the path to a risk-based review rule – step by step in the Noreja Help Center (in German).',
        caseCta: 'Read the case in the Help Center',
      },
    },
  },
  {
    id: 'plan-to-produce',
    name: 'Plan-to-Produce',
    dateModified: '2026-11-04',
    content: {
      de: {
        scenario: 'End-to-End-Prozess · Fertigung im Sondermaschinenbau',
        metaTitle: 'Plan-to-Produce: Process Mining im Sondermaschinenbau | Noreja',
        metaDescription:
          'Plan-to-Produce vom Produktionsauftrag bis zur Auslieferung: Plan-Ist-Vergleich je Arbeitsplatz, Wartezeiten und gebundenes Kapital im Sondermaschinenbau.',
        keywords: [
          'Plan-to-Produce',
          'Process Mining Fertigung',
          'Process Mining Produktion',
          'Sondermaschinenbau',
          'Plan-Ist-Vergleich Fertigung',
          'Termintreue Arbeitsplatz',
          'Wartezeitenanalyse',
          'Liegezeiten Fertigung',
          'Durchlaufzeit Fertigung',
          'Work in Progress',
          'gebundenes Kapital Umlaufbestand',
        ],
        tagline:
          'Vom Produktionsauftrag bis zur ausgelieferten Maschine: wie Process Intelligence Soll- und Ist-Termine je Arbeitsplatz vergleicht, Wartezeiten zwischen Arbeitsplätzen findet und das dabei gebundene Kapital sichtbar macht.',
        workInProgress:
          'Diese Seite ist in Arbeit: Screenshots aus der Analyse in Noreja folgen in Kürze. Die Kennzahlen sind Beispielwerte eines synthetischen Szenarios.',
        definition:
          'Plan-to-Produce ist der End-to-End-Prozess von der Fertigungsplanung bis zum fertigen Endprodukt. Im Sondermaschinenbau umfasst er Fertigungsplanung und Kalkulation, Produktionsaufträge für Vorfertigung und Unterbaugruppen sowie Endmontage und Auslieferung. Weil jede Maschine ein Kundenprojekt mit Losgröße 1 ist, laufen viele Fertigungsaufträge parallel über gemeinsame Arbeitsplätze und müssen zur Endmontage wieder zusammenkommen. Noreja misst diesen Ablauf auf Ebene des einzelnen Arbeitsgangs: Soll- und Ist-Termine, Wartezeiten zwischen Arbeitsplätzen und das dabei gebundene Kapital.',
        demoNote:
          'Hinweis: Alle Kennzahlen sind Beispielwerte eines synthetischen Demonstrationsszenarios. Sie veranschaulichen Analysewege und Methoden und sind keine Produktivkennzahlen eines Kunden.',

        keyFacts: [
          {
            value: '41 %',
            label: 'Arbeitsgänge mit Startverzug',
            detail: 'beginnen mehr als einen Arbeitstag nach dem Soll-Start laut Arbeitsplan',
          },
          {
            value: '78 %',
            label: 'Liegezeit in der Durchlaufzeit',
            detail: 'von Vorfertigung und Baugruppenmontage entfallen auf Warten zwischen Arbeitsplätzen',
          },
          {
            value: '≈ 3,1 Mio. €',
            label: 'Gebundenes Kapital',
            detail: 'durchschnittlicher Materialbestand an Arbeitsplätzen und Pufferflächen (Work in Progress)',
          },
          {
            value: '46 %',
            label: 'Endmontage wartet auf den Schaltschrank',
            detail: 'der Kundenprojekte, in denen der Schaltschrank als letzte Unterbaugruppe fertig wird',
          },
        ],

        phasesHeading: 'Der Prozess in drei Phasen',
        phasesLead:
          'Ein Kundenprojekt zerfällt nach der Planung in viele Fertigungsaufträge, die parallel über gemeinsame Arbeitsplätze laufen und sich zur Endmontage wieder treffen. Gemessen wird auf jeder Ebene: Arbeitsgang, Arbeitsplatz, Fertigungsauftrag und Kundenprojekt.',
        phases: [
          {
            title: 'Fertigungsplanung & Kalkulation',
            summary:
              'Aus dem freigegebenen Kundenprojekt entstehen Fertigungsstückliste und Arbeitsplan. Die Vorkalkulation bewertet Material und Vorgabezeiten, die Terminierung legt für jeden Arbeitsgang Soll-Start und Soll-Ende am jeweiligen Arbeitsplatz fest. Mit der Freigabe der Produktionsaufträge wird der Plan verbindlich.',
            steps: [
              'Kundenprojekt freigegeben',
              'Fertigungsstückliste erstellt',
              'Arbeitsplan erstellt',
              'Vorkalkulation abgeschlossen',
              'Terminierung & Kapazitätsplanung',
              'Produktionsauftrag freigegeben',
            ],
            objects: ['Kundenprojekt', 'Stückliste', 'Arbeitsplan', 'Arbeitsgang', 'Vorkalkulation', 'Produktionsauftrag'],
            question: 'Sind die Vorgabezeiten im Arbeitsplan realistisch – und wo werden sie systematisch unterschätzt?',
          },
          {
            title: 'Produktionsauftrag, Vorfertigung & Unterbaugruppen',
            summary:
              'Mit der Freigabe der Produktionsaufträge wird Material an die Arbeitsplätze bereitgestellt. Mechanische Teile, Schaltschrank und Unterbaugruppen entstehen in parallelen Strängen, die sich dieselben Arbeitsplätze teilen. Jeder Arbeitsgang wird mit Ist-Start und Ist-Ende zurückgemeldet, jede Materialbewegung verändert den Bestandswert am Arbeitsplatz.',
            strands: [
              {
                name: 'Mechanische Vorfertigung',
                steps: ['Materialbereitstellung', 'Zuschnitt / Sägen', 'Fräsen am Bearbeitungszentrum', 'Drehen', 'Schweißen', 'Lackieren'],
              },
              {
                name: 'Elektro & Schaltschrank',
                steps: ['Elektrokonstruktion freigegeben', 'Kommissionierung Elektromaterial', 'Schaltschrankbau', 'Verdrahtung & Prüfung'],
              },
              {
                name: 'Unterbaugruppen',
                steps: ['Kommissionierung Teile & Zukaufteile', 'Baugruppenmontage', 'Baugruppenprüfung', 'Einlagerung Pufferfläche'],
              },
            ],
            objects: ['Produktionsauftrag', 'Arbeitsgang', 'Arbeitsplatz', 'Rückmeldung', 'Material', 'Bestand', 'Unterbaugruppe', 'Lackiercharge'],
            question: 'Wo warten Bauteile zwischen zwei Arbeitsplätzen – und wie viel Kapital bindet das?',
          },
          {
            title: 'Endmontage & Auslieferung',
            summary:
              'Erst wenn alle Unterbaugruppen bereitstehen, beginnt die Endmontage. Es folgen Inbetriebnahme und Werksabnahme mit dem Kunden, danach wird die Maschine für den Transport vorbereitet und ausgeliefert. Die Nachkalkulation vergleicht die tatsächlichen Kosten mit der Vorkalkulation.',
            steps: [
              'Unterbaugruppen vollständig',
              'Endmontage Start',
              'Endmontage Ende',
              'Inbetriebnahme',
              'Werksabnahme (FAT)',
              'Verpackung & Versand',
              'Nachkalkulation',
            ],
            objects: ['Endmontageauftrag', 'Unterbaugruppe', 'Abnahmeprotokoll', 'Lieferung', 'Nachkalkulation'],
            question: 'Welche Unterbaugruppe hält den Start der Endmontage auf – und was bedeutet das für den Liefertermin?',
          },
        ],
        objectsNote:
          'Ein Kundenprojekt hat viele Fertigungsaufträge, ein Fertigungsauftrag viele Arbeitsgänge, ein Arbeitsplatz bearbeitet Teile aus vielen Projekten, und eine Lackiercharge bündelt Teile aus unterschiedlichen Aufträgen. Genau diese Beziehungen bleiben im Event Knowledge Graph erhalten – nur so lässt sich jede Wartezeit bis zum betroffenen Bauteil und Kundenprojekt zurückverfolgen.',

        contextObjects: {
          heading: 'Kontext, der die Fertigungsdaten erklärt',
          lead:
            'Nicht jede Information, die eine Abweichung erklärt, steht im Produktionsauftrag. Diese Kontextobjekte reichern die Analyse an, ohne Teil des eigentlichen Ablaufs zu sein.',
          items: [
            {
              name: 'Schichtkalender',
              text: 'Zeigt, ob ein Arbeitsplatz zum Soll-Start überhaupt besetzt war – und trennt Wartezeit aus Kapazitätsmangel von Wartezeit aus Ablaufgründen.',
            },
            {
              name: 'Maschinenstörung',
              text: 'Stillstände und Wartungsfenster aus der Instandhaltung erklären Dauerabweichungen, die nicht an der Vorgabezeit liegen.',
            },
            {
              name: 'Konstruktionsänderung',
              text: 'Änderungsaufträge aus dem PLM-System zeigen, welche Fertigungsaufträge nach der Freigabe noch einmal angepasst wurden.',
            },
            {
              name: 'Qualitätsmeldung',
              text: 'Prüfbefunde und Nacharbeitsaufträge erklären, warum Teile auf einen vorherigen Arbeitsplatz zurückspringen.',
            },
            {
              name: 'Zukaufteil-Bestellung',
              text: 'Die Verbindung zum Purchase-to-Pay-Prozess zeigt, ob eine Montage auf ein verspätetes Zukaufteil wartet.',
            },
            {
              name: 'Liefertermin',
              text: 'Der zugesagte Liefertermin des Kundenprojekts macht aus einem Startverzug am Arbeitsplatz ein Terminrisiko für den Kunden.',
            },
          ],
        },

        findingsHeading: 'Fünf Findings: messen, verstehen, optimieren',
        findingsLead:
          'Die Anwendungsfälle bauen aufeinander auf: Der Plan-Ist-Vergleich zeigt, wo der Plan nicht hält, die Wartezeitenanalyse, wo Bauteile liegen, und die Bestandswerte, was das kostet. Daraus folgen die Hebel für Endmontage und Kalkulation.',
        findings: [
          {
            area: 'Termintreue',
            title: 'Verspäteter Start ist nicht dasselbe wie zu lange Bearbeitung',
            metric: '41 %',
            metricLabel: 'der Arbeitsgänge beginnen mehr als einen Arbeitstag nach dem Soll-Start',
            text: [
              'Für jeden Arbeitsgang stehen im Arbeitsplan Soll-Start und Soll-Ende, aus den Rückmeldungen der Betriebsdatenerfassung kommen Ist-Start und Ist-Ende. Statt nur zu fragen, ob ein Auftrag zu spät fertig wird, zerlegt die Analyse die Abweichung in zwei Größen: den Startverzug (Ist-Start gegenüber Soll-Start) und die Dauerabweichung (Ist-Dauer gegenüber Soll-Dauer).',
              'Beide Größen verlangen unterschiedliche Maßnahmen. Ein Arbeitsgang, der zu spät beginnt, wartet auf Vorgänger, Material oder Kapazität – die Ursache liegt vor dem Arbeitsplatz. Ein Arbeitsgang, der pünktlich beginnt und zu lange dauert, deutet auf knappe Vorgabezeiten, Rüstaufwand oder Nacharbeit am Arbeitsplatz selbst.',
              'Im Beispiel zeigen sich genau diese zwei Profile: Das 5-Achs-Bearbeitungszentrum beginnt 58 % seiner Arbeitsgänge verspätet, liegt in der Bearbeitungsdauer aber nur 6 % über Plan. Die Schweißerei startet meist pünktlich, braucht aber im Median 31 % länger als vorgegeben.',
            ],
            prompt: 'An welchen Arbeitsplätzen beginnen Arbeitsgänge verspätet, und wo dauert die Bearbeitung länger als im Arbeitsplan vorgesehen?',
            table: {
              caption: 'Plan-Ist-Vergleich je Arbeitsplatz (Auswahl, Beispielwerte; AT = Arbeitstage)',
              head: ['Arbeitsplatz', 'Arbeitsgänge', 'Startverzug > 1 AT', 'Dauer vs. Soll', 'Ende termingerecht'],
              rows: [
                ['Zuschnitt / Sägen', '2.910', '22 %', '+4 %', '81 %'],
                ['5-Achs-Bearbeitungszentrum', '3.420', '58 %', '+6 %', '44 %'],
                ['Drehen', '2.180', '35 %', '+9 %', '63 %'],
                ['Schweißerei', '1.640', '18 %', '+31 %', '49 %'],
                ['Lackierung', '1.210', '64 %', '+3 %', '38 %'],
                ['Schaltschrankbau', '960', '47 %', '+22 %', '36 %'],
                ['Baugruppenmontage', '2.650', '39 %', '+12 %', '57 %'],
              ],
            },
            shift: {
              from: 'Welcher Auftrag ist zu spät?',
              to: 'Beginnt der Arbeitsgang zu spät oder dauert er zu lange – und liegt die Ursache vor dem Arbeitsplatz oder an ihm?',
            },
            note: {
              title: 'Wie genau sind die Rückmeldezeiten?',
              text: 'Werden Arbeitsgänge erst am Schichtende gesammelt zurückgemeldet, sehen Prozessfehler und Datenfehler gleich aus. Bevor eine Abweichung als Prozessproblem bewertet wird, wird deshalb geprüft, wie die Ist-Zeiten entstehen – etwa ob sich Rückmeldungen auffällig auf Schichtwechsel häufen.',
            },
          },
          {
            area: 'Wartezeiten',
            title: 'Bauteile liegen länger, als sie bearbeitet werden',
            metric: '78 %',
            metricLabel: 'der Durchlaufzeit in Vorfertigung und Baugruppenmontage sind Liegezeit zwischen zwei Arbeitsplätzen',
            text: [
              'Die Wartezeit zwischen zwei Arbeitsplätzen ergibt sich aus dem Ist-Ende des einen und dem Ist-Start des nächsten Arbeitsgangs. Über alle Übergänge eines Fertigungsauftrags entsteht so ein vollständiges Bild, wo Bauteile im Prozess warten – und wie viel der Durchlaufzeit tatsächlich Bearbeitung ist.',
              'Im Beispiel liegt der Bearbeitungsanteil der Vorfertigung bei 22 %. Der auffälligste Übergang führt von der Schweißerei zur Lackierung: Geschweißte Teile warten im Median 4,6 Arbeitstage, weil die Lackieranlage in Chargen gefahren wird und erst bei ausreichender Belegung startet.',
              'Nicht jede Wartezeit hat denselben Grund. Die Analyse unterscheidet, ob ein Bauteil auf Kapazität am nächsten Arbeitsplatz wartet, auf fehlendes Material oder Zukaufteile, auf eine gebündelte Charge oder auf eine Konstruktionsänderung.',
            ],
            prompt: 'Zwischen welchen Arbeitsplätzen warten Bauteile am längsten, und worauf warten sie?',
            table: {
              caption: 'Längste Übergänge zwischen Arbeitsplätzen (Beispielwerte; AT = Arbeitstage)',
              head: ['Übergang', 'Fälle', 'Median Wartezeit', 'Hauptgrund'],
              rows: [
                ['Schweißerei → Lackierung', '1.180', '4,6 AT', 'Chargenbildung'],
                ['Vorfertigung → Baugruppenmontage', '2.340', '3,8 AT', 'Fehlende Zukaufteile'],
                ['Bearbeitungszentrum → Drehen', '960', '2,1 AT', 'Kapazität'],
                ['Lackierung → Baugruppenmontage', '1.090', '1,9 AT', 'Trocknung & Transport'],
                ['Zuschnitt → Bearbeitungszentrum', '2.480', '1,7 AT', 'Kapazität'],
              ],
            },
            shift: {
              from: 'Wie lange dauert die Fertigung?',
              to: 'Wo wartet ein Bauteil, worauf wartet es – und welcher Übergang verlängert die Durchlaufzeit am stärksten?',
            },
            deepDive: {
              title: 'Eigener Ablauf oder geteilte Ressource?',
              text: [
                'Die Lackieranlage ist eine gemeinsame Ressource für Teile aus vielen Fertigungsaufträgen und Kundenprojekten. Ob ein Teil wartet, hängt deshalb nicht von seinem eigenen Auftrag ab, sondern davon, welche anderen Teile denselben Lackierlauf belegen.',
                'Im Event Knowledge Graph bleibt die Beziehung zwischen Bauteil, Arbeitsgang und Lackiercharge erhalten. Ein flacher Eventlog je Fertigungsauftrag sieht nur, dass das Teil wartet – nicht, auf wen.',
              ],
              questions: [
                'Welche Farbtöne oder Teilegrößen verlängern die Chargenbildung?',
                'Wäre eine feste Taktung der Lackierläufe besser als eine Mindestbelegung?',
                'Welche Kundenprojekte verlieren durch die Lackierung ihren Puffer bis zur Endmontage?',
                'Wie verändert sich die Wartezeit, wenn eilige Teile eigene Läufe bekommen?',
              ],
            },
          },
          {
            area: 'Gebundenes Kapital',
            title: 'Wartende Bauteile binden Kapital – vor allem kurz vor der Endmontage',
            metric: '≈ 3,1 Mio. €',
            metricLabel: 'durchschnittlich gebundenes Kapital in Material an Arbeitsplätzen und Pufferflächen',
            text: [
              'Mit den Bestandswerten der Materialien an den Arbeitsplätzen wird aus Wartezeit Geld. Für jeden Zeitpunkt ist bekannt, welches Material mit welchem Wert an welchem Arbeitsplatz liegt. Daraus ergibt sich das gebundene Kapital im Umlaufbestand (Work in Progress) – je Arbeitsplatz, je Fertigungsauftrag und je Kundenprojekt.',
              'Entscheidend ist die Kombination aus Wert und Dauer: Ein Rohteil für 200 €, das zehn Tage liegt, bindet weniger Kapital als eine fertig montierte Baugruppe für 60.000 €, die zwei Tage wartet. Im Beispiel liegen 43 % des gebundenen Kapitals auf der Pufferfläche vor der Endmontage – in fertigen Unterbaugruppen, deren Wert durch Material und bereits geleistete Arbeit am höchsten ist.',
              'Bei einem kalkulatorischen Zinssatz von 8 % kostet der durchschnittliche Umlaufbestand rund 250.000 € im Jahr – noch ohne Fläche, Handling, Beschädigungsrisiko und Teile, die durch spätere Konstruktionsänderungen obsolet werden.',
            ],
            prompt: 'Wie viel Kapital ist an welchen Arbeitsplätzen gebunden, und welcher Anteil davon wartet nur?',
            table: {
              caption: 'Gebundenes Kapital nach Bereich (Beispielwerte; AT = Arbeitstage)',
              head: ['Bereich', 'Ø Bestandswert', 'Anteil', 'Median Liegedauer'],
              rows: [
                ['Rohmaterial an Arbeitsplätzen', '0,31 Mio. €', '10 %', '2,4 AT'],
                ['Teile in der Vorfertigung', '0,62 Mio. €', '20 %', '6,8 AT'],
                ['Teile vor und nach der Lackierung', '0,38 Mio. €', '12 %', '5,9 AT'],
                ['Unterbaugruppen in der Montage', '0,46 Mio. €', '15 %', '4,2 AT'],
                ['Pufferfläche vor der Endmontage', '1,33 Mio. €', '43 %', '9,7 AT'],
              ],
            },
            shift: {
              from: 'Wie hoch ist der Bestand?',
              to: 'Welcher Bestand wartet nur – wo, wie lange und mit welchem Wert?',
            },
          },
          {
            area: 'Endmontage',
            title: 'Die Endmontage wartet auf die letzte Unterbaugruppe',
            metric: '46 %',
            metricLabel: 'der Endmontagen beginnen erst, wenn der Schaltschrank als letzte Unterbaugruppe fertig ist',
            text: [
              'Eine Sondermaschine besteht aus mehreren Unterbaugruppen – Grundgestell, Antriebs- und Handhabungseinheiten, Schutzeinhausung, Schaltschrank –, die jeweils eigene Fertigungsaufträge haben. Die Endmontage kann erst beginnen, wenn alle bereitstehen. Ihr Start wird deshalb nicht vom Durchschnitt bestimmt, sondern von der Baugruppe, die als letzte fertig wird.',
              'Im Beispiel ist das in 46 % der Kundenprojekte der Schaltschrank, in weiteren 21 % eine Baugruppe mit fehlenden Zukaufteilen. Die übrigen Unterbaugruppen sind zu diesem Zeitpunkt im Median seit 8 Arbeitstagen fertig und warten auf der Pufferfläche – genau dort, wo das meiste Kapital gebunden ist.',
              'Der Hebel liegt daher nicht darin, alle Baugruppen schneller zu fertigen, sondern sie zu synchronisieren: die kritische Baugruppe früher einzuplanen und unkritische Baugruppen später zu starten, damit sie nicht wochenlang auf das letzte Teil warten.',
            ],
            prompt: 'Welche Unterbaugruppe ist bei Endmontagebeginn am häufigsten die letzte, und wie lange warten die übrigen?',
            shift: {
              from: 'Warum beginnt die Endmontage zu spät?',
              to: 'Welche Unterbaugruppe bestimmt den Start – und wie lange warten alle anderen auf sie?',
            },
            deepDive: {
              title: 'Warum der Schaltschrank zum Engpass wird',
              prompt: 'Beginnt der Schaltschrankbau in Projekten mit späten Konstruktionsänderungen später als in Projekten ohne Änderung?',
              text: [
                'Der Schaltschrankbau beginnt erst, wenn die Elektrokonstruktion freigegeben ist, und diese hängt an Änderungen aus der mechanischen Konstruktion. Verbindet man die Fertigungsaufträge mit den Änderungsaufträgen aus dem PLM-System, zeigt sich: Projekte mit mindestens einer Konstruktionsänderung nach der Fertigungsfreigabe beginnen den Schaltschrankbau im Median 6 Arbeitstage später.',
                'Das ist eine Hypothese, noch kein Ursachenbeweis. Sie lässt sich aber prüfen: Wenn späte Änderungen der Treiber sind, müssen Projekte ohne Änderung einen deutlich pünktlicheren Schaltschrankstart zeigen – unabhängig von Maschinentyp und Auslastung.',
              ],
            },
          },
          {
            area: 'Kalkulation',
            title: 'Ist-Zeiten zeigen, wo die Vorkalkulation zu optimistisch ist',
            metric: '+7 %',
            metricLabel: 'höhere Fertigungskosten je Maschine als vorkalkuliert, zu zwei Dritteln aus drei Arbeitsplätzen',
            text: [
              'Die Vorgabezeiten aus dem Arbeitsplan sind nicht nur Grundlage der Terminierung, sondern auch der Vorkalkulation. Liegen die Ist-Dauern an einzelnen Arbeitsplätzen systematisch über dem Soll, werden Liefertermine und Kosten gleichermaßen unterschätzt.',
              'Verdichtet über alle Arbeitsgänge liegen die Fertigungskosten je Maschine im Beispiel rund 7 % über der Vorkalkulation. Zwei Drittel der Abweichung entstehen in der Schweißerei, im Schaltschrankbau und in der Baugruppenmontage – also dort, wo der Plan-Ist-Vergleich die größten Dauerabweichungen zeigt.',
              'Werden die gemessenen Ist-Zeiten je Arbeitsplatz und Maschinentyp in die Arbeitspläne zurückgespielt, rechnen Angebote für neue Sondermaschinen mit realistischen Zeiten, und die Kapazitätsplanung setzt Puffer dort, wo sie tatsächlich gebraucht werden.',
            ],
            prompt: 'An welchen Arbeitsplätzen weichen die Ist-Zeiten systematisch von den Vorgabezeiten ab, und was bedeutet das für die Kalkulation neuer Maschinen?',
            shift: {
              from: 'Wie hoch war die Abweichung im letzten Projekt?',
              to: 'Welche Vorgabezeiten sind systematisch zu knapp – und für welche Maschinentypen und Arbeitsplätze gilt das?',
            },
            note: {
              title: 'Abweichung ist nicht automatisch Ineffizienz',
              text: 'Im Sondermaschinenbau ist jede Maschine ein Stück weit neu. Eine Dauerabweichung kann auf echte Ineffizienz hinweisen, aber auch auf einen Konstruktionsanteil, der in der Vorgabezeit fehlt. Erst der Vergleich über Maschinentypen und Projekte trennt einmalige Effekte von systematischen.',
            },
          },
        ],

        measures: {
          heading: 'Vom Finding zur Maßnahme',
          lead:
            'Aus jedem Finding lässt sich eine Verbesserungsrichtung ableiten. Welche zuerst umgesetzt wird, entscheidet die Fachseite nach Wirkung, Aufwand und Risiko – die Analyse liefert dafür die Grundlage.',
          items: [
            {
              finding: 'Termintreue',
              measure: 'Startverzug und Dauerabweichung getrennt steuern: Material und Vorgänger vor dem Arbeitsplatzstart prüfen, Vorgabezeiten an Arbeitsplätzen mit Dauerabweichung überarbeiten',
              benefit: 'Mehr termingerecht beendete Arbeitsgänge, weniger Eilaufträge und Umplanungen',
            },
            {
              finding: 'Wartezeiten',
              measure: 'Lackierläufe fest takten statt nach Mindestbelegung starten, Fehlteile vor Freigabe der Baugruppenmontage prüfen',
              benefit: 'Kürzere Durchlaufzeit der Vorfertigung, höherer Bearbeitungsanteil',
            },
            {
              finding: 'Gebundenes Kapital',
              measure: 'Bestandsobergrenzen je Pufferfläche einführen und gebundenes Kapital je Arbeitsplatz als Kennzahl im Shopfloor-Board verankern',
              benefit: 'Weniger gebundenes Kapital, geringere Kapitalkosten, weniger Fläche',
            },
            {
              finding: 'Endmontage',
              measure: 'Unterbaugruppen rückwärts vom Endmontagestart terminieren, Schaltschrankbau früher freigeben und priorisieren',
              benefit: 'Früherer Endmontagestart, kürzere Liegezeit fertiger Baugruppen, höhere Liefertermintreue',
            },
            {
              finding: 'Kalkulation',
              measure: 'Gemessene Ist-Zeiten je Arbeitsplatz und Maschinentyp regelmäßig in Arbeitspläne und Vorkalkulation zurückspielen',
              benefit: 'Realistischere Angebote und Liefertermine, geringeres Margenrisiko',
            },
          ],
          note: 'Priorisierung ist eine fachliche Entscheidung. Minerva kann Analysewege, Kontext und Optionen vorbereiten; Steuerung und Entscheidungshoheit bleiben bei Fertigungsleitung und Fachseite.',
        },

        loop: {
          heading: 'Der Loop: Insight → Action → Impact → Feedback',
          lead:
            'Nach der Umsetzung wird die Wirkung einer Maßnahme mit denselben Fertigungsdaten erneut gemessen. Minerva Frontier Agents können diesen Loop kontinuierlich begleiten: neue Abweichungen erkennen, Hypothesen weiterentwickeln und die Wirkung umgesetzter Maßnahmen beobachten.',
          steps: [
            { step: 'Insight', text: 'Fertige Unterbaugruppen warten im Median 8 Arbeitstage auf den Schaltschrank und binden dabei das meiste Kapital.' },
            { step: 'Action', text: 'Schaltschrankbau früher freigeben, unkritische Baugruppen rückwärts vom Endmontagestart terminieren.' },
            { step: 'Impact', text: 'Liegezeit auf der Pufferfläche, gebundenes Kapital und Liefertermintreue erneut messen.' },
            { step: 'Feedback', text: 'Bestätigt sich die Wirkung nicht, wird die Hypothese angepasst – etwa in Richtung später Konstruktionsänderungen.' },
          ],
          questions: [
            'Sinkt die Liegezeit fertiger Unterbaugruppen vor der Endmontage?',
            'Sinkt das gebundene Kapital auf der Pufferfläche?',
            'Beginnt die Endmontage näher am Soll-Start?',
            'Bleibt die Auslastung der Vorfertigung stabil?',
            'Verbessert sich die Liefertermintreue gegenüber dem Kunden?',
            'Bestätigt sich die Hypothese – oder muss sie angepasst werden?',
          ],
        },

        analysisQuestions: {
          heading: 'Weitere Fragen an die Fertigungsdaten',
          lead: 'Dieselbe Datengrundlage – Arbeitsplan, Rückmeldungen und Bestandswerte – beantwortet weitere Fachfragen:',
          items: [
            'Welche Arbeitsplätze sind echte Engpässe, und welche wirken nur so, weil sie auf Vorgänger warten?',
            'Wie oft springen Teile wegen Nacharbeit auf einen vorherigen Arbeitsplatz zurück?',
            'Welche Kundenprojekte sind heute schon absehbar terminkritisch?',
            'Wie wirken sich Eilaufträge auf die Termintreue der übrigen Aufträge aus?',
            'Welche Maschinentypen haben die stabilsten, welche die unsichersten Durchlaufzeiten?',
            'Wie viel Kapital würde eine um eine Woche kürzere Liegezeit vor der Endmontage freisetzen?',
          ],
        },

        principlesHeading: 'Vier Prinzipien hinter der Analyse',
        principles: [
          {
            title: 'Auf Arbeitsgangebene messen',
            text: 'Gemessen wird am einzelnen Arbeitsgang und Arbeitsplatz – nicht erst am fertigen Auftrag, an dem sich Verzögerungen längst überlagert haben.',
          },
          {
            title: 'Beziehungen erhalten',
            text: 'Bauteil, Fertigungsauftrag, Unterbaugruppe, Kundenprojekt und Charge bleiben verbundene Objekte, statt früh in einen flachen Eventlog verdichtet zu werden.',
          },
          {
            title: 'Zeit und Geld zusammen sehen',
            text: 'Erst mit dem Bestandswert wird Wartezeit steuerbar: Das gebundene Kapital zeigt, welche Liegezeit wirklich teuer ist.',
          },
          {
            title: 'Muster von Ursachen trennen',
            text: 'Eine Abweichung ist ein Startpunkt der Analyse, noch keine Ursache. Hypothesen werden gegen Vergleichsgruppen geprüft.',
          },
        ],

        conclusion: {
          heading: 'Fazit: Durchlaufzeit entsteht zwischen den Arbeitsplätzen',
          text: [
            'Im Sondermaschinenbau entscheidet sich der Liefertermin selten an einem einzelnen Arbeitsplatz. Er entsteht aus vielen kleinen Startverzügen, aus Liegezeiten zwischen Arbeitsplätzen und aus Unterbaugruppen, die aufeinander warten.',
            'Der Plan-Ist-Vergleich auf Arbeitsgangebene zeigt, wo der Plan nicht hält. Die Wartezeitenanalyse zeigt, wo Bauteile liegen. Die Bestandswerte zeigen, was das kostet. Zusammen ergeben sie eine Steuerungslogik, die nicht „schneller arbeiten“ verlangt, sondern „besser synchronisieren“.',
          ],
          claim: 'Plan und Ist vergleichen. Wartezeit sichtbar machen. Kapital freisetzen.',
        },

        faq: [
          {
            question: 'Was ist der Plan-to-Produce-Prozess?',
            answer:
              'Plan-to-Produce ist der End-to-End-Prozess von der Fertigungsplanung bis zum fertigen Endprodukt. Im Sondermaschinenbau umfasst er Fertigungsplanung und Kalkulation, Produktionsaufträge für Vorfertigung und Unterbaugruppen sowie Endmontage und Auslieferung. In den operativen Daten besteht er aus Kundenprojekten, Fertigungsaufträgen, Arbeitsgängen, Rückmeldungen und Materialbeständen.',
          },
          {
            question: 'Wie misst man Termintreue in der Fertigung auf Arbeitsplatzebene?',
            answer:
              'Für jeden Arbeitsgang werden Soll-Start und Soll-Ende aus dem Arbeitsplan mit Ist-Start und Ist-Ende aus den Rückmeldungen der Betriebsdatenerfassung verglichen. Daraus ergeben sich je Arbeitsplatz der Anteil verspätet begonnener Arbeitsgänge, der Startverzug, die Dauerabweichung und der Anteil termingerecht beendeter Arbeitsgänge.',
          },
          {
            question: 'Was ist der Unterschied zwischen Startverzug und Dauerabweichung?',
            answer:
              'Der Startverzug misst, wie viel später ein Arbeitsgang beginnt als geplant – die Ursache liegt meist vor dem Arbeitsplatz, etwa bei Vorgängern, Material oder Kapazität. Die Dauerabweichung misst, wie viel länger die Bearbeitung dauert als vorgegeben – die Ursache liegt meist am Arbeitsplatz selbst, etwa bei Vorgabezeiten, Rüstaufwand oder Nacharbeit.',
          },
          {
            question: 'Wie wird die Wartezeit zwischen Arbeitsplätzen berechnet?',
            answer:
              'Die Wartezeit ist die Zeit zwischen dem Ist-Ende eines Arbeitsgangs und dem Ist-Start des folgenden Arbeitsgangs am nächsten Arbeitsplatz. Summiert über alle Übergänge zeigt sie, welcher Anteil der Durchlaufzeit Liegezeit ist. Mit Kontext wie Schichtkalender, Chargen und Zukaufteilen lässt sich unterscheiden, worauf ein Bauteil wartet.',
          },
          {
            question: 'Wie lässt sich gebundenes Kapital in der Fertigung messen?',
            answer:
              'Über die Bestandswerte der Materialien an den Arbeitsplätzen: Für jeden Zeitpunkt ist bekannt, welches Material mit welchem Wert wo liegt. Daraus ergibt sich das gebundene Kapital im Umlaufbestand (Work in Progress) je Arbeitsplatz, Fertigungsauftrag und Kundenprojekt. Mit einem kalkulatorischen Zinssatz lassen sich die Kapitalkosten der Wartezeit beziffern.',
          },
          {
            question: 'Welche Daten braucht Noreja für die Analyse eines Fertigungsprozesses?',
            answer:
              'Im Kern Produktions- bzw. Fertigungsaufträge mit Arbeitsplan und Arbeitsgängen (Arbeitsplatz, Soll-Start, Soll-Ende), Rückmeldungen mit Ist-Start und Ist-Ende sowie Materialbewegungen oder Bestände mit Werten je Arbeitsplatz. Kontext wie Schichtkalender, Störungen, Konstruktionsänderungen oder Qualitätsmeldungen macht die Analyse erklärungsstärker, ist aber keine Voraussetzung. Ein klassischer flacher Eventlog muss vorher nicht gebaut werden.',
          },
          {
            question: 'Warum eignet sich ein Event Knowledge Graph für den Sondermaschinenbau?',
            answer:
              'Weil die entscheidenden Effekte zwischen Objekten entstehen: Viele Fertigungsaufträge laufen über gemeinsame Arbeitsplätze, eine Lackiercharge bündelt Teile aus verschiedenen Aufträgen, und die Endmontage hängt an mehreren Unterbaugruppen zugleich. Der Event Knowledge Graph erhält diese Beziehungen; ein flacher Eventlog je Fall könnte sie nicht erklären.',
          },
          {
            question: 'Stammen die Kennzahlen von einem echten Unternehmen?',
            answer:
              'Nein. Alle Kennzahlen sind Beispielwerte eines synthetischen Demonstrationsszenarios. Sie veranschaulichen die Analysemethode und sind keine Produktivkennzahlen eines Kunden.',
          },
        ],

        caseHeading: 'Den Case auf deinen Fertigungsdaten sehen',
        caseText:
          'Die ausführliche Case-Beschreibung mit Screenshots aus Noreja ist in Arbeit. Bis dahin zeigen wir dir die Analyse gern direkt: Plan-Ist-Vergleich, Wartezeiten und gebundenes Kapital – auf Basis deines Arbeitsplans und deiner Rückmeldedaten.',
        caseCta: 'Demo buchen',
      },
      en: {
        scenario: 'End-to-end process · Manufacturing in special machine building',
        metaTitle: 'Plan-to-Produce: Process Mining for Special Machinery | Noreja',
        metaDescription:
          'Plan-to-produce from production order to delivery: plan vs. actual per work center, waiting times and tied-up capital in special machine building.',
        keywords: [
          'Plan-to-Produce',
          'process mining manufacturing',
          'process mining production',
          'special machine building',
          'plan vs actual manufacturing',
          'schedule adherence work center',
          'waiting time analysis',
          'manufacturing lead time',
          'work in progress',
          'tied-up capital WIP',
        ],
        tagline:
          'From production order to delivered machine: how process intelligence compares planned and actual dates per work center, finds waiting times between work centers and makes the capital tied up along the way visible.',
        workInProgress:
          'This page is a work in progress: screenshots from the analysis in Noreja will follow shortly. The figures are example values from a synthetic scenario.',
        definition:
          'Plan-to-produce is the end-to-end process from production planning to the finished end product. In special machine building it covers production planning and costing, production orders for parts manufacturing and sub-assemblies, and final assembly and delivery. Because every machine is a customer project with a batch size of one, many production orders run in parallel across shared work centers and have to come together again for final assembly. Noreja measures this flow at the level of the individual operation: planned and actual dates, waiting times between work centers and the capital tied up along the way.',
        demoNote:
          'Note: All figures are example values from a synthetic demonstration scenario. They illustrate analysis paths and methods and are not production figures of any customer.',

        keyFacts: [
          {
            value: '41%',
            label: 'Operations starting late',
            detail: 'start more than one working day after the planned start in the routing',
          },
          {
            value: '78%',
            label: 'Idle time in the lead time',
            detail: 'of parts manufacturing and sub-assembly lead time is spent waiting between work centers',
          },
          {
            value: '≈ EUR 3.1m',
            label: 'Tied-up capital',
            detail: 'average material stock at work centers and buffer areas (work in progress)',
          },
          {
            value: '46%',
            label: 'Final assembly waits for the control cabinet',
            detail: 'of customer projects in which the control cabinet is the last sub-assembly to be finished',
          },
        ],

        phasesHeading: 'The process in three phases',
        phasesLead:
          'After planning, a customer project breaks down into many production orders that run in parallel across shared work centers and meet again for final assembly. Measurement takes place at every level: operation, work center, production order and customer project.',
        phases: [
          {
            title: 'Production planning & costing',
            summary:
              'The released customer project yields the manufacturing bill of materials and the routing. Preliminary costing values material and standard times; scheduling sets a planned start and planned end for every operation at its work center. Releasing the production orders makes the plan binding.',
            steps: [
              'Customer project released',
              'Manufacturing BOM created',
              'Routing created',
              'Preliminary costing completed',
              'Scheduling & capacity planning',
              'Production order released',
            ],
            objects: ['Customer project', 'Bill of materials', 'Routing', 'Operation', 'Preliminary costing', 'Production order'],
            question: 'Are the standard times in the routing realistic – and where are they systematically underestimated?',
          },
          {
            title: 'Production order, parts manufacturing & sub-assemblies',
            summary:
              'Once the production orders are released, material is staged at the work centers. Mechanical parts, the control cabinet and sub-assemblies are produced in parallel strands that share the same work centers. Every operation is confirmed with an actual start and actual end, and every material movement changes the stock value at the work center.',
            strands: [
              {
                name: 'Mechanical parts manufacturing',
                steps: ['Material staging', 'Cutting / sawing', 'Milling on the machining center', 'Turning', 'Welding', 'Painting'],
              },
              {
                name: 'Electrical & control cabinet',
                steps: ['Electrical design released', 'Picking of electrical material', 'Control cabinet assembly', 'Wiring & testing'],
              },
              {
                name: 'Sub-assemblies',
                steps: ['Picking of parts & purchased parts', 'Sub-assembly', 'Sub-assembly inspection', 'Storage in buffer area'],
              },
            ],
            objects: ['Production order', 'Operation', 'Work center', 'Confirmation', 'Material', 'Stock', 'Sub-assembly', 'Paint batch'],
            question: 'Where do parts wait between two work centers – and how much capital does that tie up?',
          },
          {
            title: 'Final assembly & delivery',
            summary:
              'Final assembly only starts once all sub-assemblies are available. It is followed by commissioning and the factory acceptance test with the customer; the machine is then prepared for transport and delivered. Final costing compares the actual costs with the preliminary costing.',
            steps: [
              'Sub-assemblies complete',
              'Final assembly start',
              'Final assembly end',
              'Commissioning',
              'Factory acceptance test (FAT)',
              'Packing & shipping',
              'Final costing',
            ],
            objects: ['Final assembly order', 'Sub-assembly', 'Acceptance report', 'Delivery', 'Final costing'],
            question: 'Which sub-assembly holds up the start of final assembly – and what does that mean for the delivery date?',
          },
        ],
        objectsNote:
          'A customer project has many production orders, a production order many operations, a work center processes parts from many projects, and a paint batch bundles parts from different orders. These relationships are preserved in the event knowledge graph – which is the only way to trace every waiting time back to the affected part and customer project.',

        contextObjects: {
          heading: 'Context that explains the manufacturing data',
          lead:
            'Not every piece of information that explains a deviation is part of the production order. These context objects enrich the analysis without being steps of the actual flow.',
          items: [
            {
              name: 'Shift calendar',
              text: 'Shows whether a work center was staffed at all at the planned start – and separates waiting caused by missing capacity from waiting caused by the flow.',
            },
            {
              name: 'Machine breakdown',
              text: 'Downtimes and maintenance windows from plant maintenance explain duration deviations that are not caused by the standard time.',
            },
            {
              name: 'Engineering change',
              text: 'Change orders from the PLM system show which production orders were adjusted again after release.',
            },
            {
              name: 'Quality notification',
              text: 'Inspection findings and rework orders explain why parts jump back to a previous work center.',
            },
            {
              name: 'Purchased-part order',
              text: 'The link to the purchase-to-pay process shows whether an assembly is waiting for a late purchased part.',
            },
            {
              name: 'Delivery date',
              text: 'The delivery date promised for the customer project turns a late start at a work center into a schedule risk for the customer.',
            },
          ],
        },

        findingsHeading: 'Five findings: measure, understand, optimise',
        findingsLead:
          'The use cases build on each other: the plan vs. actual comparison shows where the plan does not hold, the waiting time analysis where parts sit, and the stock values what that costs. The levers for final assembly and costing follow from there.',
        findings: [
          {
            area: 'Schedule adherence',
            title: 'Starting late is not the same as taking too long',
            metric: '41%',
            metricLabel: 'of operations start more than one working day after the planned start',
            text: [
              'For every operation, the routing holds a planned start and planned end; the confirmations from shop floor data collection provide the actual start and actual end. Instead of only asking whether an order finishes late, the analysis splits the deviation into two measures: the start delay (actual start versus planned start) and the duration deviation (actual duration versus planned duration).',
              'The two call for different measures. An operation that starts late is waiting for predecessors, material or capacity – the cause lies before the work center. An operation that starts on time and takes too long points to tight standard times, set-up effort or rework at the work center itself.',
              'The example shows exactly these two profiles: the 5-axis machining center starts 58% of its operations late but is only 6% over plan in processing time. The welding shop mostly starts on time but takes a median 31% longer than planned.',
            ],
            prompt: 'At which work centers do operations start late, and where does processing take longer than the routing plans?',
            table: {
              caption: 'Plan vs. actual per work center (selection, example values; WD = working days)',
              head: ['Work center', 'Operations', 'Start delay > 1 WD', 'Duration vs. plan', 'Finished on time'],
              rows: [
                ['Cutting / sawing', '2,910', '22%', '+4%', '81%'],
                ['5-axis machining center', '3,420', '58%', '+6%', '44%'],
                ['Turning', '2,180', '35%', '+9%', '63%'],
                ['Welding shop', '1,640', '18%', '+31%', '49%'],
                ['Paint shop', '1,210', '64%', '+3%', '38%'],
                ['Control cabinet assembly', '960', '47%', '+22%', '36%'],
                ['Sub-assembly', '2,650', '39%', '+12%', '57%'],
              ],
            },
            shift: {
              from: 'Which order is late?',
              to: 'Does the operation start too late or take too long – and does the cause lie before the work center or at it?',
            },
            note: {
              title: 'How accurate are the confirmation times?',
              text: 'If operations are only confirmed in bulk at the end of a shift, process errors and data errors look the same. Before a deviation is assessed as a process problem, the analysis therefore checks how the actual times come about – for example whether confirmations cluster conspicuously at shift changes.',
            },
          },
          {
            area: 'Waiting times',
            title: 'Parts wait longer than they are worked on',
            metric: '78%',
            metricLabel: 'of the lead time in parts manufacturing and sub-assembly is idle time between two work centers',
            text: [
              'The waiting time between two work centers is the gap between the actual end of one operation and the actual start of the next. Across all transitions of a production order this gives a complete picture of where parts wait in the process – and how much of the lead time is actually processing.',
              'In the example, the processing share of parts manufacturing is 22%. The most conspicuous transition runs from the welding shop to the paint shop: welded parts wait a median 4.6 working days because the paint line runs in batches and only starts once it is sufficiently loaded.',
              'Not every waiting time has the same reason. The analysis distinguishes whether a part is waiting for capacity at the next work center, for missing material or purchased parts, for a batch or for an engineering change.',
            ],
            prompt: 'Between which work centers do parts wait longest, and what are they waiting for?',
            table: {
              caption: 'Longest transitions between work centers (example values; WD = working days)',
              head: ['Transition', 'Cases', 'Median waiting time', 'Main reason'],
              rows: [
                ['Welding → painting', '1,180', '4.6 WD', 'Batching'],
                ['Parts manufacturing → sub-assembly', '2,340', '3.8 WD', 'Missing purchased parts'],
                ['Machining center → turning', '960', '2.1 WD', 'Capacity'],
                ['Painting → sub-assembly', '1,090', '1.9 WD', 'Drying & transport'],
                ['Cutting → machining center', '2,480', '1.7 WD', 'Capacity'],
              ],
            },
            shift: {
              from: 'How long does manufacturing take?',
              to: 'Where does a part wait, what is it waiting for – and which transition extends the lead time the most?',
            },
            deepDive: {
              title: 'Its own flow or a shared resource?',
              text: [
                'The paint line is a shared resource for parts from many production orders and customer projects. Whether a part waits therefore does not depend on its own order but on which other parts occupy the same paint run.',
                'In the event knowledge graph, the relationship between part, operation and paint batch is preserved. A flat event log per production order only sees that the part is waiting – not what it is waiting for.',
              ],
              questions: [
                'Which colours or part sizes prolong batch formation?',
                'Would a fixed paint-run cycle work better than a minimum load?',
                'Which customer projects lose their buffer to final assembly in the paint shop?',
                'How does waiting time change if urgent parts get runs of their own?',
              ],
            },
          },
          {
            area: 'Tied-up capital',
            title: 'Waiting parts tie up capital – above all just before final assembly',
            metric: '≈ EUR 3.1m',
            metricLabel: 'average capital tied up in material at work centers and buffer areas',
            text: [
              'With the stock values of the materials at the work centers, waiting time turns into money. For every point in time it is known which material of which value sits at which work center. This yields the capital tied up in work in progress – per work center, per production order and per customer project.',
              'What matters is the combination of value and duration: a EUR 200 raw part that sits for ten days ties up less capital than a fully assembled EUR 60,000 module that waits for two. In the example, 43% of the tied-up capital sits in the buffer area before final assembly – in finished sub-assemblies whose value, from material and work already done, is highest.',
              'At an imputed interest rate of 8%, the average work in progress costs around EUR 250,000 a year – before floor space, handling, damage risk and parts made obsolete by later engineering changes.',
            ],
            prompt: 'How much capital is tied up at which work centers, and how much of it is just waiting?',
            table: {
              caption: 'Tied-up capital by area (example values; WD = working days)',
              head: ['Area', 'Avg. stock value', 'Share', 'Median idle time'],
              rows: [
                ['Raw material at work centers', 'EUR 0.31m', '10%', '2.4 WD'],
                ['Parts in parts manufacturing', 'EUR 0.62m', '20%', '6.8 WD'],
                ['Parts before and after painting', 'EUR 0.38m', '12%', '5.9 WD'],
                ['Sub-assemblies in assembly', 'EUR 0.46m', '15%', '4.2 WD'],
                ['Buffer area before final assembly', 'EUR 1.33m', '43%', '9.7 WD'],
              ],
            },
            shift: {
              from: 'How high is the stock?',
              to: 'Which stock is just waiting – where, for how long and with what value?',
            },
          },
          {
            area: 'Final assembly',
            title: 'Final assembly waits for the last sub-assembly',
            metric: '46%',
            metricLabel: 'of final assemblies only start once the control cabinet is finished as the last sub-assembly',
            text: [
              'A special machine consists of several sub-assemblies – base frame, drive and handling units, safety enclosure, control cabinet – each with its own production orders. Final assembly can only start when all of them are available. Its start is therefore not determined by the average but by the sub-assembly that is finished last.',
              'In the example, that is the control cabinet in 46% of customer projects and a sub-assembly with missing purchased parts in another 21%. By then, the other sub-assemblies have been finished for a median 8 working days and are waiting in the buffer area – exactly where most capital is tied up.',
              'The lever is therefore not to build all sub-assemblies faster but to synchronise them: schedule the critical sub-assembly earlier and start non-critical ones later so they do not wait for weeks for the last part.',
            ],
            prompt: 'Which sub-assembly is most often the last one when final assembly starts, and how long do the others wait?',
            shift: {
              from: 'Why does final assembly start late?',
              to: 'Which sub-assembly determines the start – and how long do all the others wait for it?',
            },
            deepDive: {
              title: 'Why the control cabinet becomes the bottleneck',
              prompt: 'Does control cabinet assembly start later in projects with late engineering changes than in projects without a change?',
              text: [
                'Control cabinet assembly can only start once the electrical design is released, and that depends on changes from the mechanical design. Linking the production orders with the change orders from the PLM system shows that projects with at least one engineering change after production release start control cabinet assembly a median 6 working days later.',
                'This is a hypothesis, not yet proof of a cause. But it can be tested: if late changes are the driver, projects without a change must show a markedly more punctual cabinet start – regardless of machine type and utilisation.',
              ],
            },
          },
          {
            area: 'Costing',
            title: 'Actual times show where preliminary costing is too optimistic',
            metric: '+7%',
            metricLabel: 'higher manufacturing costs per machine than costed, two thirds of it from three work centers',
            text: [
              'The standard times in the routing are the basis not only of scheduling but also of preliminary costing. If actual durations at individual work centers are systematically above plan, delivery dates and costs are underestimated alike.',
              'Aggregated across all operations, manufacturing costs per machine in the example are around 7% above preliminary costing. Two thirds of the deviation arise in the welding shop, control cabinet assembly and sub-assembly – exactly where the plan vs. actual comparison shows the largest duration deviations.',
              'If the measured actual times per work center and machine type are fed back into the routings, quotes for new special machines are based on realistic times and capacity planning puts buffers where they are actually needed.',
            ],
            prompt: 'At which work centers do actual times deviate systematically from standard times, and what does that mean for costing new machines?',
            shift: {
              from: 'How large was the deviation in the last project?',
              to: 'Which standard times are systematically too tight – and for which machine types and work centers?',
            },
            note: {
              title: 'A deviation is not automatically inefficiency',
              text: 'In special machine building every machine is new to some extent. A duration deviation can point to real inefficiency, but also to a share of design work missing from the standard time. Only the comparison across machine types and projects separates one-off effects from systematic ones.',
            },
          },
        ],

        measures: {
          heading: 'From finding to measure',
          lead:
            'Each finding suggests a direction for improvement. Which one is implemented first is decided by the business based on impact, effort and risk – the analysis provides the basis for that decision.',
          items: [
            {
              finding: 'Schedule adherence',
              measure: 'Manage start delay and duration deviation separately: check material and predecessors before the work center starts, revise standard times at work centers with duration deviations',
              benefit: 'More operations finished on time, fewer rush orders and rescheduling',
            },
            {
              finding: 'Waiting times',
              measure: 'Run paint batches on a fixed cycle instead of a minimum load, check missing parts before releasing sub-assembly',
              benefit: 'Shorter lead time in parts manufacturing, higher processing share',
            },
            {
              finding: 'Tied-up capital',
              measure: 'Introduce stock limits per buffer area and anchor tied-up capital per work center as a KPI on the shop floor board',
              benefit: 'Less tied-up capital, lower capital costs, less floor space',
            },
            {
              finding: 'Final assembly',
              measure: 'Schedule sub-assemblies backwards from the final assembly start, release and prioritise control cabinet assembly earlier',
              benefit: 'Earlier final assembly start, shorter idle time of finished sub-assemblies, better delivery reliability',
            },
            {
              finding: 'Costing',
              measure: 'Regularly feed measured actual times per work center and machine type back into routings and preliminary costing',
              benefit: 'More realistic quotes and delivery dates, lower margin risk',
            },
          ],
          note: 'Prioritisation is a business decision. Minerva can prepare analysis paths, context and options; control and decision-making authority stay with production management and the business.',
        },

        loop: {
          heading: 'The loop: Insight → Action → Impact → Feedback',
          lead:
            'After implementation, the effect of a measure is measured again with the same manufacturing data. Minerva Frontier Agents can accompany this loop continuously: spotting new deviations, developing hypotheses further and observing the effect of implemented measures.',
          steps: [
            { step: 'Insight', text: 'Finished sub-assemblies wait a median 8 working days for the control cabinet and tie up most of the capital while doing so.' },
            { step: 'Action', text: 'Release control cabinet assembly earlier, schedule non-critical sub-assemblies backwards from the final assembly start.' },
            { step: 'Impact', text: 'Measure idle time in the buffer area, tied-up capital and delivery reliability again.' },
            { step: 'Feedback', text: 'If the effect is not confirmed, the hypothesis is adjusted – for example towards late engineering changes.' },
          ],
          questions: [
            'Does the idle time of finished sub-assemblies before final assembly fall?',
            'Does the capital tied up in the buffer area fall?',
            'Does final assembly start closer to the planned start?',
            'Does utilisation in parts manufacturing stay stable?',
            'Does delivery reliability towards the customer improve?',
            'Is the hypothesis confirmed – or does it need adjusting?',
          ],
        },

        analysisQuestions: {
          heading: 'More questions for the manufacturing data',
          lead: 'The same data – routing, confirmations and stock values – answers further business questions:',
          items: [
            'Which work centers are real bottlenecks, and which only look like one because they wait for predecessors?',
            'How often do parts jump back to a previous work center because of rework?',
            'Which customer projects are already foreseeably at risk of missing their date?',
            'How do rush orders affect the schedule adherence of all other orders?',
            'Which machine types have the most stable lead times, and which the least predictable?',
            'How much capital would one week less idle time before final assembly release?',
          ],
        },

        principlesHeading: 'Four principles behind the analysis',
        principles: [
          {
            title: 'Measure at operation level',
            text: 'Measurement happens at the individual operation and work center – not only at the finished order, where delays have long since overlapped.',
          },
          {
            title: 'Keep relationships',
            text: 'Part, production order, sub-assembly, customer project and batch stay connected objects instead of being condensed early into a flat event log.',
          },
          {
            title: 'See time and money together',
            text: 'Only the stock value makes waiting time manageable: tied-up capital shows which idle time is really expensive.',
          },
          {
            title: 'Separate patterns from causes',
            text: 'A deviation is a starting point for analysis, not yet a cause. Hypotheses are tested against comparison groups.',
          },
        ],

        conclusion: {
          heading: 'Conclusion: lead time is lost between the work centers',
          text: [
            'In special machine building, the delivery date is rarely decided at a single work center. It results from many small start delays, from idle time between work centers and from sub-assemblies waiting for each other.',
            'The plan vs. actual comparison at operation level shows where the plan does not hold. The waiting time analysis shows where parts sit. The stock values show what that costs. Together they form a control logic that does not demand “work faster” but “synchronise better”.',
          ],
          claim: 'Compare plan and actual. Make waiting visible. Free up capital.',
        },

        faq: [
          {
            question: 'What is the plan-to-produce process?',
            answer:
              'Plan-to-produce is the end-to-end process from production planning to the finished end product. In special machine building it covers production planning and costing, production orders for parts manufacturing and sub-assemblies, and final assembly and delivery. In the operational data it consists of customer projects, production orders, operations, confirmations and material stocks.',
          },
          {
            question: 'How do you measure schedule adherence in manufacturing at work center level?',
            answer:
              'For every operation, the planned start and planned end from the routing are compared with the actual start and actual end from the shop floor confirmations. This yields, per work center, the share of operations started late, the start delay, the duration deviation and the share of operations finished on time.',
          },
          {
            question: 'What is the difference between start delay and duration deviation?',
            answer:
              'The start delay measures how much later an operation starts than planned – the cause usually lies before the work center, for example in predecessors, material or capacity. The duration deviation measures how much longer processing takes than planned – the cause usually lies at the work center itself, for example in standard times, set-up effort or rework.',
          },
          {
            question: 'How is the waiting time between work centers calculated?',
            answer:
              'The waiting time is the time between the actual end of one operation and the actual start of the following operation at the next work center. Summed across all transitions, it shows what share of the lead time is idle time. With context such as shift calendars, batches and purchased parts, the analysis can tell what a part is waiting for.',
          },
          {
            question: 'How can tied-up capital in manufacturing be measured?',
            answer:
              'Through the stock values of the materials at the work centers: for every point in time it is known which material of which value sits where. This yields the capital tied up in work in progress per work center, production order and customer project. With an imputed interest rate, the capital cost of waiting can be quantified.',
          },
          {
            question: 'What data does Noreja need to analyse a manufacturing process?',
            answer:
              'At its core, production orders with routings and operations (work center, planned start, planned end), confirmations with actual start and actual end, and material movements or stocks with values per work center. Context such as shift calendars, breakdowns, engineering changes or quality notifications makes the analysis more explanatory but is not a prerequisite. A traditional flat event log does not have to be built first.',
          },
          {
            question: 'Why is an event knowledge graph suited to special machine building?',
            answer:
              'Because the decisive effects arise between objects: many production orders run across shared work centers, a paint batch bundles parts from different orders, and final assembly depends on several sub-assemblies at once. The event knowledge graph preserves these relationships; a flat event log per case could not explain them.',
          },
          {
            question: 'Are the figures from a real company?',
            answer:
              'No. All figures are example values from a synthetic demonstration scenario. They illustrate the analysis method and are not production figures of any customer.',
          },
        ],

        caseHeading: 'See the case on your own manufacturing data',
        caseText:
          'The detailed case description with screenshots from Noreja is in progress. Until then, we are happy to show you the analysis directly: plan vs. actual, waiting times and tied-up capital – based on your routings and confirmation data.',
        caseCta: 'Book a demo',
      },
    },
  },
  {
    id: 'admission-to-discharge',
    name: 'Admission-to-Discharge',
    caseUrl: 'https://docs.noreja.com/de/article/op-patientenpfad-das-symptom-zeigt-sich-im-op-die-ursache-liegt-woanders',
    dateModified: '2026-11-10',
    content: {
      de: {
        scenario: 'End-to-End-Prozess · OP-Patientenpfad im Krankenhaus',
        metaTitle: 'Admission-to-Discharge: Process Mining im OP-Patientenpfad | Noreja',
        metaDescription:
          'Admission-to-Discharge im OP-Patientenpfad: Causal Process Mining zeigt Gründe für OP-Holds, verspäteten Erstfällen und Absetzungen, oft außerhalb des OP.',
        keywords: [
          'Admission-to-Discharge',
          'OP-Patientenpfad',
          'perioperativer Prozess',
          'Process Mining im Krankenhaus',
          'Process Mining im Gesundheitswesen',
          'OP-Management',
          'OP-Effizienz',
          'OP-Kapazität',
          'OP-Absetzung',
          'OP-Hold',
          'Aufwachraum',
          'Patientenfluss',
          'Bettenmanagement',
          'Wechselzeit',
          'Ursachenanalyse',
          'KI im Krankenhaus',
          'Event Knowledge Graph',
          'Causal Process Mining',
        ],
        tagline:
          'Wie Causal Process Mining verborgene Ursachen zwischen Station, Aufwachraum und OP-Saal sichtbar macht.',
        intro: {
          heading: 'Das Symptom zeigt sich im OP. Die Ursache liegt woanders.',
          text: [
            'Viele OP-Initiativen verfolgen dieselben Ziele: mehr Planbarkeit, eine bessere Auslastung der OP-Säle und weniger Verzögerungen oder Absetzungen. Pünktlichkeit, Wechselzeiten oder OP-Holds wirken dabei zunächst wie die naheliegenden Steuerungsgrößen.',
            'Doch gerade im perioperativen Prozess entstehen Verzögerungen oft an ganz anderer Stelle: bei einer unvollständigen Vorbereitung auf der Station, bei einem fehlenden Bett nach dem Aufwachraum oder bei einem Rückstau an gemeinsam genutzten Ressourcen.',
          ],
          quote: 'Im OP wird das Problem sichtbar. Die Ursache liegt oft woanders. Wer nur den OP optimiert, behandelt das Symptom.',
        },
        definition:
          'Admission-to-Discharge beschreibt den Weg eines Patienten durch das Krankenhaus – von der Aufnahme bis zur Entlassung. Dieser Case betrachtet den OP-Patientenpfad, auch perioperativer Patientenpfad genannt: den End-to-End-Prozess rund um einen operativen Eingriff mit präoperativer Vorbereitung und Freigabe, Patientenabruf und Transport, Einleitung und Operation, Ausleitung und Saalaustritt, Versorgung im Aufwachraum (AWR) sowie der Verlegung auf Station oder Intensivstation. Auf einer Prozessfolie wirkt der Ablauf linear. In der Realität greifen mehrere Patienten, Teams und gemeinsam genutzte Ressourcen ineinander: Ein OP-Saal wartet auf einen Patienten, ein Patient auf die vollständige Vorbereitung, ein AWR-Platz auf die Verlegung eines Vorgängers und dieser auf ein freies Bett auf Station. Causal Process Mining erhält diese Granularität und die Beziehungen zwischen Patient, OP, Saal, Aufwachraum, Bett und Station.',
        demoNote:
          'Hinweis: Die Kennzahlen auf dieser Seite stammen aus einem synthetischen perioperativen Datensatz mit 2.400 OP-Vorgängen. Sie zeigen die Analysemethode und sind keine Produktivkennzahlen eines Krankenhauses.',
        definitionImage: {
          ...IMG.a2dEntityModelDe,
          alt: 'Event Knowledge Graph des OP-Patientenpfads: Aktivitäten aus 26 Tabellen, gruppiert nach vier OP-Sälen, drei Stationen, dem Aufwachraum (AWR), den Absetzungen und den übergreifenden Aktivitäten – von Patientenaufnahme, Checkliste, Prämedikation und Nüchternheit über Patient im Saal und Anästhesie bis zu Verlegungsfreigabe, Bettfreimeldung und Übergabe auf Station',
          caption:
            'Event Knowledge Graph des OP-Prozesses: Patient, OP-Fall, Saal, Aufwachraum, Bett und Station bleiben verbunden – Komplexität wird bei der Analyse reduziert, nicht bereits beim Datenimport.',
        },

        keyFacts: [
          {
            value: '67,2 %',
            label: 'Pünktliche erste Saaleintritte',
            detail: 'innerhalb von 15 Minuten nach geplantem Saaleintritt',
          },
          {
            value: '431',
            label: 'OP-Holds',
            detail: 'Patient kann den Saal nicht verlassen, weil der AWR voll ist',
          },
          {
            value: '143',
            label: 'Abgesetzte Eingriffe',
            detail: 'davon 107 wegen Zeitmangels, 36 wegen fehlender Nüchternheit',
          },
          {
            value: '374,1 h',
            label: 'Blockierte OP-Kapazität',
            detail: 'kumulierte Hold-Zeit; nicht automatisch 1:1 vermeidbar',
          },
          {
            value: '514',
            label: 'OPs mit Saalaustritt nach 15:30 Uhr',
            detail: 'Überzug über das geplante Saalende',
          },
          {
            value: '752',
            label: 'Nachgeholte Vorbereitungen',
            detail: '31,3 % aller OP-Vorgänge, im Mittel rund 45 Minuten',
          },
          {
            value: '2.400',
            label: 'OP-Vorgänge',
            detail: 'gesamter synthetischer Datenbestand',
          },
          {
            value: '26',
            label: 'Tabellen aus 5 Systemen',
            detail: 'im Demo-Setup in einem Event Knowledge Graph zusammengeführt',
          },
        ],

        phasesHeading: 'Der Prozess in drei Blöcken',
        phasesLead:
          'Die End-to-End Causal Perspective verbindet Station, OP-Saal, Aufwachraum und Bett in einer fachlichen Sicht. Erst für die konkrete Fachfrage entsteht daraus eine passende Causal Perspective – zum Beispiel End-to-End, Vorbereitung, OP, AWR/Bettmeldung oder Saaltag.',
        phasesImage: {
          ...IMG.a2dEndToEnd,
          alt: 'End-to-End Causal Perspective des perioperativen Patientenpfads: von der elektiven Aufnahme oder Notfallaufnahme über die Vorbereitung auf drei Stationen, Patientenabruf, OP-Schleuse und Umlagerung, die Abläufe in den OP-Sälen und die Übergabe an das AWR-Personal oder die Intensivstation bis zu Verlegungsfreigabe, Bettfreimeldung, Abholung aus dem AWR und Übergabe auf Station',
          caption: 'End-to-End Causal Perspective des OP-Patientenpfads von der Station über den OP bis zur Verlegung.',
        },
        phases: [
          {
            title: 'Präoperative Vorbereitung & Patientenabruf',
            summary:
              'Der Patient wird auf der Station vorbereitet: Aufklärung, Labor, Prämedikation und Checkliste. Erst wenn alle Voraussetzungen erfüllt sind, kann er abgerufen und transportiert werden. Fehlen Schritte, werden sie kurzfristig nachgeholt – der Patient erreicht den Saal später.',
            steps: [
              'Patientenfall auf Station aufgenommen',
              'Vorbereitungsauftrag',
              'OP-Checkliste abgearbeitet',
              'Prämedikation verabreicht',
              'Nüchternheit festgestellt',
              'Abruf durch OP',
              'Patient abgeholt',
              'OP-Schleuse & Identitätskontrolle',
              'Patient im Saal',
            ],
            objects: ['Patient', 'OP-Fall', 'Station', 'Präoperative Vorbereitung', 'Checkliste', 'Aufklärung', 'Labor', 'Prämedikation', 'Patiententransport'],
            question: 'Welche vorbereitenden Schritte verhindern einen pünktlichen Patientenabruf – und welche davon lassen sich früher oder verlässlicher abschließen?',
            image: {
              ...IMG.a2dPreparation,
              alt: 'Causal Perspective der präoperativen Vorbereitung: elektive Aufnahme oder Notfallaufnahme, je Station 1 bis 3 Patientenfall, Vorbereitungsauftrag, OP-Checkliste, Prämedikation, Nüchternheit, Abruf durch den OP und Patient abgeholt, danach OP-Schleuse, Identitätskontrolle, Umlagerung und Patient im Saal; abzweigend „Vorbereitung nachholen“ sowie die Absetzungen wegen fehlender Nüchternheit und zu späten Saalbeginns',
              caption: 'Präoperative Vorbereitung, Patientenabruf, Transport und nachgeholte Vorbereitungsschritte.',
            },
          },
          {
            title: 'Einleitung, Operation & Saalsteuerung',
            summary:
              'Patient, OP-Saal, Anästhesieteam und chirurgisches Team treffen zusammen. Auf Einleitung und Eingriff folgen Ausleitung, Saalaustritt und der Wechsel zum nächsten Patienten. Verzögert sich ein früher Fall, kann sich die Abweichung über alle folgenden OPs des Saaltags aufbauen.',
            steps: [
              'Patient im Saal',
              'Lagerung geprüft',
              'Anästhesiebeginn',
              'Anästhesiefreigabe',
              'Team-Time-Out',
              'Schnitt',
              'Naht',
              'Ausleitung',
              'Anästhesieende',
              'Saal verlassen',
              'Saal gereinigt',
            ],
            objects: ['Patient', 'OP-Fall', 'OP-Saal', 'Anästhesieteam', 'OP-Team', 'Fachrichtung', 'Vorgänger- und Folgeeingriff'],
            question: 'Entsteht die Verzögerung tatsächlich im OP-Saal – oder sehen wir dort nur die Auswirkung einer Ursache, die bereits vorher entstanden ist?',
            image: {
              ...IMG.a2dSurgery,
              alt: 'Causal Perspective des Saaltags: vom Saalbeginn über Umlagerung und Patient im Saal in vier parallele Saalstränge mit Lagerung geprüft, Anästhesiebeginn, Anästhesiefreigabe, Team-Time-Out, Schnitt, Naht, Ausleitung und Anästhesieende bis Saal verlassen und Saal gereinigt, anschließend Übergabe an das AWR-Personal oder die Intensivstation und Saalende',
              caption: 'Einleitung, Operation und Saalbelegung: Auf dem Saaltag bauen sich fallübergreifende Verzögerungskaskaden auf.',
            },
          },
          {
            title: 'Aufwachraum, Bett & Rückverlegung',
            summary:
              'Nach dem Eingriff wird der Patient im Aufwachraum versorgt und anschließend auf Station oder Intensivstation verlegt. Ist er verlegungsbereit, aber noch kein Bett gemeldet, bleibt der AWR-Platz belegt. Ist der AWR voll, kann der nächste Patient den OP-Saal nicht verlassen.',
            steps: [
              'Übergabe an AWR-Personal',
              'Überwachung begonnen',
              'Schmerztherapie begonnen',
              'Verlegungsfreigabe',
              'Bett frei gemeldet',
              'Abholung aus AWR',
              'Übergabe Station',
            ],
            objects: ['Patient', 'OP-Fall', 'Aufwachraum', 'AWR-Platz', 'Verlegungsfreigabe', 'Stationsbett', 'Station', 'Intensivstation', 'Patiententransport'],
            question: 'Was hält den Patienten nach der Verlegungsfreigabe tatsächlich im Aufwachraum – das fehlende Bett, der Transport oder ein anderer Engpass?',
            image: {
              ...IMG.a2dBedRelease,
              alt: 'Causal Perspective von Aufwachraum und Bettfreigabe: von Patient im Saal über die Verlegungsfreigabe zu „Bett frei melden“ für Station 1 bis 4 beziehungsweise „Bett frei gemeldet“, weiter zur Abholung aus dem AWR und zur Übergabe auf Station 1 bis 4',
              caption: 'Rückstau zwischen Aufwachraum, Bettfreimeldung, Patiententransport und OP-Saal.',
            },
          },
        ],
        objectsNote:
          'Ein Patient kann mehrere Eingriffe haben, ein OP-Saal versorgt pro Saaltag mehrere Patienten nacheinander, AWR-Plätze und Stationsbetten werden von wechselnden Patienten belegt. Diese gemeinsam genutzten Ressourcen verbinden Fälle über Fallgrenzen hinweg – genau dort entstehen Verzögerungen, die eine reine Einzelfallsicht nicht erklärt.',

        findingsHeading: 'Fünf Findings entlang des OP-Patientenpfads',
        findingsLead:
          'Die Findings führen von der Management-Kennzahl über drei widerlegte Verdachtsmomente bis zu den fallübergreifenden Kaskaden. Jedes verschiebt die Frage von „Wo zeigt sich das Problem?“ zu „Wo entsteht es?“.',
        findings: [
          {
            area: 'Kennzahlen',
            title: 'Die Kennzahlen zeigen das Wo – aber noch nicht das Warum',
            metric: '67,2 %',
            metricLabel: 'der ersten OPs eines Saaltags beginnen pünktlich – innerhalb von 15 Minuten nach geplantem Saaleintritt',
            text: [
              'Nur 67,2 % der ersten OPs beginnen pünktlich. 431 OPs sind von einem OP-Hold betroffen, insgesamt 374,1 Stunden blockierte OP-Kapazität. 143 Eingriffe werden abgesetzt, davon 107 wegen Zeitmangels.',
              'Das Problem scheint klar: Der OP verliert Zeit und Kapazität. Die Kennzahlen sagen aber nicht, wo dieser Verlust entsteht.',
            ],
            shift: {
              from: 'Wie wird der OP schneller?',
              to: 'Wo entsteht der Zeitverlust, der im OP sichtbar wird?',
            },
            image: {
              ...IMG.a2dDashboard,
              alt: 'Management-Dashboard OP-Bereich „Kapazität sichern. Schnittstellen gemeinsam steuern.“: 67,2 % Erstfälle pünktlich (640 von 952), 431 OPs mit OP-Hold, 374,1 Stunden kumulierte Hold-Zeit, 514 OPs nach 15:30 Uhr fertig und 143 abgesetzte Eingriffe, davon 107 wegen Zeitmangels und 36 wegen fehlender Nüchternheit; darunter die OPs nach 15:30 Uhr je Saal',
              caption: 'Management-Dashboard: pünktliche Erstfälle, OP-Holds, blockierte Saalzeit, Tagesende und abgesetzte Eingriffe.',
            },
          },
          {
            area: 'Gegenprüfung',
            title: 'Drei naheliegende Verdächtige – keiner hält der Gegenprüfung stand',
            metric: '0 von 3',
            metricLabel: 'naheliegenden Erklärungen – Anästhesieteam C, Saal 4 und AWR-Personal – halten dem Vergleich vergleichbarer Fälle stand',
            text: [
              'Die ersten Analysen zeigen drei auffällige Zusammenhänge. Jeder davon legt eine schnelle Maßnahme nahe: Team C trainieren, Saal 4 optimieren, mehr Personal in den Aufwachraum.',
              'Die Daten waren korrekt. Die naheliegenden Schlussfolgerungen waren nicht ausreichend begründet.',
            ],
            table: {
              text: true,
              caption: 'Rohvergleich und Gegenprüfung',
              head: ['Verdacht', 'Rohvergleich', 'Gegenprüfung'],
              rows: [
                [
                  'Anästhesieteam C ist langsamer',
                  'Einleitung im Mittel 29,7 min (Team A 18,7, Team B 18,3)',
                  'Bei vergleichbaren Patienten (ASA) gleich schnell – Team C betreut vor allem die schweren Fälle',
                ],
                [
                  'Saal 4 arbeitet ineffizient',
                  'Deutlich höherer Median der Wechselzeit',
                  'Saal 4 übernimmt Fälle aus mehreren Fachrichtungen; die Fachrichtungswechsel kosten Zeit, nicht der Saal',
                ],
                [
                  'Zu wenig Personal im AWR',
                  'Holdquote 40,5 % bei reduzierter, 14,5 % bei voller Besetzung',
                  'Der AWR ist belegt, weil Patienten auf ein Bett warten – der Engpass liegt weiter hinten in der Ressourcenkette',
                ],
              ],
            },
            shift: {
              from: 'Team C trainieren, Saal 4 optimieren, mehr AWR-Personal',
              to: 'Hält der Unterschied stand, wenn wir vergleichbare Fälle vergleichen?',
            },
            image: {
              ...IMG.a2dRawComparisons,
              alt: 'Drei Dashboard-Kacheln mit Rohvergleichen: Anästhesieeinleitung im Mittel 22,1 Minuten bei 1.607 Eingriffen (Team A 18,7, Team B 18,3, Team C 29,7 Minuten), Wechselzeit im Mittel 40,5 Minuten bei einem Median von 28,3 Minuten und 1.305 Wechseln (Saal 4 mit einem Median von 40,8 Minuten gegenüber 26,0 bis 27,6 Minuten in Saal 1 bis 3) sowie eine Holdquote von 14,5 % bei voller und 40,5 % bei reduzierter AWR-Besetzung',
              caption: 'Auffällige Zusammenhänge im Rohvergleich: Anästhesieteam, Wechselzeit je Saal und Holdquote nach AWR-Besetzung.',
            },
            extraImages: [
              {
                ...IMG.a2dTeamCCheck,
                alt: 'Minerva-Antwort zur Einleitungsdauer: Team C betreut zu 88,2 % Patienten der ASA-Klassen III–IV (450 von 510), Team A und B zusammen zu 10,2 % (112 von 1.097); bei vergleichbaren Patientengruppen nach ASA-Klasse und vorhandenem Zugang liegen die Mittelwerte nahe beieinander, etwa 22,4 gegenüber 22,6 Minuten bei ASA III–IV mit vorhandenem Zugang',
                caption: 'Team C: Der Patientenmix nach ASA-Klasse erklärt den größten Teil der längeren Einleitungsdauer.',
              },
              {
                ...IMG.a2dStaffingCheck,
                alt: 'Minerva-Tabelle „Warum bleiben AWR-Plätze gebunden?“ für 1.619 Verläufe bei voller und 504 bei reduzierter Besetzung: In beiden Gruppen bleiben verlegungsbereite Patienten im Mittel rund eine Stunde im AWR (66,4 beziehungsweise 61,2 Minuten), der größere Teil davon zwischen Verlegungsfreigabe und Bettfreimeldung',
                caption: 'AWR-Personal: Verlegungsfähige Patienten bleiben bei voller wie reduzierter Besetzung rund eine Stunde im AWR – vor allem vor der Bettfreimeldung.',
              },
            ],
            deepDive: {
              title: 'Vom Symptom zur Root-Cause-Analyse',
              prompt: [
                'Analysiere, warum Operationen abgesagt wurden.',
                'Welche Vorgänger-OPs und Ressourcenkonflikte haben zu den 107 wegen Zeitmangels abgesetzten Eingriffen beigetragen?',
              ],
              text: [
                'Von den 143 abgesetzten Eingriffen wurden 107 wegen Zeitmangels abgesetzt. „Zeitmangel“ ist allerdings kein Root Cause, sondern der dokumentierte Anlass am Ende einer Entwicklung.',
                'Die 107 Fälle verteilen sich auf 95 Saaltage. Um zu verstehen, wie die fehlende Zeit entstanden ist, reicht der Blick auf den abgesetzten Patienten nicht. Die Analyse bezieht die Vorgänger-OPs desselben Saaltags und die gemeinsam genutzten Ressourcen ein. Drei Verzögerungsmuster wiederholen sich:',
              ],
              points: [
                { title: 'Vor dem OP', text: 'Vorbereitungsschritte werden nachgeholt.' },
                { title: 'Nach dem OP', text: 'Patienten bleiben durch OP-Holds länger im Saal.' },
                { title: 'Zwischen den Eingriffen', text: 'Verzögerungen aus Vorgängerfällen übertragen sich auf nachfolgende OPs.' },
              ],
              images: [
                {
                  ...IMG.a2dCancellationCauses,
                  alt: 'Saaltag-Ansicht, gefiltert auf die 107 wegen Zeitmangels abgesetzten Eingriffe auf 95 Saaltagen, daneben die Minerva-Antwort: Alle Absetzungen betreffen elektive Eingriffe, auf diesen Saaltagen wurden 115 Vorbereitungen nachgeholt, und 39 der Tage haben keine ausgewiesene Startverspätung; als Fehlerbilder folgen nachgeholte Prämedikation (35), fehlendes Labor (28), fehlende Einwilligung (28) und unvollständige Checkliste (24)',
                  caption: 'Minerva: Ursachen der 107 wegen Zeitmangels abgesetzten Eingriffe – ein verspäteter Tagesbeginn allein erklärt sie nicht.',
                },
                {
                  ...IMG.a2dDocumentedDelays,
                  alt: 'Minerva-Tabelle zu den Saaleintritten: 144 Vorgänge mit vorgängerbedingter Verzögerung, im Mittel 1 Stunde 55 Minuten, und 57 Vorgänge mit AWR-bedingter Saalblockierung (OP-Hold), im Mittel 1 Stunde 7 Minuten und maximal 2 Stunden 52 Minuten',
                  caption: 'Minerva: vor- und nachgelagerte Verzögerungen – Vorgängerverspätung und AWR-bedingte OP-Holds.',
                },
              ],
            },
            note: {
              title: 'Die Ursache einer abgesetzten OP liegt nicht zwingend im abgesetzten Fall selbst. Sie kann Stunden früher und bei einem anderen Patienten entstanden sein.',
            },
          },
          {
            area: 'Vorbereitung',
            title: 'Nachgeholte Vorbereitung lässt den Erstfall platzen',
            metric: '26,3 % vs. 91,8 %',
            metricLabel: 'pünktliche erste Saaleintritte mit beziehungsweise ohne nachgeholte Vorbereitung – insgesamt sind es 67,2 %',
            text: [
              'In 752 von 2.400 Fällen (31,3 %) wird präoperative Vorbereitung nachgeholt, im Mittel rund 45 Minuten. Die dokumentierten Gründe sind eine unvollständige Checkliste, die Prämedikation, die Aufklärung und das Labor.',
              'Besonders deutlich wird der Zusammenhang beim ersten Fall des Tages: Mit nachgeholter Vorbereitung beginnen nur 26,3 % pünktlich, ohne nachgeholte Vorbereitung 91,8 % – insgesamt sind es 67,2 %.',
            ],
            prompt:
              'Welche fehlenden Vorbereitungsschritte treiben verspätete erste Saaleintritte? Auf welchen Stationen treten sie besonders häufig auf?',
            table: {
              caption: 'Dokumentierte Gründe für nachgeholte Vorbereitung',
              head: ['Nachholgrund', 'Fälle', 'Anteil'],
              rows: [
                ['Checkliste unvollständig', '223', '29,7 %'],
                ['Prämedikation', '189', '25,1 %'],
                ['Aufklärung', '187', '24,9 %'],
                ['Labor', '153', '20,3 %'],
                ['Gesamt', '752', '100 %'],
              ],
            },
            shift: {
              from: 'Warum startet der erste OP zu spät?',
              to: 'Welcher Vorbereitungsschritt fehlt beim Abruf – und auf welcher Station?',
            },
            image: {
              ...IMG.a2dFirstCasePunctuality,
              alt: 'Saaltag-Ansicht mit Filter auf nachgeholte Vorbereitung und Minerva-Überblick zum OP-Bereich 2025: 261 OP-Tage mit 952 Saaltagen in 4 OP-Sälen und 2.257 durchgeführten Eingriffen; Pünktlichkeit des Tagesstarts 67,2 % gesamt, 26,3 % mit und 91,8 % ohne nachgeholte Vorbereitung; bei 84,3 % der verspäteten Tagesstarts wurde die Vorbereitung der ersten OP nachgeholt',
              caption: 'Einfluss der Vorbereitung auf die Pünktlichkeit des ersten Saaleintritts.',
            },
            extraImages: [
              {
                ...IMG.a2dReworkPattern,
                alt: 'Causal Perspective der Vorbereitung mit aktiviertem Fehlermuster „Nachbearbeitung“: rote Rücksprünge vom angenommenen Abrufauftrag zurück zum Vorbereitungsauftrag – 521 Fälle auf Station 2, 143 auf Station 3 und 88 auf Station 1',
                caption: 'Fehlermuster „Nachbearbeitung“: Nach dem Abruf springt der Prozess zurück in die Vorbereitung.',
              },
              {
                ...IMG.a2dReworkReasons,
                alt: 'Detailansicht der Aktivität „Vorbereitung nachholen (Start)“ mit 752 Einträgen: Checkliste unvollständig 29,65 %, Prämedikation fehlt 25,13 %, Einwilligung fehlt 24,87 %, Labor fehlt 20,35 %',
                caption: 'Nachholgründe aus den Eigenschaften der Aktivität: 752 nachgeholte Vorbereitungen.',
              },
              {
                ...IMG.a2dReworkByWard,
                alt: 'Minerva-Kreisdiagramm „Nachholvorbereitung nach Herkunftsstation“: Station 2 mit 521 Fällen (69 %), Station 3 mit 143 (19 %) und Station 1 mit 88 (12 %)',
                caption: 'Minerva: Rund 69 % der nachgeholten Vorbereitungen entfallen auf Station 2.',
              },
            ],
          },
          {
            area: 'AWR & Bett',
            title: 'Der OP ist blockiert, weil die Station kein Bett meldet',
            metric: '66,9 min',
            metricLabel: 'vergehen auf Station 2 im Mittel von der Verlegungsfreigabe bis zur Bettfreimeldung – auf Station 1 sind es 19,3 Minuten',
            text: [
              'Die Analyse des Pfads Verlegungsfreigabe → Bettfreimeldung → Abholung zeigt deutliche Unterschiede zwischen den Stationen.',
              'Der anschließende Transport dauert auf allen drei Stationen vergleichbare 15–16 Minuten. Der Engpass ist also nicht die Abholung, sondern die Bettfreimeldung.',
              'Wird ein verlegungsbereiter Patient nicht weiterverlegt, bleibt sein AWR-Platz belegt. Füllt sich der AWR, reicht der Rückstau bis in den OP.',
            ],
            table: {
              caption: 'Von der Verlegungsfreigabe bis zur Bettfreimeldung je Station',
              head: ['Station', 'Verlegungsfreigabe bis Bettfreimeldung', 'Erste Bettfreimeldung meist um'],
              rows: [
                ['Station 1', '19,3 min', '12:00 Uhr'],
                ['Station 3', '45,6 min', '13:00 Uhr'],
                ['Station 2', '66,9 min', '13:30 Uhr'],
              ],
            },
            shift: {
              from: 'Brauchen wir mehr Personal im Aufwachraum?',
              to: 'Warum ist der Aufwachraum zum Zeitpunkt des Holds voll?',
            },
            image: {
              ...IMG.a2dBedReleasePaths,
              alt: 'Causal Perspective von der Verlegungsfreigabe (2.123 Fälle) über „Bett frei melden“ je Station zur Abholung aus dem AWR: Station 2 mit 952 Fällen (45 %) und im Mittel 1 Stunde 6 Minuten, Station 3 mit 727 Fällen (34 %) und 45 Minuten, Station 1 mit 444 Fällen (21 %) und 19 Minuten bis zur Bettfreimeldung; danach jeweils rund 15 Minuten bis zur Abholung',
              caption: 'Wartezeit zwischen Verlegungsfreigabe, Bettfreimeldung und Abholung nach Station.',
            },
            extraImages: [
              {
                ...IMG.a2dBedReleaseByWard,
                alt: 'Minerva-Antwort „Bettfreimeldung: Station 2 wartet am längsten“: im Mittel 19,3 Minuten auf Station 1 (444 Freimeldungen), 45,6 Minuten auf Station 3 (727) und 66,9 Minuten auf Station 2 (952); Station 2 benötigt rund 48 Minuten länger als Station 1, die Transportwartezeit liegt auf allen Stationen bei 15 bis 16 Minuten',
                caption: 'Minerva: Station 2 benötigt bis zur Bettfreimeldung rund 3,5-mal so lange wie Station 1.',
              },
              {
                ...IMG.a2dBedReleaseTimeline,
                alt: 'Zeitliche Verteilung der Ereignisse im Tagesverlauf mit eingeblendetem Einzelfall: Patient im Saal, Übergabe an das AWR-Personal, Verlegungsfreigabe, „Bett frei melden (Station 2)“ 2 Stunden 16 Minuten später, Abholung aus dem AWR und Übergabe auf Station 2',
                caption: 'Einzelfall im Tagesverlauf: Zwischen Verlegungsfreigabe und Bettfreimeldung vergehen über zwei Stunden.',
              },
              {
                ...IMG.a2dFirstBedRelease,
                alt: 'Minerva-Tabelle „Erste Bettfreimeldung je Kalendertag und Station“ mit dokumentierten Freimeldungen, Kalendertagen, mittlerer und medianer erster Tagesmeldung und häufigster exakter Uhrzeit: Auf Station 2 fällt die erste Meldung an 245 von 257 Tagen (95,3 %) auf dieselbe Uhrzeit, auf Station 3 an 224 von 252 Tagen (88,9 %)',
                caption: 'Stationsabhängige Muster: Die erste Bettfreimeldung des Tages fällt fast immer auf dieselbe feste Uhrzeit.',
              },
            ],
            note: {
              title: 'Eine Verzögerung auf der Station wird dort sichtbar, wo man sie zunächst nicht vermutet: im OP-Saal.',
            },
          },
          {
            area: 'Kaskaden',
            title: 'Der OP-Stau entsteht zwischen den Fällen',
            metric: '33 → 74 → 110 min',
            metricLabel: 'Startverzögerung der ersten drei Eingriffe in Saal 4 am 25.11.2025 – der vierte geplante Eingriff wird wegen Zeitmangels abgesetzt',
            text: [
              'Die beiden Hauptmechanismen laufen in entgegengesetzte Richtungen.',
              'Mit dem Patientenfluss: Nutzen mehrere Eingriffe nacheinander denselben Saal, setzt sich ein später Start von Fall zu Fall fort. In Saal 4 am 25.11.2025 muss beim ersten Eingriff die Checkliste nachgeholt werden. Der Fall startet mit 33 Minuten Verzögerung, der nächste mit 74, der dritte mit 110 Minuten. Der vierte geplante Eingriff wird wegen Zeitmangels abgesetzt.',
              'Gegen den Patientenfluss: Patienten warten nach der Verlegungsfreigabe auf ein Stationsbett, AWR-Plätze bleiben belegt, im Beispiel kommt eine verspätete Abholung hinzu. Am Ende sind mehrere OP-Säle gleichzeitig betroffen – mit Holds von 59, 42 und 60 Minuten.',
            ],
            table: {
              caption: 'Saal 4 am 25.11.2025: vier Eingriffe, eine Kaskade',
              head: ['Eingriff', 'Planbeginn', 'Saaleintritt', 'Planabweichung', 'Abgesetzt'],
              rows: [
                ['OP 423 · Appendektomie', '08:30:00', '09:03:17', '+33 min', 'nein'],
                ['OP 2057 · Sigmaresektion', '10:55:26', '12:09:03', '+74 min', 'nein'],
                ['OP 2119 · Hüft-Endoprothese', '12:34:28', '14:24:56', '+110 min', 'nein'],
                ['OP 215 · Sigmaresektion', '–', '–', '–', 'ja, 15:30 Uhr'],
              ],
            },
            shift: {
              from: 'Warum wurde dieser Eingriff abgesetzt?',
              to: 'Welche früheren Fälle und Ressourcenkonflikte haben die Zeit verbraucht?',
            },
            image: {
              ...IMG.a2dForwardCascade,
              alt: 'Saaltag-Ansicht von Saal 4 am 25.11.2025, nach Zeit sortiert: Patient 1 im Saal um 09:03 Uhr, Patient 2 um 12:09 Uhr, Patient 3 um 14:24 Uhr; der vierte Eingriff wird um 15:30 Uhr als „OP abgesetzt (Kaskade Saalbeginn zu spät)“ dokumentiert; darunter die Übergaben der Vorgänger an den Aufwachraum, Verlegungsfreigaben, Bettfreimeldungen und Abholungen',
              caption: 'Vier Eingriffe, eine Kaskade: Saal 4 am 25.11.2025.',
            },
            extraImages: [
              {
                ...IMG.a2dForwardCascadeTable,
                alt: 'Minerva-Tabelle Saal 4 am 25.11.2025: OP 423 (Appendektomie) mit nachgeholter, unvollständiger Checkliste startet 33 Minuten nach Plan, OP 2057 (Sigmaresektion) 74 Minuten und OP 2119 (Hüft-Endoprothese) 110 Minuten nach Plan; OP 215 (Sigmaresektion) wird um 15:30 Uhr wegen Zeitmangels abgesetzt, während der Saal noch bis 16:17 Uhr durch OP 2119 belegt ist',
                caption: 'Verzögerungen am Fall selbst und durch vorherige OPs: Die Kaskade beginnt mit der nachgeholten Checkliste am Morgen.',
              },
              {
                ...IMG.a2dBacklogView,
                alt: 'Bettenfreigabe-Perspektive am Beispieltag 10.07.2025, gefiltert auf mittlere und lange OP-Holds: acht Verläufe von der Verlegungsfreigabe über „Bett frei gemeldet“ (im Mittel 55 Minuten später) und die Abholung aus dem AWR (weitere 22 Minuten) bis zur Übergabe auf Station; davor die Übergaben aus Saal 1, 3 und 4 an das AWR-Personal',
                caption: 'Rückstaukette: verspätete Bettfreimeldung und Abholung – AWR-Plätze bleiben belegt.',
              },
              {
                ...IMG.a2dBacklogCause,
                alt: 'Minerva-Ursachenbild „Warum entsteht der OP-Hold?“: Ein noch nicht gemeldetes Stationsbett (zwei auffällige Wartezeiten zur Station 2 von 2 Stunden 39 Minuten und 3 Stunden 7 Minuten) und eine verzögerte Abholung trotz gemeldetem Bett (59 Minuten zur Station 1) halten verlegungsfähige Patienten im Aufwachraum; die AWR-Kapazität bleibt gebunden, OP-Holds blockieren Saal 1 für 59, Saal 3 für 42 und Saal 4 für 60 Minuten – zusammen 2 Stunden 41 Minuten',
                caption: 'Ursachenbild: Patienten können den OP-Saal nicht verlassen – Holds von 59, 42 und 60 Minuten.',
              },
            ],
            deepDive: {
              title: 'Vier Auslöser, eine Folge',
              prompt: 'Fasse die Ursachen der Absetzungen wegen Zeitmangels zusammen.',
              text: [
                'Vier Auslöser führen zur selben Folge: Folgeeingriffe rutschen nach hinten, die verbleibende Tageskapazität nimmt ab. Reicht sie nicht mehr, wird der nächste geplante Eingriff wegen Zeitmangels abgesetzt.',
              ],
              points: [
                { title: 'Unvollständige Vorbereitung', text: 'Nachholen vor Transport oder Saaleintritt → späterer Start.' },
                { title: 'Belegter AWR / fehlendes Bett', text: 'Patient kann nicht weiterverlegt werden → späterer Saalaustritt.' },
                { title: 'Notfalleinschub', text: 'Geplante Reihenfolge und verfügbare Kapazität verändern sich.' },
                { title: 'Gebündelte Bettfreimeldungen', text: 'Verlegungsfähige Patienten bleiben länger im AWR.' },
              ],
              images: [
                {
                  ...IMG.a2dFourTriggers,
                  alt: 'Minerva-Ursachendiagramm: Unvollständige Vorbereitung führt über das Nachholen vor Transport oder Saaleintritt zu einem späteren Erst- oder Folgestart, ein belegter AWR über den OP-Hold zu späterem Saalaustritt und Wechsel, ein Notfalleinschub verändert Reihenfolge und Kapazität; alle drei verringern die verbleibende Tageskapazität, bis ein geplanter Eingriff nicht mehr beginnen kann und wegen Zeitmangels abgesetzt wird',
                  caption: 'Minerva: Auslöser einer Verzögerungskette bis zur Absetzung wegen Zeitmangels.',
                },
                {
                  ...IMG.a2dBedReleaseChain,
                  alt: 'Minerva-Ursachendiagramm zur Bettfreimeldung: Ein regelmäßig später Meldestart – als mögliche organisatorische Freigabeschwelle oder alternativ als gebündelte Dokumentation oder technische Zeitsetzung – lässt Stationsbetten für verlegungsfähige Patienten fehlen; der Patient bleibt trotz medizinischer Freigabe im AWR, nach der Bettmeldung folgen weitere 15 bis 16 Minuten bis zur Abholung, der AWR-Platz bleibt belegt, die nächste Übernahme aus dem OP muss warten und der Patient verbleibt im OP: Hold und Saalblockade',
                  caption: 'Minerva: Gebündelte Bettfreimeldungen tragen den Rückstau bis zur Saalblockade.',
                },
              ],
            },
            note: {
              title: 'Die Absetzung entsteht am Ende des Tages. Die Kaskade beginnt bereits am Morgen.',
            },
          },
        ],

        aiContext: {
          heading: 'Warum KI Causal Process Mining braucht',
          lead:
            'Generative KI kann Muster schnell zusammenfassen und Maßnahmen formulieren. Im OP-Beispiel hätte sie aus den Rohvergleichen sofort drei Maßnahmen abgeleitet: Team C schulen, Saal 4 optimieren, mehr Personal in den Aufwachraum. Keine davon hätte die Ursache getroffen.',
          blocks: [
            {
              title: 'Prozessdaten allein liefern noch keine Bedeutung',
              text: [
                'Systemdaten zeigen Werte und Ereignisse: einen Zeitstempel für die Bettfreimeldung, einen Nachholgrund, eine ASA-Klasse. Sie erklären aber nicht automatisch, was ein Merkmal fachlich bedeutet – etwa dass eine ASA-III/IV-Einleitung länger dauern darf, dass ein Fachrichtungswechsel ein anderes Rüsten verlangt oder dass Stationen ihre Betten nach festen Abläufen freimelden.',
                'Unternehmenskontext ergänzt diese Bedeutung. Causal Process Mining prüft anschließend, wie Merkmale, Prozessverhalten und Ergebnisse über Fälle und Ressourcen hinweg zusammenhängen. Minerva verbindet diese Ebenen im Dialog und macht die Analyse für den Anwender zugänglich.',
              ],
              quote: 'Prozessdaten liefern die Fakten. Unternehmenskontext liefert die Bedeutung. Causal Process Mining prüft die Ursachenhypothesen.',
            },
            {
              title: 'Verändern auf Basis der richtigen Analyse',
              text: [
                'Für KI-gestützte Prozessentscheidungen sind deshalb vier Dinge entscheidend: die richtige fachliche Granularität, Beziehungen zwischen Patienten, Ressourcen und Ereignissen, Unternehmenskontext und eine Analyse, die Korrelationen nicht vorschnell als Ursachen interpretiert.',
              ],
              quote: 'Einen Prozess auf Basis der falschen Analyse zu verändern, macht ihn nicht besser – nur schneller falsch.',
            },
          ],
          image: {
            ...IMG.minervaAgentsVsLlm,
            alt: 'Übersicht „Was Minerva-Agenten leisten, was ein LLM allein nicht kann“: Architektur, Agenten & Skills, Konfigurierbarkeit, belegte Antworten, Governance, Kontext, Kausalität und kontinuierlicher Kreislauf 24/7',
            caption: 'Was Minerva-Agenten leisten, was ein LLM allein nicht kann.',
          },
          note: 'Causal Process Mining schafft die analytische Grundlage. Minerva macht sie im Dialog nutzbar.',
        },

        takeaways: {
          heading: 'Was Causal Process Mining hier verändert',
          lead: [
            'Klassisches Process Mining zeigt sehr gut, was passiert: Varianten, Durchlaufzeiten, Wartezeiten, Wiederholungen und Abweichungen. Für das Warum braucht es zusätzlich Fachlogik, Kontext und fallübergreifende Beziehungen.',
            'Der Healthcare-Case zeigt vier Dinge, die eine reine KPI- oder Einzelfallanalyse leicht übersieht:',
          ],
          items: [
            {
              title: 'Korrelation ist nicht automatisch Ursache',
              text: 'Team C, Saal 4 und AWR-Personal zeigen, wie verführerisch Rohvergleiche sind.',
            },
            {
              title: 'Der betroffene Fall trägt seine Ursache nicht zwingend selbst',
              text: 'Die Absetzung kann durch Vorgängerfälle oder andere Patienten vorbereitet worden sein.',
            },
            {
              title: 'Gemeinsam genutzte Ressourcen verbinden Fälle',
              text: 'Saal, AWR-Platz und Stationsbett erzeugen Abhängigkeiten über Fallgrenzen hinweg.',
            },
            {
              title: 'Nicht jedes Finding braucht eine Maßnahme',
              text: 'Einige Ursachen werden priorisiert, andere weiter untersucht oder verworfen.',
            },
          ],
        },

        measures: {
          heading: 'Vom Finding zur priorisierten Maßnahme',
          lead:
            'Ein Finding verändert noch keinen Prozess. Nach der Analyse entscheidet der Prozessverantwortliche, welche Erkenntnisse tatsächlich bearbeitet werden sollen. Im Business Impact Board werden Findings nach erwarteter Wirkung, Umsetzungsaufwand, Risiko und Unsicherheit bewertet; Process Excellence und Fachbereich priorisieren gemeinsam, welche Entscheidungshypothese als Pilot umgesetzt wird.',
          tableHeading: 'Mögliche Verbesserungsrichtungen',
          items: [
            {
              finding: 'Bettfreimeldung und AWR-Rückstau',
              measure: 'Prozess der Bettfreimeldung gemeinsam mit den Stationen prüfen',
              benefit: 'OP-Holds, blockierte OP-Kapazität, Absetzungen',
            },
            {
              finding: 'Präoperative Vorbereitung',
              measure: 'Vorbereitung vor dem Patientenabruf vollständig abschließen',
              benefit: 'Pünktlichkeit Erstfall, Folgeverzögerungen',
            },
            {
              finding: 'Unvollständige Vorbereitung (31,3 %)',
              measure: 'Checkliste, Prämedikation, Aufklärung und Labor vor dem Abruf prüfen',
              benefit: 'Nachholquote, Pflegeaufwand, Pünktlichkeit',
            },
            {
              finding: 'Fachrichtungswechsel in Saal 4',
              measure: 'Belegung nach Fachrichtung bündeln, unvermeidbare Wechsel realistisch einplanen',
              benefit: 'Wechselzeit, Saalende, Absetzungen',
            },
            {
              finding: 'Team C und AWR-Personal',
              measure: 'Keine Maßnahme – Scheinkorrelation; Patientenmix beziehungsweise Bettenengpass weiter beobachten',
              benefit: 'Unsicherheit',
            },
          ],
          image: {
            ...IMG.a2dImpactBoard,
            alt: 'Business Impact Board mit vier Findings aus dem OP-Case in der Impact-/Aufwand-Matrix: F-001 zur Vorbereitung erst am OP-Tag und F-002 zu den 107 wegen Zeitmangels abgesetzten OPs als strategisch, F-004 zu den hohen Saalwechselzeiten in Saal 4 als Quick Win und F-003 „Verdacht erhärtet sich nicht: Team C leitet langsamer ein“ mit niedriger Priorität',
            caption: 'Business Impact Board: vom Finding zur priorisierten Handlungsoption.',
          },
          note: 'Die Priorisierung ist eine fachliche Entscheidung. Minerva bereitet Analysewege, Kontext und Handlungsoptionen vor; Kontrolle und Entscheidungshoheit bleiben jederzeit nachvollziehbar beim Prozessverantwortlichen und Fachbereich.',
        },

        loop: {
          heading: 'Der Kreislauf: Insight → Action → Impact → Feedback',
          lead:
            'Nach der Priorisierung wird eine Maßnahme als Pilot umgesetzt und ihre Wirkung anhand derselben Prozessdaten erneut gemessen. Minerva Frontier Agents können diesen Regelkreis kontinuierlich begleiten: neue Findings erkennen, Hypothesen weiterentwickeln und die Wirkung umgesetzter Maßnahmen beobachten.',
          steps: [
            { step: 'Insight', text: 'Vorbereitung und AWR-/Bett-Mechanismen tragen zu sichtbaren Kapazitätsverlusten im OP bei.' },
            { step: 'Action', text: 'Vorbereitung vor dem Abruf stabilisieren; Ursache der späten Bettfreimeldung organisatorisch adressieren.' },
            { step: 'Impact', text: 'Erstfall-Pünktlichkeit, Holds, blockierte OP-Kapazität, Absetzungen und Saalende erneut messen.' },
            { step: 'Feedback', text: 'Zeigt die Umsetzung nicht die erwartete Wirkung, wird die Ursachenhypothese überprüft und angepasst.' },
          ],
          questions: [
            'Beginnen mehr erste OPs innerhalb von 15 Minuten nach Plan?',
            'Sinkt die Quote nachgeholter Vorbereitung – und auf welchen Stationen?',
            'Gehen OP-Holds und blockierte OP-Kapazität zurück?',
            'Werden weniger Eingriffe wegen Zeitmangels abgesetzt?',
            'Enden weniger OPs nach dem geplanten Saalende um 15:30 Uhr?',
            'Verschiebt sich der Engpass nur an eine andere Stelle zwischen Station, OP, Aufwachraum und Bett?',
          ],
        },

        principlesHeading: 'Vier Prinzipien für die Analyse',
        principles: [
          {
            title: 'Granularität erhalten',
            text: 'Patient, Saal, AWR-Platz und Bett bleiben verbunden, statt den Prozess vorab auf einen linearen Fall zu reduzieren.',
          },
          {
            title: 'Mit der Business-Frage beginnen',
            text: 'Die Causal Perspective wird für die konkrete Fachfrage gebildet – End-to-End, Vorbereitung, OP, AWR/Bett oder Saaltag.',
          },
          {
            title: 'Korrelationen gegenprüfen',
            text: 'Ein auffälliger Rohvergleich ist ein Ausgangspunkt, noch keine Root Cause.',
          },
          {
            title: 'Über den Einzelfall hinausschauen',
            text: 'Gemeinsam genutzte Ressourcen verbinden Fälle; die Ursache kann bei einem anderen Patienten liegen.',
          },
        ],

        conclusion: {
          heading: 'Fazit: Wer nur den OP optimiert, behandelt das Symptom',
          text: [
            'Auffällige Kennzahlen allein sind keine ausreichende Steuerungslogik. Team C wirkt langsamer, Saal 4 fällt bei den Wechselzeiten auf, reduzierte AWR-Besetzung korreliert mit mehr Holds. Wer daraus sofort Maßnahmen ableitet, optimiert möglicherweise nur das sichtbarste Symptom.',
            'Causal Process Mining verbindet Prozessdaten, fachliche Beziehungen, gemeinsam genutzte Ressourcen und fallübergreifende Abhängigkeiten. Im OP-Beispiel zeigt sich: Nachgeholte Vorbereitung destabilisiert den Tagesstart. Spät oder gebündelt gemeldete Stationsbetten binden AWR-Plätze und tragen den Rückstau bis in den OP. Verzögerungen setzen sich über Vorgängerfälle von Eingriff zu Eingriff fort.',
            'Aus „den OP optimieren“ wird damit eine konkretere Aufgabe: Vorbereitung stabilisieren, Bett- und AWR-Prozesse gemeinsam betrachten, fallübergreifende Kaskaden verstehen – und anschließend messen, ob die Maßnahmen tatsächlich mehr Stabilität und Kapazität schaffen.',
          ],
          claim: 'Nicht nur sehen, wo die Verzögerung auftritt. Verstehen, wo sie entsteht. Ursachen priorisieren. Wirkung messen.',
        },

        faq: [
          {
            question: 'Was ist Admission-to-Discharge?',
            answer:
              'Admission-to-Discharge ist der End-to-End-Prozess eines Patienten im Krankenhaus von der Aufnahme bis zur Entlassung. Noreja zeigt ihn am OP-Patientenpfad: präoperative Vorbereitung auf der Station, Patientenabruf und Transport, Einleitung und Operation, Ausleitung und Saalaustritt, Versorgung im Aufwachraum sowie Verlegung auf Station oder Intensivstation. Patienten, OP-Säle, AWR-Plätze und Stationsbetten sind dabei über gemeinsam genutzte Ressourcen miteinander verbunden.',
          },
          {
            question: 'Was ist der perioperative Patientenpfad?',
            answer:
              'Der perioperative Patientenpfad – auch OP-Patientenpfad – beschreibt den End-to-End-Prozess rund um einen operativen Eingriff: präoperative Vorbereitung und Freigabe, Patientenabruf und Transport, Einleitung und Operation, Ausleitung und Saalaustritt, Versorgung im Aufwachraum (AWR) sowie die Verlegung auf Station oder Intensivstation.',
          },
          {
            question: 'Was ist ein OP-Hold?',
            answer:
              'Bei einem OP-Hold kann ein Patient den OP-Saal nach dem Eingriff nicht verlassen, weil der Aufwachraum voll ist. Der Saal bleibt gebunden, der nächste Eingriff beginnt später. Im synthetischen Demo-Datensatz sind 431 OPs von einem OP-Hold betroffen, insgesamt 374,1 Stunden blockierte OP-Kapazität – ein Wert, der nicht automatisch 1:1 vermeidbar ist.',
          },
          {
            question: 'Warum werden Operationen wegen Zeitmangels abgesetzt?',
            answer:
              '„Zeitmangel“ ist der dokumentierte Anlass, nicht die Ursache. Im OP-Case werden 107 von 143 abgesetzten Eingriffen wegen Zeitmangels abgesetzt, verteilt auf 95 Saaltage. Drei Verzögerungsmuster wiederholen sich: nachgeholte Vorbereitung vor dem OP, OP-Holds nach dem OP und Verzögerungen aus Vorgängerfällen, die sich auf nachfolgende Eingriffe übertragen. Die Ursache kann Stunden früher und bei einem anderen Patienten entstanden sein.',
          },
          {
            question: 'Warum beginnt die erste OP des Tages zu spät?',
            answer:
              'Im Demo-Datensatz vor allem, weil Vorbereitung nachgeholt werden muss. Mit nachgeholter Vorbereitung beginnen nur 26,3 % der ersten Eingriffe pünktlich, ohne 91,8 %. Insgesamt wird in 752 von 2.400 Fällen (31,3 %) Vorbereitung nachgeholt, im Mittel rund 45 Minuten; die dokumentierten Gründe sind eine unvollständige Checkliste, Prämedikation, Aufklärung und Labor.',
          },
          {
            question: 'Braucht der Aufwachraum mehr Personal, wenn bei reduzierter Besetzung mehr OP-Holds entstehen?',
            answer:
              'Nicht zwingend. Die Holdquote liegt bei reduzierter Besetzung bei 40,5 %, bei voller bei 14,5 %. Die Gegenprüfung zeigt jedoch: Der AWR ist belegt, weil verlegungsbereite Patienten auf ein Stationsbett warten – in beiden Besetzungsgruppen im Mittel rund eine Stunde. Der Engpass liegt weiter hinten in der Ressourcenkette, bei der Bettfreimeldung.',
          },
          {
            question: 'Wie hängen Bettenmanagement und OP-Kapazität zusammen?',
            answer:
              'Über den Aufwachraum. Meldet eine Station kein Bett, bleibt ein verlegungsbereiter Patient im AWR; ist der AWR voll, kann der nächste Patient den OP-Saal nicht verlassen. Im Demo-Datensatz vergehen von der Verlegungsfreigabe bis zur Bettfreimeldung auf Station 1 im Mittel 19,3, auf Station 3 45,6 und auf Station 2 66,9 Minuten, während der Transport überall 15–16 Minuten dauert.',
          },
          {
            question: 'Was ist eine Verzögerungskaskade im OP?',
            answer:
              'Eine Kaskade entsteht, wenn sich ein später Start von Eingriff zu Eingriff fortsetzt, weil mehrere Eingriffe nacheinander denselben Saal nutzen. Im Beispiel Saal 4 am 25.11.2025 wird beim ersten Eingriff die Checkliste nachgeholt; die Fälle starten mit 33, 74 und 110 Minuten Verzögerung, der vierte geplante Eingriff wird wegen Zeitmangels abgesetzt. Die Absetzung entsteht am Ende des Tages, die Kaskade beginnt am Morgen.',
          },
          {
            question: 'Leitet ein Anästhesieteam mit längeren Einleitungszeiten langsamer ein?',
            answer:
              'Im Demo-Datensatz nicht. Team C braucht für die Einleitung im Mittel 29,7 Minuten, Team A 18,7 und Team B 18,3. Team C betreut aber vor allem die schweren Fälle: 88,2 % seiner Patienten gehören zu den ASA-Klassen III–IV. Bei vergleichbaren Patienten nach ASA-Klasse ist Team C gleich schnell – eine Scheinkorrelation, keine Ursache.',
          },
          {
            question: 'Welche Daten braucht die Analyse des OP-Patientenpfads?',
            answer:
              'Im Demo-Setup werden 26 Tabellen aus 5 Systemen in einem Event Knowledge Graph zusammengeführt – etwa Patientenfall, Checkliste, Saalbelegung, Anästhesie-Einleitung und -Ausleitung, Patiententransport, Aufwachraum und Bettmeldung. Patient, OP-Fall, Saal, AWR-Platz, Bett und Station bleiben verbunden; erst für die konkrete Fachfrage entsteht eine Causal Perspective.',
          },
          {
            question: 'Welche Rolle spielt der KI-Assistent Minerva?',
            answer:
              'Minerva beantwortet Fachfragen im Dialog – etwa „Analysiere, warum Operationen abgesagt wurden.“ –, bildet Vergleichsgruppen, bezieht Vorgänger-OPs und gemeinsam genutzte Ressourcen ein und trennt belegte Befunde von Ursachenhypothesen. Die Entscheidung über Maßnahmen bleibt beim Prozessverantwortlichen und Fachbereich.',
          },
          {
            question: 'Stammen die Kennzahlen aus einem echten Krankenhaus?',
            answer:
              'Nein. Alle Kennzahlen stammen aus einem synthetischen perioperativen Datensatz mit 2.400 OP-Vorgängen. Sie zeigen die Analysemethode und sind keine Produktivkennzahlen eines Krankenhauses.',
          },
        ],

        caseHeading: 'Die vollständige Case-Beschreibung',
        caseText:
          'Event Knowledge Graph, die Causal Perspectives für Vorbereitung, OP und Aufwachraum, alle fünf Findings mit ihren Analyseschritten, die Root-Cause-Analyse der Absetzungen mit Minerva und der Weg ins Business Impact Board – Schritt für Schritt im Noreja Help Center.',
        caseCta: 'Case im Help Center lesen',
      },

      en: {
        scenario: 'End-to-end process · Surgical patient pathway in hospitals',
        metaTitle: 'Admission-to-Discharge: Hospital & OR Process Mining | Noreja',
        metaDescription:
          'Admission-to-discharge on the surgical pathway: causal process mining finds causes of OR holds, late first cases and cancellations – often outside the OR.',
        keywords: [
          'admission-to-discharge',
          'surgical patient pathway',
          'perioperative process',
          'process mining in healthcare',
          'hospital process mining',
          'OR management',
          'operating room efficiency',
          'OR capacity',
          'first case on-time start',
          'surgery cancellations',
          'OR hold',
          'PACU',
          'patient flow',
          'bed management',
          'turnover time',
          'root cause analysis',
          'AI in hospitals',
          'event knowledge graph',
          'causal process mining',
        ],
        tagline:
          'How causal process mining reveals hidden causes between the ward, the recovery room and the operating room.',
        intro: {
          heading: 'The symptom shows in the OR. The cause lies elsewhere.',
          text: [
            'Many OR initiatives pursue the same goals: more predictable schedules, better utilisation of the operating rooms and fewer delays or cancellations. On-time starts, turnover times and OR holds look like the obvious levers.',
            'Yet in the perioperative process, delays often arise somewhere else entirely: in incomplete preparation on the ward, in a missing bed after the recovery room, or in a backlog at shared resources.',
          ],
          quote: 'The problem becomes visible in the OR. The cause often lies elsewhere. Optimising only the OR treats the symptom.',
        },
        definition:
          'Admission-to-discharge describes a patient’s path through the hospital, from admission to discharge. This case looks at the surgical patient pathway, also called the perioperative patient pathway: the end-to-end process around a surgical procedure with preoperative preparation and clearance, patient call-up and transport, anaesthesia induction and surgery, emergence and leaving the operating room, care in the recovery room (PACU) and the transfer to a ward or the intensive care unit. On a process slide the flow looks linear. In reality, several patients, teams and shared resources interlock: an operating room waits for a patient, a patient for complete preparation, a PACU bay for the transfer of the previous patient – and that patient for a free bed on the ward. Causal process mining preserves this granularity and the relationships between patient, surgery, operating room, PACU, bed and ward.',
        demoNote:
          'Note: the figures on this page come from a synthetic perioperative dataset of 2,400 surgical cases. They illustrate the analysis method and are not production figures of any hospital. Apart from the event knowledge graph, the screenshots show the German user interface.',
        definitionImage: {
          ...IMG.a2dEntityModelEn,
          alt: 'Event knowledge graph of the surgical patient pathway: activities from 26 tables grouped into four operating rooms, three wards, one PACU, cancellations and the holistic cross-cutting activities – from patient admission, checklist, premedication and fasting status through patient in the operating room and anaesthesia to transfer clearance, bed release and handover to the ward',
          caption:
            'Event knowledge graph of the OR process: patient, surgical case, operating room, PACU, bed and ward stay connected – complexity is reduced during analysis, not already at data import.',
        },

        keyFacts: [
          {
            value: '67.2%',
            label: 'First cases on time',
            detail: 'OR entry within 15 minutes of the planned time',
          },
          {
            value: '431',
            label: 'OR holds',
            detail: 'the patient cannot leave the OR because the PACU is full',
          },
          {
            value: '143',
            label: 'Cancelled procedures',
            detail: '107 for lack of time, 36 because the patient was not fasting',
          },
          {
            value: '374.1 h',
            label: 'Blocked OR capacity',
            detail: 'cumulative hold time; not automatically avoidable one to one',
          },
          {
            value: '514',
            label: 'Surgeries leaving the OR after 15:30',
            detail: 'overrun beyond the planned end of the OR day',
          },
          {
            value: '752',
            label: 'Preparations completed late',
            detail: '31.3% of all surgical cases, about 45 minutes on average',
          },
          {
            value: '2,400',
            label: 'Surgical cases',
            detail: 'entire synthetic dataset',
          },
          {
            value: '26',
            label: 'Tables from 5 systems',
            detail: 'combined in one event knowledge graph in the demo setup',
          },
        ],

        phasesHeading: 'The process in three blocks',
        phasesLead:
          'The end-to-end causal perspective connects ward, operating room, PACU and bed in one business view. Only for the concrete business question is a matching causal perspective derived from it – for example end-to-end, preparation, surgery, PACU and bed release, or the OR day.',
        phasesImage: {
          ...IMG.a2dEndToEnd,
          alt: 'End-to-end causal perspective of the perioperative patient pathway: from elective or emergency admission through preparation on three wards, patient call-up, OR transfer area and transfer to the table, the flows in the operating rooms and the handover to PACU staff or the intensive care unit, to transfer clearance, bed release, collection from the PACU and handover to the ward',
          caption: 'End-to-end causal perspective of the surgical patient pathway from the ward through the OR to the transfer.',
        },
        phases: [
          {
            title: 'Preoperative preparation & patient call-up',
            summary:
              'The patient is prepared on the ward: informed consent, lab tests, premedication and checklist. Only when all prerequisites are met can the patient be called up and transported. If steps are missing, they are completed at short notice – and the patient reaches the operating room later.',
            steps: [
              'Case admitted on ward',
              'Preparation order',
              'Surgical checklist completed',
              'Premedication given',
              'Fasting status confirmed',
              'Call-up by the OR',
              'Patient collected',
              'OR transfer area & identity check',
              'Patient in OR',
            ],
            objects: ['Patient', 'Surgical case', 'Ward', 'Preoperative preparation', 'Checklist', 'Informed consent', 'Lab tests', 'Premedication', 'Patient transport'],
            question: 'Which preparatory steps prevent an on-time patient call-up – and which of them can be completed earlier or more reliably?',
            image: {
              ...IMG.a2dPreparation,
              alt: 'Causal perspective of preoperative preparation: elective or emergency admission, then per ward 1 to 3 the patient case, preparation order, surgical checklist, premedication, fasting status, call-up by the OR and patient collected, followed by OR transfer area, identity check, transfer to the table and patient in OR; branching off are “complete preparation later” and the cancellations for missing fasting and a late OR start',
              caption: 'Preoperative preparation, patient call-up, transport and preparation steps completed late.',
            },
          },
          {
            title: 'Induction, surgery & OR control',
            summary:
              'Patient, operating room, anaesthesia team and surgical team come together. Induction and surgery are followed by emergence, leaving the room and the turnover to the next patient. If an early case is delayed, the deviation can build up across all following surgeries of the OR day.',
            steps: [
              'Patient in OR',
              'Positioning checked',
              'Anaesthesia start',
              'Anaesthesia release',
              'Team time-out',
              'Incision',
              'Suture',
              'Emergence',
              'Anaesthesia end',
              'Patient leaves OR',
              'OR cleaned',
            ],
            objects: ['Patient', 'Surgical case', 'Operating room', 'Anaesthesia team', 'Surgical team', 'Specialty', 'Preceding and following procedure'],
            question: 'Does the delay really arise in the operating room – or do we only see the effect of a cause that arose earlier?',
            image: {
              ...IMG.a2dSurgery,
              alt: 'Causal perspective of the OR day: from the start of the day through transfer to the table and patient in OR into four parallel room strands with positioning checked, anaesthesia start, anaesthesia release, team time-out, incision, suture, emergence and anaesthesia end to patient leaves OR and OR cleaned, followed by handover to PACU staff or the intensive care unit and the end of the day',
              caption: 'Induction, surgery and room occupancy: cross-case delay cascades build up over the OR day.',
            },
          },
          {
            title: 'PACU, bed & transfer',
            summary:
              'After surgery the patient is cared for in the recovery room (PACU) and then transferred to a ward or the intensive care unit. If the patient is ready for transfer but no bed has been released yet, the PACU bay stays occupied. If the PACU is full, the next patient cannot leave the operating room.',
            steps: [
              'Handover to PACU staff',
              'Monitoring started',
              'Pain therapy started',
              'Transfer clearance',
              'Bed released',
              'Collection from PACU',
              'Handover to ward',
            ],
            objects: ['Patient', 'Surgical case', 'PACU', 'PACU bay', 'Transfer clearance', 'Ward bed', 'Ward', 'Intensive care unit', 'Patient transport'],
            question: 'What actually keeps the patient in the PACU after transfer clearance – the missing bed, the transport or another bottleneck?',
            image: {
              ...IMG.a2dBedRelease,
              alt: 'Causal perspective of the PACU and bed release: from patient in the operating room through transfer clearance to “release bed” for wards 1 to 4 or “bed released”, then on to collection from the PACU and handover to wards 1 to 4',
              caption: 'Backlog between PACU, bed release, patient transport and operating room.',
            },
          },
        ],
        objectsNote:
          'A patient can have several procedures, an operating room serves several patients in a row per OR day, and PACU bays and ward beds are occupied by changing patients. These shared resources connect cases across case boundaries – which is exactly where delays arise that a single-case view cannot explain.',

        findingsHeading: 'Five findings along the surgical patient pathway',
        findingsLead:
          'The findings lead from the management KPI through three refuted suspicions to the cross-case cascades. Each one shifts the question from “Where does the problem show?” to “Where does it arise?”.',
        findings: [
          {
            area: 'KPIs',
            title: 'The KPIs show the where – but not yet the why',
            metric: '67.2%',
            metricLabel: 'of the first surgeries of an OR day start on time – within 15 minutes of the planned OR entry',
            text: [
              'Only 67.2% of first surgeries start on time. 431 surgeries are affected by an OR hold, adding up to 374.1 hours of blocked OR capacity. 143 procedures are cancelled, 107 of them for lack of time.',
              'The problem seems clear: the OR is losing time and capacity. But the KPIs do not say where this loss arises.',
            ],
            shift: {
              from: 'How do we make the OR faster?',
              to: 'Where does the time loss that becomes visible in the OR arise?',
            },
            image: {
              ...IMG.a2dDashboard,
              alt: 'Management dashboard for the OR area, “Secure capacity. Manage interfaces together.”: 67.2% of first cases on time (640 of 952), 431 surgeries with an OR hold, 374.1 hours of cumulative hold time, 514 surgeries finished after 15:30 and 143 cancelled procedures, 107 of them for lack of time and 36 for missing fasting; below, the surgeries ending after 15:30 per operating room',
              caption: 'Management dashboard: first cases on time, OR holds, blocked OR time, end of day and cancelled procedures.',
            },
          },
          {
            area: 'Cross-check',
            title: 'Three obvious suspects – none survives the cross-check',
            metric: '0 of 3',
            metricLabel: 'obvious explanations – anaesthesia team C, OR 4 and PACU staffing – hold up when comparable cases are compared',
            text: [
              'The first analyses show three conspicuous correlations. Each one suggests a quick measure: train team C, optimise OR 4, add staff to the PACU.',
              'The data was correct. The obvious conclusions were not sufficiently justified.',
            ],
            table: {
              text: true,
              caption: 'Raw comparison and cross-check',
              head: ['Suspicion', 'Raw comparison', 'Cross-check'],
              rows: [
                [
                  'Anaesthesia team C is slower',
                  'Induction takes 29.7 min on average (team A 18.7, team B 18.3)',
                  'Equally fast with comparable patients (ASA) – team C mainly cares for the severe cases',
                ],
                [
                  'OR 4 works inefficiently',
                  'Clearly higher median turnover time',
                  'OR 4 takes cases from several specialties; the specialty changes cost time, not the room',
                ],
                [
                  'Too few staff in the PACU',
                  'Hold rate 40.5% with reduced, 14.5% with full staffing',
                  'The PACU is occupied because patients are waiting for a bed – the bottleneck lies further down the resource chain',
                ],
              ],
            },
            shift: {
              from: 'Train team C, optimise OR 4, add PACU staff',
              to: 'Does the difference hold up when we compare comparable cases?',
            },
            image: {
              ...IMG.a2dRawComparisons,
              alt: 'Three dashboard tiles with raw comparisons: anaesthesia induction averaging 22.1 minutes over 1,607 procedures (team A 18.7, team B 18.3, team C 29.7 minutes), turnover time averaging 40.5 minutes with a median of 28.3 minutes over 1,305 turnovers (OR 4 with a median of 40.8 minutes versus 26.0 to 27.6 minutes in ORs 1 to 3), and a hold rate of 14.5% with full and 40.5% with reduced PACU staffing',
              caption: 'Conspicuous correlations in the raw comparison: anaesthesia team, turnover time per room and hold rate by PACU staffing.',
            },
            extraImages: [
              {
                ...IMG.a2dTeamCCheck,
                alt: 'Minerva answer on induction time: 88.2% of team C’s patients belong to ASA classes III–IV (450 of 510), compared with 10.2% for teams A and B together (112 of 1,097); in comparable patient groups by ASA class and existing venous access the averages are close, for example 22.4 versus 22.6 minutes for ASA III–IV with access in place',
                caption: 'Team C: the patient mix by ASA class explains most of the longer induction time.',
              },
              {
                ...IMG.a2dStaffingCheck,
                alt: 'Minerva table “Why do PACU bays stay tied up?” for 1,619 cases with full and 504 with reduced staffing: in both groups, patients ready for transfer stay in the PACU for about an hour on average (66.4 and 61.2 minutes), most of it between transfer clearance and bed release',
                caption: 'PACU staffing: patients ready for transfer stay about an hour in the PACU with full and reduced staffing alike – mostly before the bed is released.',
              },
            ],
            deepDive: {
              title: 'From symptom to root cause analysis',
              prompt: [
                'Analyse why surgeries were cancelled.',
                'Which preceding surgeries and resource conflicts contributed to the 107 procedures cancelled for lack of time?',
              ],
              text: [
                'Of the 143 cancelled procedures, 107 were cancelled for lack of time. “Lack of time”, however, is not a root cause but the documented reason at the end of a development.',
                'The 107 cases are spread across 95 OR days. To understand how the missing time arose, looking at the cancelled patient is not enough. The analysis includes the preceding surgeries of the same OR day and the shared resources. Three delay patterns recur:',
              ],
              points: [
                { title: 'Before surgery', text: 'Preparation steps are completed late.' },
                { title: 'After surgery', text: 'Patients stay in the operating room longer because of OR holds.' },
                { title: 'Between procedures', text: 'Delays from preceding cases carry over to the following surgeries.' },
              ],
              images: [
                {
                  ...IMG.a2dCancellationCauses,
                  alt: 'OR-day view filtered on the 107 procedures cancelled for lack of time on 95 OR days, next to the Minerva answer: all cancellations concern elective procedures, 115 preparations were completed late on these days, and 39 of the days show no start delay; the documented error patterns that follow are premedication completed late (35), missing lab tests (28), missing consent (28) and an incomplete checklist (24)',
                  caption: 'Minerva: causes of the 107 procedures cancelled for lack of time – a late start of the day alone does not explain them.',
                },
                {
                  ...IMG.a2dDocumentedDelays,
                  alt: 'Minerva table on OR entries: 144 cases with a delay caused by the preceding case, averaging 1 hour 55 minutes, and 57 cases with the room blocked by a full PACU (OR hold), averaging 1 hour 7 minutes and at most 2 hours 52 minutes',
                  caption: 'Minerva: upstream and downstream delays – late preceding cases and PACU-related OR holds.',
                },
              ],
            },
            note: {
              title: 'The cause of a cancelled surgery does not necessarily lie in the cancelled case itself. It may have arisen hours earlier and with a different patient.',
            },
          },
          {
            area: 'Preparation',
            title: 'Late preparation derails the first case',
            metric: '26.3% vs. 91.8%',
            metricLabel: 'first OR entries on time with and without preparation completed late – 67.2% overall',
            text: [
              'In 752 of 2,400 cases (31.3%), preoperative preparation is completed late, taking about 45 minutes on average. The documented reasons are an incomplete checklist, premedication, informed consent and lab tests.',
              'The link is particularly clear for the first case of the day: with preparation completed late, only 26.3% start on time; without it, 91.8% do – 67.2% overall.',
            ],
            prompt:
              'Which missing preparation steps drive late first OR entries? On which wards do they occur particularly often?',
            table: {
              caption: 'Documented reasons for preparation completed late',
              head: ['Reason', 'Cases', 'Share'],
              rows: [
                ['Incomplete checklist', '223', '29.7%'],
                ['Premedication', '189', '25.1%'],
                ['Informed consent', '187', '24.9%'],
                ['Lab tests', '153', '20.3%'],
                ['Total', '752', '100%'],
              ],
            },
            shift: {
              from: 'Why does the first surgery start late?',
              to: 'Which preparation step is missing at call-up – and on which ward?',
            },
            image: {
              ...IMG.a2dFirstCasePunctuality,
              alt: 'OR-day view filtered on preparation completed late, with a Minerva overview of the OR area in 2025: 261 OR days with 952 room days in 4 operating rooms and 2,257 procedures performed; first-case punctuality of 67.2% overall, 26.3% with and 91.8% without preparation completed late; for 84.3% of late day starts, the preparation of the first surgery was completed late',
              caption: 'Effect of preparation on the punctuality of the first OR entry.',
            },
            extraImages: [
              {
                ...IMG.a2dReworkPattern,
                alt: 'Causal perspective of preparation with the error pattern “rework” switched on: red loops from the accepted call-up order back to the preparation order – 521 cases on ward 2, 143 on ward 3 and 88 on ward 1',
                caption: 'Error pattern “rework”: after call-up, the process jumps back into preparation.',
              },
              {
                ...IMG.a2dReworkReasons,
                alt: 'Detail view of the activity “complete preparation later (start)” with 752 entries: incomplete checklist 29.65%, premedication missing 25.13%, consent missing 24.87%, lab tests missing 20.35%',
                caption: 'Reasons from the activity properties: 752 preparations completed late.',
              },
              {
                ...IMG.a2dReworkByWard,
                alt: 'Minerva pie chart “Late preparation by ward of origin”: ward 2 with 521 cases (69%), ward 3 with 143 (19%) and ward 1 with 88 (12%)',
                caption: 'Minerva: about 69% of the preparations completed late fall to ward 2.',
              },
            ],
          },
          {
            area: 'PACU & bed',
            title: 'The OR is blocked because the ward does not release a bed',
            metric: '66.9 min',
            metricLabel: 'pass on average on ward 2 between transfer clearance and bed release – on ward 1 it is 19.3 minutes',
            text: [
              'Analysing the path transfer clearance → bed release → collection shows clear differences between the wards.',
              'The subsequent transport takes a comparable 15–16 minutes on all three wards. So the bottleneck is not the collection but the bed release.',
              'If a patient who is ready for transfer is not moved on, their PACU bay stays occupied. When the PACU fills up, the backlog reaches back into the OR.',
            ],
            table: {
              caption: 'From transfer clearance to bed release per ward',
              head: ['Ward', 'Transfer clearance to bed release', 'First bed release usually at'],
              rows: [
                ['Ward 1', '19.3 min', '12:00'],
                ['Ward 3', '45.6 min', '13:00'],
                ['Ward 2', '66.9 min', '13:30'],
              ],
            },
            shift: {
              from: 'Do we need more staff in the PACU?',
              to: 'Why is the PACU full at the time of the hold?',
            },
            image: {
              ...IMG.a2dBedReleasePaths,
              alt: 'Causal perspective from transfer clearance (2,123 cases) through “release bed” per ward to collection from the PACU: ward 2 with 952 cases (45%) and 1 hour 6 minutes on average, ward 3 with 727 cases (34%) and 45 minutes, ward 1 with 444 cases (21%) and 19 minutes until the bed is released; then about 15 minutes each until collection',
              caption: 'Waiting time between transfer clearance, bed release and collection by ward.',
            },
            extraImages: [
              {
                ...IMG.a2dBedReleaseByWard,
                alt: 'Minerva answer “Bed release: ward 2 waits longest”: on average 19.3 minutes on ward 1 (444 releases), 45.6 minutes on ward 3 (727) and 66.9 minutes on ward 2 (952); ward 2 needs about 48 minutes longer than ward 1, while the transport wait is 15 to 16 minutes on every ward',
                caption: 'Minerva: ward 2 takes about 3.5 times as long as ward 1 to release a bed.',
              },
              {
                ...IMG.a2dBedReleaseTimeline,
                alt: 'Distribution of events over the day with a single case overlaid: patient in OR, handover to PACU staff, transfer clearance, “release bed (ward 2)” 2 hours 16 minutes later, collection from the PACU and handover to ward 2',
                caption: 'A single case over the day: more than two hours pass between transfer clearance and bed release.',
              },
              {
                ...IMG.a2dFirstBedRelease,
                alt: 'Minerva table “First bed release per calendar day and ward” with documented releases, calendar days, mean and median first release of the day and the most frequent exact time: on ward 2 the first release falls on the same time on 245 of 257 days (95.3%), on ward 3 on 224 of 252 days (88.9%)',
                caption: 'Ward-specific patterns: the first bed release of the day almost always falls on the same fixed time.',
              },
            ],
            note: {
              title: 'A delay on the ward becomes visible where you would not expect it at first: in the operating room.',
            },
          },
          {
            area: 'Cascades',
            title: 'The OR backlog arises between cases',
            metric: '33 → 74 → 110 min',
            metricLabel: 'start delay of the first three procedures in OR 4 on 25 November 2025 – the fourth planned procedure is cancelled for lack of time',
            text: [
              'The two main mechanisms run in opposite directions.',
              'With the patient flow: when several procedures use the same operating room one after another, a late start carries over from case to case. In OR 4 on 25 November 2025, the checklist has to be completed late for the first procedure. That case starts 33 minutes late, the next one 74 and the third 110 minutes late. The fourth planned procedure is cancelled for lack of time.',
              'Against the patient flow: after transfer clearance, patients wait for a ward bed, PACU bays stay occupied, and in the example a late collection adds to it. In the end, several operating rooms are affected at the same time – with holds of 59, 42 and 60 minutes.',
            ],
            table: {
              caption: 'OR 4 on 25 November 2025: four procedures, one cascade',
              head: ['Procedure', 'Planned start', 'OR entry', 'Deviation', 'Cancelled'],
              rows: [
                ['Surgery 423 · Appendectomy', '08:30:00', '09:03:17', '+33 min', 'no'],
                ['Surgery 2057 · Sigmoid resection', '10:55:26', '12:09:03', '+74 min', 'no'],
                ['Surgery 2119 · Hip replacement', '12:34:28', '14:24:56', '+110 min', 'no'],
                ['Surgery 215 · Sigmoid resection', '–', '–', '–', 'yes, 15:30'],
              ],
            },
            shift: {
              from: 'Why was this procedure cancelled?',
              to: 'Which earlier cases and resource conflicts used up the time?',
            },
            image: {
              ...IMG.a2dForwardCascade,
              alt: 'OR-day view of OR 4 on 25 November 2025, sorted by time: patient 1 in the room at 09:03, patient 2 at 12:09, patient 3 at 14:24; the fourth procedure is recorded at 15:30 as “surgery cancelled (cascade, late room start)”; below, the predecessors’ handovers to the PACU, transfer clearances, bed releases and collections',
              caption: 'Four procedures, one cascade: OR 4 on 25 November 2025.',
            },
            extraImages: [
              {
                ...IMG.a2dForwardCascadeTable,
                alt: 'Minerva table for OR 4 on 25 November 2025: surgery 423 (appendectomy) with an incomplete checklist completed late starts 33 minutes behind plan, surgery 2057 (sigmoid resection) 74 minutes and surgery 2119 (hip replacement) 110 minutes behind plan; surgery 215 (sigmoid resection) is cancelled at 15:30 for lack of time while the room is still occupied by surgery 2119 until 16:17',
                caption: 'Delays in the case itself and from previous surgeries: the cascade begins with the checklist completed late in the morning.',
              },
              {
                ...IMG.a2dBacklogView,
                alt: 'Bed release perspective on the example day of 10 July 2025, filtered on medium and long OR holds: eight cases from transfer clearance through “bed released” (55 minutes later on average) and collection from the PACU (another 22 minutes) to handover to the ward; before that, the handovers from ORs 1, 3 and 4 to PACU staff',
                caption: 'Backlog chain: late bed release and collection – PACU bays stay occupied.',
              },
              {
                ...IMG.a2dBacklogCause,
                alt: 'Minerva cause picture “Why does the OR hold arise?”: a ward bed not yet released (two conspicuous waits for ward 2 of 2 hours 39 minutes and 3 hours 7 minutes) and a delayed collection despite a released bed (59 minutes for ward 1) keep patients ready for transfer in the PACU; PACU capacity stays tied up, and OR holds block OR 1 for 59, OR 3 for 42 and OR 4 for 60 minutes – 2 hours 41 minutes in total',
                caption: 'Cause picture: patients cannot leave the operating room – holds of 59, 42 and 60 minutes.',
              },
            ],
            deepDive: {
              title: 'Four triggers, one consequence',
              prompt: 'Summarise the causes of the cancellations for lack of time.',
              text: [
                'Four triggers lead to the same consequence: following procedures slip back and the remaining capacity of the day shrinks. When it is no longer sufficient, the next planned procedure is cancelled for lack of time.',
              ],
              points: [
                { title: 'Incomplete preparation', text: 'Completed before transport or OR entry → later start.' },
                { title: 'Occupied PACU / missing bed', text: 'The patient cannot be transferred → later exit from the OR.' },
                { title: 'Emergency add-on case', text: 'The planned sequence and the available capacity change.' },
                { title: 'Batched bed releases', text: 'Patients ready for transfer stay longer in the PACU.' },
              ],
              images: [
                {
                  ...IMG.a2dFourTriggers,
                  alt: 'Minerva cause diagram: incomplete preparation leads, via completion before transport or OR entry, to a later first or follow-up start; an occupied PACU leads, via the OR hold, to a later exit from the room and later turnover; an emergency add-on changes sequence and capacity; all three reduce the remaining capacity of the day until a planned procedure can no longer start and is cancelled for lack of time',
                  caption: 'Minerva: triggers of a delay chain that ends in a cancellation for lack of time.',
                },
                {
                  ...IMG.a2dBedReleaseChain,
                  alt: 'Minerva cause diagram on bed release: a regularly late start of bed releases – possibly an organisational release threshold, alternatively batched documentation or a technical time stamp – means ward beds are missing for patients ready for transfer; the patient stays in the PACU despite medical clearance, another 15 to 16 minutes pass after the bed release until collection, the PACU bay stays occupied, the next handover from the OR has to wait and the patient remains in the OR: hold and blocked room',
                  caption: 'Minerva: batched bed releases carry the backlog all the way to a blocked operating room.',
                },
              ],
            },
            note: {
              title: 'The cancellation happens at the end of the day. The cascade begins in the morning.',
            },
          },
        ],

        aiContext: {
          heading: 'Why AI needs causal process mining',
          lead:
            'Generative AI can summarise patterns and formulate measures quickly. In the OR example it would immediately have derived three measures from the raw comparisons: train team C, optimise OR 4, add staff to the PACU. None of them would have hit the cause.',
          blocks: [
            {
              title: 'Process data alone does not provide meaning',
              text: [
                'System data shows values and events: a timestamp for the bed release, a reason for late preparation, an ASA class. But it does not automatically explain what a feature means in business terms – for example that an ASA III/IV induction may take longer, that a change of specialty requires a different set-up, or that wards release their beds according to fixed routines.',
                'Company context adds this meaning. Causal process mining then tests how features, process behaviour and outcomes are connected across cases and resources. Minerva combines these layers in a dialogue and makes the analysis accessible to the user.',
              ],
              quote: 'Process data provides the facts. Company context provides the meaning. Causal process mining tests the cause hypotheses.',
            },
            {
              title: 'Changing a process on the basis of the right analysis',
              text: [
                'For AI-supported process decisions, four things are therefore decisive: the right business granularity, relationships between patients, resources and events, company context, and an analysis that does not rashly interpret correlations as causes.',
              ],
              quote: 'Changing a process on the basis of the wrong analysis does not make it better – only wrong faster.',
            },
          ],
          image: {
            ...IMG.minervaAgentsVsLlm,
            alt: 'Overview “What Minerva agents do that an LLM alone cannot”: architecture, agents and skills, configurability, evidenced answers, governance, context, causality and a continuous 24/7 loop',
            caption: 'What Minerva agents do that an LLM alone cannot.',
          },
          note: 'Causal process mining creates the analytical basis. Minerva makes it usable in dialogue.',
        },

        takeaways: {
          heading: 'What causal process mining changes here',
          lead: [
            'Classic process mining is very good at showing what happens: variants, cycle times, waiting times, repetitions and deviations. The why additionally requires business logic, context and cross-case relationships.',
            'The healthcare case shows four things that a pure KPI or single-case analysis easily overlooks:',
          ],
          items: [
            {
              title: 'Correlation is not automatically causation',
              text: 'Team C, OR 4 and PACU staffing show how tempting raw comparisons are.',
            },
            {
              title: 'The affected case does not necessarily carry its own cause',
              text: 'The cancellation may have been set up by preceding cases or other patients.',
            },
            {
              title: 'Shared resources connect cases',
              text: 'Operating room, PACU bay and ward bed create dependencies across case boundaries.',
            },
            {
              title: 'Not every finding needs a measure',
              text: 'Some causes are prioritised, others investigated further or discarded.',
            },
          ],
        },

        measures: {
          heading: 'From finding to prioritised measure',
          lead:
            'A finding does not change a process yet. After the analysis, the process owner decides which insights are actually worked on. In the Business Impact Board, findings are assessed by expected impact, implementation effort, risk and uncertainty; process excellence and the responsible department jointly prioritise which decision hypothesis is piloted.',
          tableHeading: 'Possible improvement directions',
          items: [
            {
              finding: 'Bed release and PACU backlog',
              measure: 'Review the bed release process together with the wards',
              benefit: 'OR holds, blocked OR capacity, cancellations',
            },
            {
              finding: 'Preoperative preparation',
              measure: 'Complete preparation fully before the patient is called up',
              benefit: 'First-case punctuality, knock-on delays',
            },
            {
              finding: 'Incomplete preparation (31.3%)',
              measure: 'Check checklist, premedication, informed consent and lab tests before call-up',
              benefit: 'Late-preparation rate, nursing workload, punctuality',
            },
            {
              finding: 'Specialty changes in OR 4',
              measure: 'Bundle scheduling by specialty and plan unavoidable changes realistically',
              benefit: 'Turnover time, end of the OR day, cancellations',
            },
            {
              finding: 'Team C and PACU staffing',
              measure: 'No measure – spurious correlation; keep monitoring the patient mix and the bed bottleneck',
              benefit: 'Uncertainty',
            },
          ],
          image: {
            ...IMG.a2dImpactBoard,
            alt: 'Business Impact Board with four findings from the OR case in the impact/effort matrix: F-001 on preparation only on the day of surgery and F-002 on the 107 surgeries cancelled for lack of time as strategic, F-004 on the high turnover times in OR 4 as a quick win, and F-003 “Suspicion not confirmed: team C induces more slowly” as low priority',
            caption: 'Business Impact Board: from finding to prioritised option for action.',
          },
          note: 'Prioritisation is a business decision. Minerva prepares analysis paths, context and options for action; control and decision-making authority remain traceable with the process owner and the responsible department at all times.',
        },

        loop: {
          heading: 'The loop: Insight → Action → Impact → Feedback',
          lead:
            'After prioritisation, a measure is piloted and its effect is measured again using the same process data. Minerva Frontier Agents can accompany this control loop continuously: detecting new findings, developing hypotheses further and observing the effect of measures implemented.',
          steps: [
            { step: 'Insight', text: 'Preparation and PACU/bed mechanisms contribute to visible capacity losses in the OR.' },
            { step: 'Action', text: 'Stabilise preparation before call-up; address the cause of late bed releases organisationally.' },
            { step: 'Impact', text: 'Measure first-case punctuality, holds, blocked OR capacity, cancellations and the end of the OR day again.' },
            { step: 'Feedback', text: 'If implementation does not show the expected effect, the cause hypothesis is reviewed and adjusted.' },
          ],
          questions: [
            'Do more first surgeries start within 15 minutes of plan?',
            'Does the share of preparation completed late fall – and on which wards?',
            'Do OR holds and blocked OR capacity decrease?',
            'Are fewer procedures cancelled for lack of time?',
            'Do fewer surgeries end after the planned end of the OR day at 15:30?',
            'Does the bottleneck merely shift elsewhere between ward, OR, PACU and bed?',
          ],
        },

        principlesHeading: 'Four principles for the analysis',
        principles: [
          {
            title: 'Preserve granularity',
            text: 'Patient, operating room, PACU bay and bed stay connected instead of reducing the process to a linear case up front.',
          },
          {
            title: 'Start with the business question',
            text: 'The causal perspective is built for the concrete business question – end-to-end, preparation, surgery, PACU and bed, or the OR day.',
          },
          {
            title: 'Cross-check correlations',
            text: 'A conspicuous raw comparison is a starting point, not yet a root cause.',
          },
          {
            title: 'Look beyond the single case',
            text: 'Shared resources connect cases; the cause may lie with a different patient.',
          },
        ],

        conclusion: {
          heading: 'Conclusion: optimising only the OR treats the symptom',
          text: [
            'Conspicuous KPIs alone are not sufficient steering logic. Team C looks slower, OR 4 stands out for its turnover times, and reduced PACU staffing correlates with more holds. Anyone who derives measures from this straight away may only be optimising the most visible symptom.',
            'Causal process mining connects process data, business relationships, shared resources and cross-case dependencies. The OR example shows: preparation completed late destabilises the start of the day. Ward beds released late or in batches tie up PACU bays and carry the backlog into the OR. Delays carry over from procedure to procedure through preceding cases.',
            '“Optimise the OR” thus becomes a more concrete task: stabilise preparation, look at bed and PACU processes together, understand cross-case cascades – and then measure whether the measures actually create more stability and capacity.',
          ],
          claim: 'Don’t just see where the delay occurs. Understand where it arises. Prioritise causes. Measure the effect.',
        },

        faq: [
          {
            question: 'What is admission-to-discharge?',
            answer:
              'Admission-to-discharge is a patient’s end-to-end process in hospital, from admission to discharge. Noreja shows it on the surgical patient pathway: preoperative preparation on the ward, patient call-up and transport, anaesthesia induction and surgery, emergence and leaving the operating room, care in the recovery room (PACU) and the transfer to a ward or the intensive care unit. Patients, operating rooms, PACU bays and ward beds are connected through shared resources.',
          },
          {
            question: 'What is the perioperative patient pathway?',
            answer:
              'The perioperative patient pathway – also called the surgical patient pathway – is the end-to-end process around a surgical procedure: preoperative preparation and clearance, patient call-up and transport, induction and surgery, emergence and leaving the operating room, care in the recovery room (PACU) and the transfer to a ward or the intensive care unit.',
          },
          {
            question: 'What is an OR hold?',
            answer:
              'In an OR hold, a patient cannot leave the operating room after surgery because the recovery room (PACU) is full. The room stays tied up and the next procedure starts later. In the synthetic demo dataset, 431 surgeries are affected by an OR hold, adding up to 374.1 hours of blocked OR capacity – a figure that is not automatically avoidable one to one.',
          },
          {
            question: 'Why are surgeries cancelled for lack of time?',
            answer:
              '“Lack of time” is the documented reason, not the cause. In the OR case, 107 of 143 cancelled procedures are cancelled for lack of time, spread across 95 OR days. Three delay patterns recur: preparation completed late before surgery, OR holds after surgery, and delays from preceding cases that carry over to the following procedures. The cause may have arisen hours earlier and with a different patient.',
          },
          {
            question: 'Why does the first surgery of the day start late?',
            answer:
              'In the demo dataset mainly because preparation has to be completed late. With preparation completed late, only 26.3% of first procedures start on time; without it, 91.8% do. Overall, preparation is completed late in 752 of 2,400 cases (31.3%), taking about 45 minutes on average; the documented reasons are an incomplete checklist, premedication, informed consent and lab tests.',
          },
          {
            question: 'Does the PACU need more staff if more OR holds occur with reduced staffing?',
            answer:
              'Not necessarily. The hold rate is 40.5% with reduced and 14.5% with full staffing. The cross-check shows, however, that the PACU is occupied because patients ready for transfer are waiting for a ward bed – for about an hour on average in both staffing groups. The bottleneck lies further down the resource chain, at the bed release.',
          },
          {
            question: 'How are bed management and OR capacity connected?',
            answer:
              'Through the recovery room. If a ward does not release a bed, a patient ready for transfer stays in the PACU; if the PACU is full, the next patient cannot leave the operating room. In the demo dataset, it takes 19.3 minutes on average from transfer clearance to bed release on ward 1, 45.6 on ward 3 and 66.9 on ward 2, while the transport takes 15–16 minutes everywhere.',
          },
          {
            question: 'What is a delay cascade in the OR?',
            answer:
              'A cascade arises when a late start carries over from procedure to procedure because several procedures use the same operating room one after another. In the example of OR 4 on 25 November 2025, the checklist is completed late for the first procedure; the cases start 33, 74 and 110 minutes late, and the fourth planned procedure is cancelled for lack of time. The cancellation happens at the end of the day, the cascade begins in the morning.',
          },
          {
            question: 'Is an anaesthesia team with longer induction times slower?',
            answer:
              'Not in the demo dataset. Team C needs 29.7 minutes on average for induction, team A 18.7 and team B 18.3. But team C mainly cares for the severe cases: 88.2% of its patients belong to ASA classes III–IV. With comparable patients by ASA class, team C is just as fast – a spurious correlation, not a cause.',
          },
          {
            question: 'What data does the analysis of the surgical patient pathway need?',
            answer:
              'In the demo setup, 26 tables from 5 systems are combined in one event knowledge graph – for example the patient case, checklist, room occupancy, anaesthesia induction and emergence, patient transport, PACU stay and bed release. Patient, surgical case, operating room, PACU bay, bed and ward stay connected; a causal perspective is only derived for the concrete business question.',
          },
          {
            question: 'What role does the AI assistant Minerva play?',
            answer:
              'Minerva answers business questions in dialogue – such as “Analyse why surgeries were cancelled.” –, builds comparison groups, includes preceding surgeries and shared resources, and separates evidenced findings from cause hypotheses. The decision on measures stays with the process owner and the responsible department.',
          },
          {
            question: 'Are the figures from a real hospital?',
            answer:
              'No. All figures come from a synthetic perioperative dataset of 2,400 surgical cases. They illustrate the analysis method and are not production figures of any hospital.',
          },
        ],

        caseHeading: 'The full case description',
        caseText:
          'Event knowledge graph, the causal perspectives for preparation, surgery and PACU, all five findings with their analysis steps, the root cause analysis of the cancellations with Minerva and the way into the Business Impact Board – step by step in the Noreja Help Center (in German).',
        caseCta: 'Read the case in the Help Center',
      },
    },
  },
  {
    id: 'claims-to-payment',
    name: 'Claims-to-Payment',
    caseUrl: 'https://docs.noreja.com/de/article/claims-to-payment-kfz-kaskoschadenregulierung-nach-unwetter',
    dateModified: '2026-12-06',
    content: {
      de: {
        scenario: 'End-to-End-Prozess · Kfz-Kaskoschadenregulierung nach Unwetter',
        metaTitle: 'Claims-to-Payment: Process Mining für Kfz-Schäden | Noreja',
        metaDescription:
          'Claims-to-Payment in der Kfz-Kaskoschadenregulierung nach Hagel: Process Mining zeigt, dass der Engpass bei Besichtigung und Werkstattzuweisung liegt.',
        keywords: [
          'Claims-to-Payment',
          'Schadenregulierung',
          'Kfz-Schadenregulierung',
          'Kaskoschaden',
          'Kfz-Kasko',
          'Hagelschaden',
          'Unwetterschaden',
          'Kumulereignis',
          'Schadenmanagement',
          'Process Mining Versicherung',
          'Werkstattsteuerung',
          'Fahrzeugbesichtigung',
          'Schadentriage',
          'Nachkalkulation',
          'Durchlaufzeit Schadenregulierung',
          'Guidewire ClaimCenter',
          'Event Knowledge Graph',
          'Causal Process Mining',
        ],
        tagline:
          'Von der Schadenmeldung bis zur Zahlung: wie Process Intelligence Wartezeiten, Kapazitätsengpässe und Nacharbeit in der Kfz-Kaskoschadenregulierung sichtbar macht – und in priorisierte Maßnahmen übersetzt.',
        definition:
          'Claims-to-Payment ist der End-to-End-Prozess von der Schadenmeldung bis zur Regulierung und Zahlung. Im Kfz-Kaskogeschäft umfasst er Schadenaufnahme und Deckungsprüfung, Besichtigung und Gutachten, Werkstattzuweisung und Reparatur sowie Abrechnung und Zahlung. Aus Kundensicht klingt das einfach: Schaden melden, prüfen lassen, reparieren, bezahlen. In der Realität greifen mehrere Geschäftsobjekte, Partner und Entscheidungen ineinander – ein Schaden kann aus mehreren Teilschäden bestehen, unterschiedliche Regulierungswege nehmen, mehrere Kalkulationen erzeugen und auf gemeinsam genutzte Gutachter- oder Werkstattkapazitäten treffen. Gerade nach einem Unwetter zeigt sich deshalb, ob nur der Eingang des Prozesses schnell ist – oder ob die gesamte Schadenregulierung mit dem zusätzlichen Volumen umgehen kann.',
        demoNote:
          'Hinweis: Die gezeigten Kennzahlen stammen aus einem synthetischen Demonstrationsdatensatz. Das Datenmodell orientiert sich an Guidewire ClaimCenter. Die Werte veranschaulichen Analysewege und methodische Zusammenhänge und sind keine Produktivkennzahlen eines Kunden.',
        definitionImage: {
          ...IMG.c2pEntityGraph,
          alt: 'Event Knowledge Graph der Kfz-Schadenregulierung: Aktivitäten aus den ClaimCenter-Tabellen cc_claim (Schaden eintreten, melden per Telefon, App oder Internet, Sturm-, Hagel-, Unfall- und Wildschaden), cc_activity (aufnehmen, Deckung prüfen, triagieren), cc_incident, cc_exposure (Teilschaden anlegen), cc_servicerequest für Besichtigung, Werkstattauftrag, Drückreparatur und Mietwagen sowie cc_servicerequestinvoice, cc_transaction_reserve, cc_transaction_payment und cc_check',
          caption:
            'Event Knowledge Graph des Claims-to-Payment-Prozesses: Schaden, Fahrzeugschaden, Teilschaden, Besichtigung, Werkstattauftrag, Abrechnung und Zahlung bleiben als eigene Objekte verbunden. Das Datenmodell orientiert sich an Guidewire ClaimCenter.',
        },

        keyFacts: [
          {
            value: '6.000',
            label: 'Schadensfälle',
            detail: 'in vier Regionen im Jahr 2025',
          },
          {
            value: '1.202',
            label: 'Hagelschäden',
            detail: 'Kumulereignis vom 5. bis 8. Juni 2025',
          },
          {
            value: '42,8 statt 22,2 Tage',
            label: 'Schadeneintritt bis Reparaturabschluss',
            detail: 'Juni-Hagel gegenüber Fällen ohne Hagel im Werkstattpfad',
          },
          {
            value: '8,5 Tage',
            label: 'Reparaturdauer – mit und ohne Hagel',
            detail: 'Werkstattzuweisung bis Reparaturabschluss bleibt stabil',
          },
          {
            value: '251 von 1.604',
            label: 'Dellen im langen Werkstattpfad',
            detail: 'Potenzial für frühere Triage, nicht automatisch Fehlsteuerung',
          },
          {
            value: '1.289',
            label: 'Fälle mit Nachkalkulation',
            detail: '27,7 % der 4.647 Werkstattfälle',
          },
        ],
        keyFactsImage: {
          ...IMG.c2pQuarterlyDashboard,
          alt: 'Management-Dashboard „Schadenabwicklung im Quartalsvergleich“ für 2025: 6.000 Schadenfälle, 37,1 Tage Ø Gesamtlaufzeit, 4.647 Werkstattfälle und 1.353 Drückreparaturen oder Auszahlungen; Tabellen zu Gesamtentwicklung, Laufzeiten entlang des Prozesses, Meldekanälen und Abwicklungsarten, Werkstätten sowie Zahlung je Quartal, mit markierten Spitzen in Q2',
          caption:
            'Management-Dashboard im Quartalsvergleich: Schadenvolumen, Laufzeiten, Meldekanäle, Werkstattsteuerung und Zahlung – die Werte des Hagelquartals Q2 sind markiert.',
        },

        phasesHeading: 'Der Prozess in drei Phasen',
        phasesLead:
          'Schon bei der Schadenaufnahme liegen Informationen in unterschiedlichen Objekten und Systemen. Danach verzweigt der Ablauf je nach Schadenbild in unterschiedliche Regulierungswege. Besichtigung, Gutachten, Werkstatt, Kalkulation und Zahlung müssen fachlich zusammengeführt werden, bevor der Schaden abgeschlossen werden kann.',
        phasesImage: {
          ...IMG.c2pEndToEnd,
          alt: 'Prozessperspektive Claims-to-Payment: Schaden eintreten als Sturm-, Hagel-, Unfall- oder Wildschaden, Schaden melden per Telefon, App oder Internet (KI-unterstützt), Schaden aufnehmen, Deckung prüfen, Schaden triagieren, Fahrzeugschaden erfassen und Teilschaden anlegen; danach Fahrzeugbesichtigung vor Ort oder nicht vor Ort, Werkstattauftrag, Fahrzeugannahme, Reparaturkalkulation und Reparaturabschluss oder Drückreparatur / Auszahlung; parallel Reserve bilden; zum Schluss Abrechnung, Zahlungsfreigabe und Zahllauf',
          caption:
            'Prozessperspektive von der Schadenmeldung bis zum Zahllauf: Nach dem Teilschaden verzweigt der Ablauf in den Werkstattpfad oder den kurzen Weg über Drückreparatur bzw. Auszahlung.',
        },
        phases: [
          {
            title: 'Schadenaufnahme: Meldung, Aufnahme & Deckungsprüfung',
            summary:
              'Ein Schaden kann über App, Internet oder Telefon gemeldet werden. Die digitale Aufnahme wird durch KI unterstützt. Anschließend werden Deckung, Schadenbild und Vollständigkeit geprüft und der Regulierungsweg bestimmt.',
            steps: [
              'Schaden gemeldet',
              'Schaden aufgenommen',
              'Deckung geprüft',
              'Schadenbild eingeordnet',
              'Regulierungsweg bestimmt',
            ],
            objects: ['Schaden', 'Fahrzeugschaden', 'Teilschaden', 'Aufnahme', 'Deckungsprüfung'],
            question:
              'Wie viel Zeit spart die KI bei der Aufnahme – und welchen Anteil hat dieser Vorteil an der gesamten Regulierung?',
          },
          {
            title: 'Besichtigung & Werkstatt: vom Gutachten zur Reparatur',
            summary:
              'Je nach Schadenbild folgen unterschiedliche Wege. Eindeutige Dellen können über Drückreparatur oder fiktive Auszahlung kurz reguliert werden; andere Schäden laufen über Besichtigung, Gutachten, Werkstattzuweisung und Reparatur. Nach dem Hagel werden Besichtigungen teilweise im Hagelzentrum gebündelt. Werden bei der Zerlegung verdeckte Schäden erkannt, kann eine zusätzliche Kalkulation notwendig werden.',
            steps: [
              'Besichtigung freigegeben',
              'Gutachten erstellt',
              'Werkstatt zugewiesen',
              'Fahrzeug angenommen',
              'Reparatur durchgeführt',
              'Gegebenenfalls Nachkalkulation',
            ],
            objects: ['Teilschaden', 'Besichtigung', 'Gutachten', 'Werkstattauftrag', 'Reparaturkalkulation', 'Nachtrag'],
            question:
              'Dauert die Reparatur länger – oder wartet der Schaden auf Besichtigung, Zuweisung oder eine gemeinsam genutzte Ressource?',
          },
          {
            title: 'Abrechnung & Zahlung: Freigabe und Zahllauf',
            summary:
              'Nach Reparatur oder Regulierungsentscheidung folgen Abrechnung, Zahlungsfreigabe und Zahlung. Freigaben sind am Montag, Mittwoch und Freitag vorgesehen, dazu ein freitäglicher Zahllauf. Dadurch können fachlich notwendige Bündelungen zusätzliche Wartezeit erzeugen.',
            steps: ['Abrechnung erstellt', 'Zahlung freigegeben', 'Zahllauf ausgeführt', 'Schaden abgeschlossen'],
            objects: ['Abrechnung', 'Zahlungsfreigabe', 'Zahlung'],
            question:
              'Welche Wartezeiten entstehen durch Freigabe- und Zahlungsorganisation – und welche sind fachlich notwendig?',
          },
        ],
        objectsNote:
          'Ein Geschäftsfall ist nicht dasselbe wie ein einzelnes Geschäftsobjekt. Entscheidend ist, Schaden, Teilschäden, Gutachten, Werkstattaufträge, Kalkulationen und Zahlungen mit ihren Beziehungen zu erhalten, statt sie früh in einen flachen Eventlog zu aggregieren – nur so lässt sich jedes Finding bis zum betroffenen Teilschaden, Werkstattauftrag oder zur einzelnen Kalkulation zurückverfolgen.',

        findingsHeading: 'Fünf Findings entlang des Prozesses',
        findingsLead:
          'Die folgenden Auffälligkeiten wurden mit Noreja analysiert. Jede beantwortet eine konkrete Fachfrage – und verschiebt sie von „Was ist passiert?“ zu „Warum ist es passiert und was folgt daraus?“.',
        findings: [
          {
            area: 'Schadenaufnahme',
            title: 'Digitale Meldungen sind schneller – aber der Fallmix verändert den Vergleich',
            metric: '≈ 2 Tage',
            metricLabel: 'Zeitvorteil der digitalen Aufnahme gegenüber der telefonischen Meldung',
            text: [
              'App-Meldungen werden in rund 2 Stunden, Internetmeldungen in rund 8 Stunden und telefonische Meldungen in rund 2,2 Tagen aufgenommen. Der reine Zeitvergleich legt eine einfache Maßnahme nahe: möglichst viele Kunden in digitale Kanäle lenken.',
              'Doch die Vergleichsgruppen unterscheiden sich. 96 % der Telefonfälle laufen über den längeren Werkstattpfad, gegenüber 52 % der digitalen Meldungen. Digital gemeldete Schäden werden fast zur Hälfte über Drückreparatur oder Auszahlung abgewickelt, telefonisch gemeldete kaum.',
              'Die digitale Aufnahme schafft einen realen Vorteil. Eine weitere Beschleunigung der Meldung beseitigt jedoch keinen Engpass bei Besichtigung oder Werkstattzuweisung.',
            ],
            table: {
              caption: 'Telefon gegenüber App und Internet',
              head: ['Beobachtung', 'Telefon', 'App / Internet'],
              rows: [
                ['Ø Gesamtlaufzeit', '40,5 Tage', '32,3 Tage'],
                ['Meldung → Schadenaufnahme', '2 Tage 4 Std. 39 Min.', '4 Std. 6 Min.'],
                ['Fälle mit Besichtigung und Werkstattzuweisung', '3.334 von 3.461 · 96,3 %', '1.313 von 2.539 · 51,7 %'],
                ['Fälle mit Drückreparatur oder Auszahlung', '127 von 3.461 · 3,7 %', '1.226 von 2.539 · 48,3 %'],
              ],
            },
            shift: {
              from: 'Welcher Meldekanal ist am schnellsten?',
              to: 'Wie viel der längeren Gesamtlaufzeit erklärt der Kanal – und wie viel der unterschiedliche Fallmix?',
            },
            image: {
              ...IMG.c2pChannelIntake,
              alt: 'Prozessgraph der Schadenmeldung: 6.000 Schäden, davon 3.461 telefonisch, 1.619 per App und 920 über das Internet gemeldet; markierte Kante „Schaden telefonisch melden → Schaden aufnehmen“ mit Ø 2 Tagen 4 Stunden; daneben die Minerva-Tabelle: App 1 Std. 56 Min. (0,3 % der Gesamtlaufzeit), Internet 7 Std. 54 Min. (1,0 %), Telefon 2 Tage 4 Std. 39 Min. (5,4 %)',
              caption:
                'Meldekanal und Schadenaufnahme: Telefonische Meldungen brauchen gut zwei Tage bis zur Aufnahme, App- und Internetmeldungen nur Stunden – gemessen an der Gesamtlaufzeit ein kleiner Anteil.',
            },
            deepDive: {
              title: 'Was den Unterschied zwischen Telefon und digitaler Meldung erklärt',
              text: [
                'Telefonfälle dauern insgesamt im Mittel 40,5 Tage, digital gemeldete Fälle 32,3 Tage – 8,2 Tage Unterschied. Der unmittelbar messbare Vorteil am Prozesseingang beträgt rund 2,1 Tage bei App und 1,9 Tage bei Internet. Er erklärt rechnerisch ungefähr ein Viertel des gesamten Laufzeitunterschieds.',
                'Der übrige Unterschied liegt in der Zusammensetzung der Fälle: Telefonfälle nehmen viel häufiger den aufwendigeren Werkstattweg, die vergleichbaren Werkstattübergänge dauern dagegen nahezu gleich lang. Telefonfälle werden also nicht durchgehend langsamer bearbeitet. Fachlich bestimmt das Schadenbild den Bearbeitungsweg; offen bleibt der Einfluss von Schweregrad, Region und Kumulbetrieb.',
                'Die Aussage „KI spart allein 8,2 Tage“ wäre deshalb zu weitgehend. Belegt sind die langsamere Erstaufnahme und die andere Fallzusammensetzung.',
              ],
              images: [
                {
                  ...IMG.c2pChannelCaseMix,
                  alt: 'Minerva-Antwort „Was den Unterschied erklärt“: Telefon 40,5 Tage gegenüber 32,3 Tagen bei App und Internet, Meldung bis Schadenaufnahme 2 Tage 4 Stunden 39 Minuten gegenüber 4 Stunden 6 Minuten, 96,3 % der Telefonfälle mit Besichtigung und Werkstattzuweisung gegenüber 51,7 %, 3,7 % gegenüber 48,3 % mit Drückreparatur oder Auszahlung',
                  caption: 'Minerva trennt Kanaleffekt und Fallmix: Telefonfälle nehmen viel häufiger den aufwendigeren Werkstattweg.',
                },
                {
                  ...IMG.c2pChannelCause,
                  alt: 'Minerva-Ursachenbild: Die Fachregel „Schadenbild bestimmt den Bearbeitungsweg“, gemessen rund 2 Tage mehr bis zur Schadenaufnahme und gemessen 96,3 % mit Werkstattweg statt 51,7 % digital führen zu durchschnittlich 8,2 Tagen längerer Laufzeit der Telefonfälle; offen ist der Einfluss von Schweregrad, Region und Kumulbetrieb',
                  caption: 'Ursachenbild: Gemessene Effekte und offene Einflüsse werden getrennt ausgewiesen – „KI spart 8,2 Tage“ wäre zu weitgehend.',
                },
              ],
            },
          },
          {
            area: 'Lastspitze',
            title: 'Die Verzögerung ist ein Kumulereignis – keine dauerhafte Verschlechterung',
            metric: '1.202',
            metricLabel: 'Hagelschäden in wenigen Tagen – Kumulereignis vom 5. bis 8. Juni 2025',
            text: [
              'Normalerweise liegen zwischen Besichtigungsfreigabe und Werkstattzuweisung rund fünf bis sechs Tage. Im Juni und Juli steigt die Dauer auf fast zwei Wochen und kehrt anschließend zum vorherigen Niveau zurück.',
              'In Q2 liegt die Dauer bis zur Werkstattzuweisung bei 9,3 statt 5,6 Tagen. Gleichzeitig steigt die durchschnittliche Gesamtlaufzeit auf 43,3 Tage gegenüber rund 30 Tagen in Q1 und Q4; Q3 liegt mit 38,8 Tagen noch im Nachlauf des Ereignisses. Die Reparatur selbst – von der Fahrzeugannahme bis zum Abschluss – bleibt in allen Quartalen bei rund sechs Tagen.',
              'Die zeitliche Konzentration spricht gegen die pauschale Erklärung einer ganzjährig schlechteren Prozessperformance.',
            ],
            table: {
              caption: 'Schadenabwicklung im Quartalsvergleich 2025 · Ø Kalendertage, Teilstrecken nur Werkstattfälle',
              head: ['Kennzahl / Messstrecke', 'Q1', 'Q2', 'Q3', 'Q4'],
              rows: [
                ['Schadenfälle', '1.193', '2.382', '1.165', '1.260'],
                ['Werkstattfälle', '989', '1.669', '961', '1.028'],
                ['Ø Gesamtlaufzeit', '30,18', '43,34', '38,79', '30,09'],
                ['Teilschaden → Besichtigungsfreigabe', '2,55', '7,47', '2,55', '2,54'],
                ['Besichtigung → Werkstattauftrag', '5,59', '9,34', '5,68', '5,67'],
                ['Annahme → Reparaturabschluss', '6,00', '5,99', '6,08', '6,06'],
              ],
            },
            shift: {
              from: 'Warum wird unser Schadenprozess immer langsamer?',
              to: 'Welche Prozessabschnitte geraten während der Lastspitze unter Druck – und normalisieren sich danach wieder?',
            },
            image: {
              ...IMG.c2pAssignmentTimeSeries,
              alt: 'Zeitreihe der Dauer von „Fahrzeug besichtigen (Freigabe)“ bis „Werkstattauftrag zuweisen“ von Februar 2025 bis Januar 2026: konstant knapp sechs Tage, Spitze von fast zwei Wochen im Juni und Juli 2025, danach zurück auf das vorherige Niveau',
              caption:
                'Zeitreihe Besichtigungsfreigabe → Werkstattzuweisung: Die Spitze im Juni und Juli fällt mit dem Hagelereignis zusammen und verschwindet danach wieder.',
            },
          },
          {
            area: 'Besichtigung & Werkstatt',
            title: 'Die Werkstatt wirkt langsam. Der Engpass liegt davor.',
            metric: '+20,6 Tage',
            metricLabel: 'zusätzliche End-to-End-Laufzeit im Juni-Hagel – im Werkstattpfad 42,8 statt 22,2 Tage',
            text: [
              'Im Werkstattpfad steigt die Zeit vom Schadeneintritt bis zum Reparaturabschluss während des Juni-Hagels von 22,2 auf 42,8 Tage. Die zusätzliche Laufzeit entsteht jedoch nicht bei der eigentlichen Reparatur.',
              'Als Lackschäden gelten hier die Schäden auf dem Werkstattpfad – im Unterschied zum kurzen Weg über Drückreparatur oder Auszahlung. Verglichen werden deshalb ausschließlich Werkstattpfade; Gesamtprozesszeiten einschließlich Drückreparaturen wären dafür kein geeigneter Vergleich.',
              'Die Reparaturdauer bleibt stabil. Der Engpass liegt überwiegend bei Besichtigung und Werkstattzuweisung: Rund 11,7 der zusätzlichen Tage entstehen bis zur Besichtigungsfreigabe, rund 9 Tage bis zur Werkstattzuweisung.',
            ],
            prompt: 'Wann dauert ein Lackschaden länger als gewöhnlich?',
            table: {
              caption: 'Teilstrecken im Werkstattpfad: ohne Hagel und im Juni-Hagel',
              head: ['Messstrecke', 'Ohne Hagel', 'Juni-Hagel', 'Unterschied'],
              rows: [
                ['Schadeneintritt → Reparaturabschluss', '22,2 Tage', '42,8 Tage', '20,6 Tage länger'],
                ['Teilschaden → Besichtigungsfreigabe', '2,5 Tage', '14,3 Tage', 'rund 11,7 Tage länger'],
                ['Besichtigungsfreigabe → Werkstattzuweisung', '5,6 Tage', '14,6 Tage', 'rund 9 Tage länger'],
                ['Werkstattzuweisung → Reparaturabschluss', '8,5 Tage', '8,5 Tage', 'praktisch gleich'],
              ],
            },
            shift: {
              from: 'Welche Werkstatt repariert zu langsam?',
              to: 'Wo entsteht die zusätzliche Wartezeit tatsächlich – vor oder nach der Werkstattzuweisung?',
            },
            image: {
              ...IMG.c2pWorkshopSegments,
              alt: 'Prozessgraph des Werkstattpfads mit markierter Strecke Werkstattauftrag zuweisen (4.647), Fahrzeug annehmen (4.647), Fahrzeug zerlegen (5.936) und Reparatur abschließen (4.647); daneben die Minerva-Antwort mit der Tabelle der Teilstrecken ohne Hagel und im Juni-Hagel',
              caption:
                'Werkstattpfad im Vergleich: Ab der Werkstattzuweisung dauert die Reparatur mit und ohne Hagel rund 8,5 Tage – die zusätzliche Zeit entsteht davor.',
            },
            deepDive: {
              title: 'Ursachenbild: gebündelte Besichtigung und regionale Werkstattzuweisung',
              text: [
                'Bei Hagel dauert der Übergang vom Teilschaden zur Besichtigungsfreigabe im Mittel 14 Tage und 6 Stunden, bei Sturm, Wildschaden und Unfall rund 2,5 Tage – etwa 5,7-mal so lange. Die langen Zeiten konzentrieren sich auf die Hagelserie in der Katastrophenregion Franken; Schadenart und Region lassen sich im Datensatz nicht als unabhängige Ursachen trennen.',
                'Nach dem Hagel werden Besichtigungen im Hagelzentrum gebündelt, und die Werkstattzuweisung bevorzugt Werkstätten in der Garagenregion des Fahrzeugs. Beides verlängert die Wartezeit – erst auf die Besichtigung, dann auf die Werkstattzuweisung. Nachträge und Korrekturen erzeugen möglichen Zusatzaufwand, ihre Zeitwirkung ist jedoch nicht beziffert.',
                'Die Steuerungsregeln sind im SLA-Katalog Kfz-Kasko 3.2 dokumentiert, den Minerva als Kontextdokument nutzt: Er unterscheidet Normal- und Kumulbetrieb und legt Service-Levels je Prozessabschnitt sowie Kapazitätsregeln fest. Der wichtigste Ansatzpunkt ist damit die Kapazität vor der Werkstattzuweisung – frühere Besichtigungstermine und gegebenenfalls die vorgesehene überregionale Umsteuerung prüfen, statt aus der längeren Gesamtdauer eine schlechtere Reparaturleistung abzuleiten.',
              ],
              images: [
                {
                  ...IMG.c2pHailCausePicture,
                  alt: 'Minerva-Ursachenbild: Die Hagelserie in Franken im Juni 2025 führt über gebündelte Besichtigungen im Hagelzentrum zu längerer Wartezeit auf die Besichtigung und über die bevorzugte Werkstattzuweisung in der Garagenregion zu längerer Wartezeit auf die Werkstattzuweisung – Reparaturabschluss im Mittel 20,6 Tage später; Nachträge und Korrekturen als möglicher Zusatzaufwand ohne bezifferte Zeitwirkung',
                  caption: 'Ursachenbild von Minerva: Die zusätzliche Zeit entsteht durch Kapazitäts- und Steuerungsregeln vor der Werkstatt – nicht durch die Reparatur.',
                },
                {
                  ...IMG.c2pSlaContext,
                  alt: 'Noreja AI-Hub, Perspektivenkontext der Claims-to-Payment-Perspektive: Kontextdokument „SLA Catalog Motor Insurance Claims“ mit Zusammenfassung, Keywords wie Kumulbetrieb, Gutachterdienst, Partnerwerkstatt und Werkstattauftrag sowie Kapiteln zu Service-Levels je Prozessabschnitt, Qualitätszielen und Kapazitätsregeln',
                  caption: 'Fachlicher Kontext im AI-Hub: Der SLA-Katalog Kfz-Kasko liefert Minerva Service-Levels, Kumul- und Kapazitätsregeln für die Interpretation.',
                },
              ],
            },
          },
          {
            area: 'Triage',
            title: '251 Dellen laufen den langen Weg – aber nicht jede Besichtigung ist vermeidbar',
            metric: '15,6 %',
            metricLabel: 'der als Delle klassifizierten Schäden laufen über den langen Werkstattpfad (251 von 1.604)',
            text: [
              'Von 1.604 als Delle klassifizierten Schäden laufen 251 über Besichtigung, Werkstattauftrag, Fahrzeugannahme, Zerlegung und Reparaturabschluss. Davon werden 173 vor Ort und 78 im Hagelzentrum besichtigt. Die übrigen 1.353 Dellenfälle nehmen den kurzen Weg über Drückreparatur oder Auszahlung.',
              'Diese Fälle sind nicht automatisch falsch zugewiesen. Bei einem Teil wird das tatsächliche Schadenbild erst durch Besichtigung oder Gutachten sicher erkennbar. Die 251 Fälle sind klar identifizierte Prüfkandidaten, die sich einzeln öffnen lassen – die Einstufung „Delle“ allein beweist noch nicht, dass der aufwendigere Ablauf fachlich unnötig war.',
              'Der Hebel liegt in einer besseren frühen Triage – nicht in pauschal weniger Prüfung.',
            ],
            table: {
              caption: 'Dellen im Werkstattpfad nach Schadenart',
              head: ['Schadenart', 'Anzahl'],
              rows: [
                ['Sturmschäden', '103'],
                ['Hagelschäden', '78'],
                ['Unfallschäden', '54'],
                ['Wildschäden', '16'],
                ['Gesamt', '251'],
              ],
            },
            shift: {
              from: 'Wie viele Besichtigungen können wir abschaffen?',
              to: 'Welche Schäden lassen sich bereits früh sicher dem kurzen Regulierungsweg zuordnen?',
            },
            image: {
              ...IMG.c2pDentTriage,
              alt: 'Prozessgraph mit markierter Aktivität „Fahrzeug besichtigen (Freigabe)“ für 251 als Delle erfasste Schäden, davon 173 (69 %) mit Vor-Ort-Besichtigung; daneben die Minerva-Antwort mit der Verteilung nach Schadenart – 103 Sturm, 78 Hagel, 54 Unfall, 16 Wildschaden – und Beispielfällen zum Öffnen',
              caption:
                'Dellen im langen Weg: 251 Prüfkandidaten mit direkt öffenbaren Beispielfällen – aber keine 251 sicher vermeidbaren Besichtigungen.',
            },
            extraImages: [
              {
                ...IMG.c2pInspectionBranch,
                alt: 'Detailansicht der Verzweigung nach „Teilschaden angelegt“: 4.468 Fälle (74 %) gehen im Mittel nach 4 Tagen 6 Stunden zur Besichtigungsfreigabe, 1.301 Fälle (22 %) nach 3 Tagen 12 Stunden zu „Drückreparatur / Auszahlung erledigt“; die Kanten sind nach Dauer eingefärbt, die markierte Kante reicht von 1 Tag bis 2 Wochen 5 Tage',
                caption: 'Hier fällt die Triage-Entscheidung: Nach dem Teilschaden verzweigt der Prozess in die Besichtigung oder den kurzen Regulierungsweg.',
              },
            ],
          },
          {
            area: 'Nachkalkulation',
            title: 'Nacharbeit ist nicht automatisch Verschwendung',
            metric: '27,7 %',
            metricLabel: 'der Werkstattfälle mit mindestens einer Nachkalkulation (1.289 von 4.647)',
            text: [
              'Bei 4.647 Werkstattfällen entstehen insgesamt 5.936 Reparaturkalkulationen. 1.289 Fahrzeuge werden mindestens zweimal zerlegt und kalkuliert; mehr als zwei Zerlegungen je Fahrzeugannahme kommen im Datenbestand nicht vor. Bezogen auf alle 6.000 Schadenfälle sind es 21,5 %.',
              'Verdeckte Schäden können erst während der Zerlegung sichtbar werden, etwa an Haltern, Sensoren oder Leitungen. Ein Nachtrag kann deshalb fachlich notwendig sein.',
              'Er kostet trotzdem Zeit: Bei einmaliger Zerlegung vergehen von der Fahrzeugannahme bis zur Zerlegung im Mittel knapp 14 Stunden, bei Fahrzeugen mit zwei Zerlegungen gut 2 Tage. Nicht die Wiederholung selbst ist das Problem. Entscheidend ist, ob der Nachtrag früher erkannt oder schneller fachlich abgesichert werden kann.',
            ],
            table: {
              caption: 'Zeit von der Fahrzeugannahme bis zur Zerlegung',
              head: ['Gruppe', 'Fahrzeuge', 'Ø Annahme → Zerlegung'],
              rows: [
                ['Einmalige Zerlegung', '3.358', '13 Std. 52 Min.'],
                ['Mindestens zwei Zerlegungen', '1.289', '2 Tage 8 Std. 15 Min.'],
              ],
            },
            shift: {
              from: 'Wie verhindern wir Nachkalkulationen?',
              to: 'Welche Nachträge sind fachlich notwendig – und wo entsteht vermeidbare Wartezeit bei Erkennung und Freigabe?',
            },
            image: {
              ...IMG.c2pRecalculationShare,
              alt: 'Ausschnitt des Werkstattpfads: Fahrzeug annehmen (4.647), Fahrzeug zerlegen (5.936) und Reparatur abschließen (4.647); daneben die Minerva-Antwort: Der Anteil verdeckter Schäden beträgt 27,74 % der Reparaturfälle – 1.289 von 4.647 Fällen mit Fahrzeugannahme, definiert als einmal Fahrzeug annehmen und mindestens zweimal Fahrzeug zerlegen; bezogen auf alle 6.000 Schadenfälle 21,48 %',
              caption:
                'Nachkalkulation im Werkstattpfad: 5.936 Zerlegungen bei 4.647 Fahrzeugannahmen – 1.289 Fahrzeuge werden ein zweites Mal zerlegt und kalkuliert.',
            },
            extraImages: [
              {
                ...IMG.c2pRecalculationTime,
                alt: 'Minerva-Tabelle: Einmalige Zerlegung 3.358 Fahrzeuge, Ø 13 Stunden 52 Minuten von der Fahrzeugannahme bis zur Zerlegung; mindestens zwei Zerlegungen 1.289 Fahrzeuge, Ø 2 Tage 8 Stunden 15 Minuten',
                caption: 'Fahrzeuge mit Nachtrag brauchen von der Annahme bis zur Zerlegung im Mittel gut zwei Tage statt knapp 14 Stunden.',
              },
            ],
            deepDive: {
              title: 'Strukturelle Auffälligkeiten im Gesamtprozess',
              text: [
                'Die Zerlegung ist nicht die einzige Wiederholung im Prozess. Minerva grenzt drei strukturelle Muster ab, die für alle Schäden gelten – nicht nur für den Werkstattpfad. Sie erklären möglichen Zusatzaufwand, aber keinen nachgewiesenen Anteil der 20,6 zusätzlichen Tage im Juni-Hagel.',
                'Wie ein Nachtrag im einzelnen Fall aussieht, zeigt Schaden 1008: Die Reparaturkalkulation wird am Tag nach der Fahrzeugannahme erstellt und knapp vier Tage später ergänzt; der Reparaturabschluss folgt gut drei Tage danach.',
              ],
              points: [
                {
                  title: 'Mehrfachzerlegung / möglicher Nachtrag',
                  text: '1.289 zusätzliche Zerlegungsinstanzen. Zusätzliche Durchläufe sind belegt; nicht jeder Nachtrag ist vermeidbar.',
                },
                {
                  title: 'Korrektur der Schadenaufnahme',
                  text: '705 Wiederholungen. Nachgelagerte Ergänzungen verursachen Zusatzarbeit; eine Zahl unterschiedlicher Fälle ist nicht nachgewiesen.',
                },
                {
                  title: 'Teilschaden vor Fahrzeugschaden',
                  text: '231 Fälle mit unzulässiger Erfassungsreihenfolge gemäß Qualitätskatalog. Ein zusätzlicher Laufzeiteffekt ist nicht beziffert.',
                },
              ],
              images: [
                {
                  ...IMG.c2pSingleCase,
                  alt: 'Case-Ansicht des Schadens 1008 im Noreja Analyzer mit aktiviertem Fehlermuster „Nachbearbeitung“: Werkstattauftrag zuweisen am 25.06.2025, Fahrzeug angenommen am 28.06.2025, Reparaturkalkulation erstellen / ergänzen am 29.06.2025 und erneut am 02.07.2025, Reparatur abschließen am 06.07.2025',
                  caption: 'Einzelfall mit Nachtrag: Die Reparaturkalkulation wird nach der Fahrzeugannahme erstellt und knapp vier Tage später ergänzt.',
                },
                {
                  ...IMG.c2pReworkOverview,
                  alt: 'Gesamter Claims-to-Payment-Prozessgraph mit rot markierten Nachbearbeitungen: Rückläufer zur Schadenaufnahme (Nachbearbeitungsanzahl 705), Teilschaden vor Fahrzeugschaden (231 Fälle, 4 %) und 5.936 Zerlegungen bei 4.647 Fahrzeugannahmen',
                  caption: 'Gesamtprozess mit Nachbearbeitungen: Wiederholungen bei Aufnahme, Erfassungsreihenfolge und Zerlegung erscheinen als Fehlermuster – nicht als neue Prozessvarianten.',
                },
              ],
            },
          },
        ],

        levers: {
          heading: 'Wo die größten Zeithebel liegen',
          lead:
            'Der Blick auf die einzelnen Teilstrecken verändert die Priorisierung: Die längste sichtbare End-to-End-Dauer ist nicht automatisch dort zu optimieren, wo der Prozess am Ende langsam erscheint. Das Management-Dashboard übersetzt die Standzeit in eine Kostenbasis – 702 Hagel-Werkstattfälle mit rund 8,9 zusätzlichen Standtagen ergeben bei 45,34 € je Tag rund 284.000 € geschätzte Mehrkosten für Mietwagen oder Nutzungsausfall. Das ist eine Modellrechnung, keine Ist-Kosten.',
          rows: [
            {
              area: 'Schadenaufnahme',
              statement: 'Digitale Kanäle deutlich schneller',
              lever: 'Telefonische Aufnahme',
              value: 'ca. 2,2 Tage',
            },
            {
              area: 'Besichtigung',
              statement: 'Stärkster Anstieg nach Hagel',
              lever: 'Teilschaden bis Besichtigungsfreigabe',
              value: '14,3 statt 2,5 Tage',
            },
            {
              area: 'Werkstattzuweisung',
              statement: 'Rückstau nach der Lastspitze',
              lever: 'Freigabe bis Zuweisung',
              value: '14,6 statt 5,6 Tage',
            },
            {
              area: 'Reparatur',
              statement: 'Trotz Hagel stabil',
              lever: 'Zuweisung bis Reparaturabschluss',
              value: '8,5 Tage',
            },
            {
              area: 'Nachkalkulation',
              statement: 'Fachlich teilweise notwendig',
              lever: 'Erkennung und Freigabe',
              value: 'fallabhängig',
            },
          ],
          image: {
            ...IMG.c2pDowntimeCost,
            alt: 'Management-Dashboard „Standzeiten und Kostenbasis im Überblick“: 6.000 Schadenfälle, Ø Gesamtlaufzeit 37,1 Tage, Ø Standzeit 15,5 Tage von der Freigabe bis zum Reparaturabschluss, Ø Tagessatz 45,34 €; Kernaussage ≈ 284.000 € geschätzte Mehrkosten bei Hagel; nach Schadenstyp 51,3 Tage Gesamtlaufzeit und 23,1 Tage Standzeit bei Hagel gegenüber rund 14 Tagen Standzeit bei Sturm, Unfall und Wildschaden',
            caption:
              'Standzeit und Kostenbasis: Hagel-Werkstattfälle stehen im Mittel 23,1 statt rund 14 Tage – eine Modellrechnung für Mietwagen oder Nutzungsausfall, keine Ist-Kosten.',
          },
        },

        aiContext: {
          heading: 'Ursachen außerhalb des einzelnen Falls',
          lead:
            'Ein einzelner Schaden kann fachlich korrekt bearbeitet sein und trotzdem warten. Nach einem Kumulereignis konkurrieren viele Schadenfälle gleichzeitig um dieselben Gutachter-, Besichtigungs- oder Werkstattkapazitäten.',
          blocks: [
            {
              title: 'In der Fallhistorie nur Liegezeit',
              text: [
                'In der isolierten Fallhistorie wäre diese Wartezeit nur als Liegezeit sichtbar: Zwischen Teilschaden und Besichtigungsfreigabe passiert scheinbar nichts, und kein Bearbeitungsschritt ist fehlerhaft.',
                'Erst die Beziehung zu anderen Fällen und gemeinsam genutzten Ressourcen erklärt, warum sie entsteht – 1.202 Hagelschäden innerhalb weniger Tage treffen auf dieselben Besichtigungstermine im Hagelzentrum und dieselben Werkstätten in der Region.',
              ],
              quote: 'Die Wartezeit eines Schadens lässt sich nicht aus seiner eigenen Historie allein erklären.',
            },
            {
              title: 'Der Cross-Case-Effekt',
              text: [
                'Nicht nur der einzelne Schaden bestimmt seine Durchlaufzeit – auch das Volumen und die Kapazitätsbelegung anderer Schäden wirken auf ihn.',
                'Ein Event Knowledge Graph hält diese Beziehungen fest: Schaden, Teilschaden, Besichtigung und Werkstattauftrag bleiben mit Besichtigungsort und Werkstatt verbunden, statt in getrennten Fallhistorien zu verschwinden.',
              ],
              quote: 'Nicht jede Ursache eines Prozessproblems liegt innerhalb derselben Prozessinstanz.',
            },
          ],
          image: {
            ...IMG.c2pHailTimePattern,
            alt: 'Musteransicht aller Hagelschäden in der Katastrophenregion, relativ zum Schadeneintritt und nach Dauer sortiert: Die Besichtigungsfreigaben (rote Quadrate) liegen zwischen rund eineinhalb und knapp vier Wochen, die Reparaturabschlüsse (blaue Punkte) zwischen einem und zwei Monaten',
            caption:
              'Alle Hagelschäden der Katastrophenregion in einer Sicht: Viele Fälle aus demselben Ereignis warten gleichzeitig auf die Besichtigungsfreigabe – ein Muster, das die einzelne Fallhistorie nicht zeigt.',
          },
        },

        measures: {
          heading: 'Vom Finding zur priorisierten Maßnahme',
          lead:
            'Ein Finding verbessert noch keinen Prozess. Im Impact Board werden Findings nach Wirkung, Umsetzungsaufwand und Unsicherheit bewertet. Process Excellence und Fachbereich entscheiden gemeinsam, welche Maßnahme wirtschaftlich und organisatorisch sinnvoll ist.',
          quadrants: [
            { name: 'Quick Wins', text: 'Hohe Wirkung, geringer Aufwand' },
            { name: 'Strategisch', text: 'Hohe Wirkung, höherer Aufwand' },
            { name: 'Low Priority', text: 'Geringe Wirkung, geringer Aufwand' },
            { name: 'Verschieben', text: 'Geringe Wirkung, hoher Aufwand' },
          ],
          costCategories: [
            'Wartezeit',
            'Bearbeitungsaufwand',
            'Partnerkapazität',
            'Kundenmobilität',
            'Servicequalität',
            'Nacharbeit',
            'Qualitätsrisiko',
          ],
          items: [
            {
              measure: 'Besichtigungs- und Gutachterkapazität für Kumulereignisse frühzeitig hochfahren',
              benefit: 'Weniger Rückstau vor der Werkstattzuweisung',
            },
            {
              measure: 'Freie Werkstattkapazitäten regional gezielter nutzen',
              benefit: 'Kürzere Zuweisungszeit bei Lastspitzen',
            },
            {
              measure: 'KI-gestützte Triage früher im Prozess einsetzen',
              benefit: 'Eindeutige Dellen früher in den kurzen Regulierungsweg führen',
            },
            {
              measure: 'Erkennung verdeckter Schäden verbessern',
              benefit: 'Weniger späte Überraschungen im Reparaturprozess',
            },
            {
              measure: 'Nachtragsfreigaben beschleunigen',
              benefit: 'Weniger vermeidbare Wartezeit bei fachlich notwendigen Nachträgen',
            },
          ],
          image: {
            ...IMG.c2pImpactBoard,
            alt: 'Noreja Impact Board mit Impact-/Aufwand-Matrix der fünf Claims-Findings: F-002 Besichtigung, F-003 Werkstattzuweisung und F-004 Triage / Direktreparatur im Quadranten Quick Wins, F-001 Meldekanal und F-005 Nachtrag im Quadranten Strategisch; die Kreisgröße zeigt die Sicherheit der Einschätzung',
            caption:
              'Impact-/Aufwand-Matrix: Besichtigung, Werkstattzuweisung und Triage landen bei den Quick Wins, Meldekanal und Nachtrag sind strategische Themen.',
          },
        },

        loop: {
          heading: 'Der Kreislauf: Insight → Action → Impact → Feedback',
          lead:
            'Der Verbesserungsprozess endet nicht bei der Umsetzung. Die Frage lautet nicht „Haben wir jetzt KI eingesetzt?“, sondern „Ist die Schadenregulierung dadurch schneller, stabiler oder qualitativ besser geworden?“',
          steps: [
            { step: 'Insight', text: 'Fehlermuster, Lastspitze oder fehlende Voraussetzung erkennen' },
            { step: 'Action', text: 'Maßnahme ableiten, bewerten und priorisieren' },
            { step: 'Impact', text: 'Erwartete Wirkung definieren und Maßnahme umsetzen' },
            { step: 'Feedback', text: 'Wirkung erneut gegen die Prozessdaten messen' },
          ],
          questions: [
            'Verkürzt sich die Zeit bis zur Besichtigung?',
            'Sinkt die Wartezeit bis zur Werkstattzuweisung?',
            'Werden geeignete Dellen früher dem kurzen Regulierungsweg zugeordnet?',
            'Bleibt die Qualität der Schadenklassifikation erhalten?',
            'Werden Nachträge schneller freigegeben?',
            'Verbessert sich die Zeit bis zur Wiederherstellung der Mobilität?',
            'Wird der Engpass beseitigt – oder nur in eine andere Region oder Prozessphase verschoben?',
          ],
        },

        principlesHeading: 'Vier Prinzipien für die Analyse',
        principles: [
          {
            title: 'Granularität erhalten',
            text: 'Schaden, Fahrzeugschaden, Teilschaden, Besichtigung, Werkstattauftrag, Kalkulation und Zahlung bleiben mit ihren Beziehungen erhalten und werden nicht früh in einen flachen Eventlog aggregiert.',
          },
          {
            title: 'Komplexität fachlich reduzieren',
            text: 'Analysen beantworten konkrete Fachfragen, ohne die zugrunde liegenden Informationen und Beziehungen zu verlieren.',
          },
          {
            title: 'Ursachen statt nur Auffälligkeiten',
            text: 'Lange Laufzeiten, Wiederholungen oder auffällige Partner sind zunächst Beobachtungen. Erst Vergleichsgruppen, Prozessbeziehungen und fachlicher Kontext zeigen, welche Ursache tatsächlich plausibel ist.',
          },
          {
            title: 'Erkenntnisse operationalisieren',
            text: 'Findings werden zu Maßnahmen, nach Wirkung und Aufwand priorisiert und anschließend wieder gegen dieselben Prozessdaten gemessen.',
          },
        ],

        faq: [
          {
            question: 'Was ist ein Claims-to-Payment-Prozess?',
            answer:
              'Claims-to-Payment ist der End-to-End-Prozess von der Schadenmeldung bis zur Regulierung und Zahlung. Im Kfz-Kaskoszenario reicht er von Schadenaufnahme und Deckungsprüfung über Besichtigung, Gutachten, Werkstattzuweisung und Reparatur bis zu Abrechnung und Zahlung.',
          },
          {
            question: 'Warum ist ein Unwetterschaden für Process Mining besonders interessant?',
            answer:
              'Weil viele Schäden in kurzer Zeit dieselben Ressourcen und Partner beanspruchen. Dadurch entstehen Cross-Case-Abhängigkeiten: Ein einzelner Schaden kann warten, obwohl in seiner eigenen Prozesshistorie kein Fehler sichtbar ist.',
          },
          {
            question: 'Was bedeutet ein Kumulereignis für die Schadenregulierung?',
            answer:
              'Ein Kumulereignis wie eine Hagelserie löst in kurzer Zeit sehr viele gleichartige Schäden aus – im Use-Case 1.202 Hagelschäden zwischen dem 5. und 8. Juni 2025. Sie treffen gleichzeitig auf dieselben Besichtigungs- und Werkstattkapazitäten. Der SLA-Katalog im Use-Case unterscheidet deshalb zwischen Normal- und Kumulbetrieb.',
          },
          {
            question: 'Welche Engpässe zeigt die Analyse im Claims-to-Payment-Prozess?',
            answer:
              'Im Use-Case steigt die Zeit vom Schadeneintritt bis zum Reparaturabschluss während des Juni-Hagels von 22,2 auf 42,8 Tage. Die zusätzliche Laufzeit konzentriert sich auf Besichtigung und Werkstattzuweisung; die eigentliche Reparaturdauer bleibt mit 8,5 Tagen praktisch unverändert.',
          },
          {
            question: 'Sind lange Werkstattlaufzeiten ein Beweis schlechter Partnerleistung?',
            answer:
              'Nein. Im Use-Case bleibt die Zeit von der Werkstattzuweisung bis zum Reparaturabschluss mit und ohne Hagel bei 8,5 Tagen. Der sichtbare End-to-End-Effekt entsteht überwiegend davor.',
          },
          {
            question: 'Sind 251 Dellen im Werkstattpfad automatisch Fehlsteuerungen?',
            answer:
              'Nein. Bei einem Teil der Fälle wird das tatsächliche Schadenbild erst durch Besichtigung oder Gutachten sicher erkannt. Die Zahl zeigt ein Potenzial für bessere Triage, nicht 251 sicher vermeidbare Besichtigungen.',
          },
          {
            question: 'Warum ist eine Nachkalkulation nicht automatisch ein Prozessfehler?',
            answer:
              'Verdeckte Schäden können erst bei der Zerlegung sichtbar werden. Ein Nachtrag kann deshalb fachlich notwendig sein. Analysiert werden sollte, ob Erkennung und Freigabe unnötige Wartezeit erzeugen.',
          },
          {
            question: 'Stammen die Kennzahlen von einem echten Versicherer?',
            answer:
              'Nein. Die Kennzahlen stammen aus einem synthetischen Demonstrationsdatensatz, dessen Datenmodell sich an Guidewire ClaimCenter orientiert. Sie veranschaulichen Analysewege und methodische Zusammenhänge und sind keine Produktivkennzahlen eines Kunden.',
          },
        ],

        caseHeading: 'Die vollständige Case-Beschreibung',
        caseText:
          'Event Knowledge Graph, Prozessperspektiven, Minerva-Fragen, Vergleichsgruppen, Cross-Case-Abhängigkeiten und der Weg vom Finding zur Verbesserungsinitiative – Schritt für Schritt im Noreja Help Center.',
        caseCta: 'Case im Help Center lesen',
      },

      en: {
        scenario: 'End-to-end process · Motor own-damage claims after a severe storm',
        metaTitle: 'Claims-to-Payment: Process Mining for Motor Insurance Claims | Noreja',
        metaDescription:
          'Claims-to-payment in motor own-damage claims after hail: process mining shows the bottleneck is inspection and shop assignment, not the repair shop.',
        keywords: [
          'claims-to-payment',
          'claims handling',
          'motor insurance claims',
          'motor claims settlement',
          'comprehensive car insurance',
          'hail damage',
          'catastrophe event',
          'cat event claims surge',
          'claims management',
          'process mining insurance',
          'repair shop steering',
          'vehicle inspection',
          'claims triage',
          'supplementary estimate',
          'claims cycle time',
          'Guidewire ClaimCenter',
          'event knowledge graph',
          'causal process mining',
        ],
        tagline:
          'From first notice of loss to payment: how process intelligence exposes waiting times, capacity bottlenecks and rework in motor own-damage claims handling – and turns them into prioritised measures.',
        definition:
          'Claims-to-payment is the end-to-end process from the first notice of loss to settlement and payment. In motor own-damage (comprehensive) insurance it covers claim intake and coverage check, inspection and appraisal, repair shop assignment and repair, and finally invoicing and payment. From the customer’s side it sounds simple: report the damage, have it assessed, get it repaired, get paid. In reality several business objects, partners and decisions interlock – a claim can consist of several exposures, take different settlement routes, produce several repair estimates and compete for shared appraiser or repair shop capacity. After a severe storm this shows whether only the entry of the process is fast – or whether the entire claims handling can cope with the additional volume.',
        demoNote:
          'Note: the figures shown come from a synthetic demonstration dataset whose data model is based on Guidewire ClaimCenter. They illustrate analysis paths and methodological relationships and are not production figures of any customer.',
        definitionImage: {
          ...IMG.c2pEntityGraph,
          alt: 'Event knowledge graph of motor claims handling: activities from the ClaimCenter tables cc_claim (claim occurred, reported by phone, app or web, storm, hail, accident and animal collision damage), cc_activity (intake, coverage check, triage), cc_incident, cc_exposure (create exposure), cc_servicerequest for inspection, repair order, paintless dent repair and rental car, plus cc_servicerequestinvoice, cc_transaction_reserve, cc_transaction_payment and cc_check (German labels)',
          caption:
            'Event knowledge graph of the claims-to-payment process: claim, vehicle incident, exposure, inspection, repair order, invoice and payment stay connected as objects of their own. The data model is based on Guidewire ClaimCenter.',
        },

        keyFacts: [
          {
            value: '6,000',
            label: 'Claims',
            detail: 'in four regions in 2025',
          },
          {
            value: '1,202',
            label: 'Hail claims',
            detail: 'catastrophe event from 5 to 8 June 2025',
          },
          {
            value: '42.8 vs 22.2 days',
            label: 'Loss date to repair completion',
            detail: 'June hail versus claims without hail on the repair shop path',
          },
          {
            value: '8.5 days',
            label: 'Repair time – with and without hail',
            detail: 'repair shop assignment to repair completion stays stable',
          },
          {
            value: '251 of 1,604',
            label: 'Dents on the long repair shop path',
            detail: 'potential for earlier triage, not automatically mis-routing',
          },
          {
            value: '1,289',
            label: 'Cases with a supplementary estimate',
            detail: '27.7% of the 4,647 repair shop cases',
          },
        ],
        keyFactsImage: {
          ...IMG.c2pQuarterlyDashboard,
          alt: 'Management dashboard “claims handling by quarter” for 2025: 6,000 claims, 37.1 days average cycle time, 4,647 repair shop cases and 1,353 paintless dent repairs or cash settlements; tables on overall development, durations along the process, reporting channels and settlement types, repair shops and payment per quarter, with peaks in Q2 highlighted (German labels)',
          caption:
            'Management dashboard by quarter: claim volume, durations, reporting channels, repair shop steering and payment – the values of the hail quarter Q2 are highlighted.',
        },

        phasesHeading: 'The process in three phases',
        phasesLead:
          'Already at claim intake, information sits in different objects and systems. After that, the flow branches into different settlement routes depending on the damage pattern. Inspection, appraisal, repair shop, estimate and payment have to be brought together before the claim can be closed.',
        phasesImage: {
          ...IMG.c2pEndToEnd,
          alt: 'Claims-to-payment process perspective: claim occurs as storm, hail, accident or animal collision damage, reported by phone, app or web (AI-assisted), claim intake, coverage check, triage, vehicle incident and exposure created; then inspection on site or off site, repair order, vehicle drop-off, repair estimate and repair completion, or paintless dent repair / cash settlement; reserve set in parallel; finally invoice, payment approval and payment run (German labels)',
          caption:
            'Process perspective from first notice of loss to payment run: after the exposure, the flow branches into the repair shop path or the short route via paintless dent repair or cash settlement.',
        },
        phases: [
          {
            title: 'Claim intake: notice of loss, intake & coverage check',
            summary:
              'A claim can be reported via app, web or phone. Digital intake is AI-assisted. Coverage, damage pattern and completeness are then checked and the settlement route is decided.',
            steps: ['Claim reported', 'Claim taken in', 'Coverage checked', 'Damage pattern classified', 'Settlement route decided'],
            objects: ['Claim', 'Vehicle incident', 'Exposure', 'Intake', 'Coverage check'],
            question:
              'How much time does AI save at intake – and what share of the entire settlement does this advantage account for?',
          },
          {
            title: 'Inspection & repair shop: from appraisal to repair',
            summary:
              'Depending on the damage pattern, different routes follow. Clear-cut dents can be settled quickly via paintless dent repair or a cash settlement; other damage goes through inspection, appraisal, repair shop assignment and repair. After the hailstorm, inspections are partly bundled in a hail centre. If hidden damage is found when the vehicle is dismantled, an additional estimate may be needed.',
            steps: [
              'Inspection released',
              'Appraisal prepared',
              'Repair shop assigned',
              'Vehicle dropped off',
              'Repair carried out',
              'Supplementary estimate if needed',
            ],
            objects: ['Exposure', 'Inspection', 'Appraisal', 'Repair order', 'Repair estimate', 'Supplement'],
            question:
              'Does the repair take longer – or is the claim waiting for inspection, assignment or a shared resource?',
          },
          {
            title: 'Invoicing & payment: approval and payment run',
            summary:
              'After the repair or the settlement decision come invoicing, payment approval and payment. Approvals are scheduled for Monday, Wednesday and Friday, plus a payment run on Fridays. Batching that is necessary for business reasons can therefore add waiting time.',
            steps: ['Invoice created', 'Payment approved', 'Payment run executed', 'Claim closed'],
            objects: ['Invoice', 'Payment approval', 'Payment'],
            question:
              'Which waiting times come from approval and payment organisation – and which of them are necessary?',
          },
        ],
        objectsNote:
          'A business case is not the same as a single business object. What matters is keeping claim, exposures, appraisals, repair orders, estimates and payments together with their relationships instead of flattening them early into a single event log – only then can every finding be traced back to the affected exposure, repair order or individual estimate.',

        findingsHeading: 'Five findings along the process',
        findingsLead:
          'The following anomalies were analysed with Noreja. Each answers a concrete business question – and shifts it from “What happened?” to “Why did it happen and what follows from it?”.',
        findings: [
          {
            area: 'Claim intake',
            title: 'Digital reports are faster – but the case mix changes the comparison',
            metric: '≈ 2 days',
            metricLabel: 'time advantage of digital intake over reporting by phone',
            text: [
              'Claims reported via the app are taken in within about 2 hours, web reports within about 8 hours and phone reports within about 2.2 days. The plain time comparison suggests a simple measure: steer as many customers as possible into digital channels.',
              'But the comparison groups differ. 96% of phone cases run through the longer repair shop path, compared with 52% of digital reports. Almost half of the digitally reported claims are settled via paintless dent repair or cash settlement, hardly any of the phone claims.',
              'Digital intake creates a real advantage. Speeding up reporting further, however, does not remove a bottleneck at inspection or repair shop assignment.',
            ],
            table: {
              caption: 'Phone compared with app and web',
              head: ['Observation', 'Phone', 'App / web'],
              rows: [
                ['Average cycle time', '40.5 days', '32.3 days'],
                ['Report → claim intake', '2 d 4 h 39 min', '4 h 6 min'],
                ['Cases with inspection and repair shop assignment', '3,334 of 3,461 · 96.3%', '1,313 of 2,539 · 51.7%'],
                ['Cases with paintless dent repair or cash settlement', '127 of 3,461 · 3.7%', '1,226 of 2,539 · 48.3%'],
              ],
            },
            shift: {
              from: 'Which reporting channel is fastest?',
              to: 'How much of the longer cycle time does the channel explain – and how much the different case mix?',
            },
            image: {
              ...IMG.c2pChannelIntake,
              alt: 'Process graph of claim reporting: 6,000 claims, of which 3,461 reported by phone, 1,619 via the app and 920 via the web; highlighted edge “report claim by phone → take in claim” with an average of 2 days 4 hours; next to it the Minerva table: app 1 h 56 min (0.3% of the cycle time), web 7 h 54 min (1.0%), phone 2 d 4 h 39 min (5.4%) (German labels)',
              caption:
                'Reporting channel and claim intake: phone reports take just over two days until intake, app and web reports only hours – a small share of the total cycle time.',
            },
            deepDive: {
              title: 'What explains the difference between phone and digital reports',
              text: [
                'Phone cases take 40.5 days on average, digitally reported cases 32.3 days – a difference of 8.2 days. The directly measurable advantage at the process entry is about 2.1 days for the app and 1.9 days for the web. Arithmetically, it explains roughly a quarter of the total difference in cycle time.',
                'The rest of the difference lies in the composition of cases: phone cases take the more elaborate repair shop route far more often, while comparable repair shop transitions take almost the same time. Phone cases are therefore not handled more slowly across the board. The damage pattern determines the handling route; the influence of severity, region and catastrophe mode remains open.',
                'The statement “AI alone saves 8.2 days” would therefore go too far. What is proven is the slower first intake and the different case mix.',
              ],
              images: [
                {
                  ...IMG.c2pChannelCaseMix,
                  alt: 'Minerva answer “what explains the difference”: phone 40.5 days versus 32.3 days for app and web, report to intake 2 days 4 hours 39 minutes versus 4 hours 6 minutes, 96.3% of phone cases with inspection and repair shop assignment versus 51.7%, 3.7% versus 48.3% with paintless dent repair or cash settlement (German labels)',
                  caption: 'Minerva separates channel effect and case mix: phone cases take the more elaborate repair shop route far more often.',
                },
                {
                  ...IMG.c2pChannelCause,
                  alt: 'Minerva cause picture: the business rule “the damage pattern determines the handling route”, a measured 2 extra days until intake and a measured 96.3% on the repair shop route versus 51.7% for digital reports lead to phone cases taking 8.2 days longer on average; the influence of severity, region and catastrophe mode is open (German labels)',
                  caption: 'Cause picture: measured effects and open influences are reported separately – “AI saves 8.2 days” would go too far.',
                },
              ],
            },
          },
          {
            area: 'Peak load',
            title: 'The delay is a catastrophe event – not a permanent deterioration',
            metric: '1,202',
            metricLabel: 'hail claims within a few days – catastrophe event from 5 to 8 June 2025',
            text: [
              'Normally there are about five to six days between inspection release and repair shop assignment. In June and July the duration rises to almost two weeks and then returns to its previous level.',
              'In Q2, the time to repair shop assignment is 9.3 instead of 5.6 days. At the same time, the average cycle time rises to 43.3 days compared with about 30 days in Q1 and Q4; Q3, at 38.8 days, is still in the aftermath of the event. The repair itself – from vehicle drop-off to completion – stays at about six days in every quarter.',
              'The concentration in time argues against the blanket explanation of a process that performs worse all year round.',
            ],
            table: {
              caption: 'Claims handling by quarter 2025 · average calendar days, segments repair shop cases only',
              head: ['KPI / segment', 'Q1', 'Q2', 'Q3', 'Q4'],
              rows: [
                ['Claims', '1,193', '2,382', '1,165', '1,260'],
                ['Repair shop cases', '989', '1,669', '961', '1,028'],
                ['Average cycle time', '30.18', '43.34', '38.79', '30.09'],
                ['Exposure → inspection release', '2.55', '7.47', '2.55', '2.54'],
                ['Inspection → repair order', '5.59', '9.34', '5.68', '5.67'],
                ['Drop-off → repair completion', '6.00', '5.99', '6.08', '6.06'],
              ],
            },
            shift: {
              from: 'Why is our claims process getting slower and slower?',
              to: 'Which process segments come under pressure during the peak load – and normalise again afterwards?',
            },
            image: {
              ...IMG.c2pAssignmentTimeSeries,
              alt: 'Time series of the duration from “inspect vehicle (release)” to “assign repair order” from February 2025 to January 2026: steady at just under six days, a peak of almost two weeks in June and July 2025, then back to the previous level (German labels)',
              caption:
                'Time series inspection release → repair shop assignment: the peak in June and July coincides with the hail event and disappears afterwards.',
            },
          },
          {
            area: 'Inspection & repair shop',
            title: 'The repair shop looks slow. The bottleneck is in front of it.',
            metric: '+20.6 days',
            metricLabel: 'additional end-to-end time during the June hail – 42.8 instead of 22.2 days on the repair shop path',
            text: [
              'On the repair shop path, the time from loss date to repair completion rises from 22.2 to 42.8 days during the June hail. The additional time, however, does not arise in the repair itself.',
              'Paint damage here means claims on the repair shop path – as opposed to the short route via paintless dent repair or cash settlement. Only repair shop paths are therefore compared; total process times including dent repairs would not be a suitable comparison.',
              'The repair time stays stable. The bottleneck lies mainly in inspection and repair shop assignment: about 11.7 of the additional days arise before the inspection release, about 9 days before the repair shop assignment.',
            ],
            prompt: 'When does paint damage take longer than usual?',
            table: {
              caption: 'Segments of the repair shop path: without hail and during the June hail',
              head: ['Segment', 'Without hail', 'June hail', 'Difference'],
              rows: [
                ['Loss date → repair completion', '22.2 days', '42.8 days', '20.6 days longer'],
                ['Exposure → inspection release', '2.5 days', '14.3 days', 'about 11.7 days longer'],
                ['Inspection release → repair shop assignment', '5.6 days', '14.6 days', 'about 9 days longer'],
                ['Repair shop assignment → repair completion', '8.5 days', '8.5 days', 'practically the same'],
              ],
            },
            shift: {
              from: 'Which repair shop repairs too slowly?',
              to: 'Where does the additional waiting time actually arise – before or after the repair shop assignment?',
            },
            image: {
              ...IMG.c2pWorkshopSegments,
              alt: 'Process graph of the repair shop path with the highlighted segment assign repair order (4,647), vehicle drop-off (4,647), dismantle vehicle (5,936) and complete repair (4,647); next to it the Minerva answer with the table of segments without hail and during the June hail (German labels)',
              caption:
                'Repair shop path compared: from the repair shop assignment onwards, the repair takes about 8.5 days with and without hail – the additional time arises before it.',
            },
            deepDive: {
              title: 'Cause picture: bundled inspections and regional repair shop assignment',
              text: [
                'For hail, the transition from exposure to inspection release takes 14 days and 6 hours on average, for storm, animal collision and accident damage about 2.5 days – roughly 5.7 times as long. The long times are concentrated on the hail series in the catastrophe region of Franconia; in this dataset, damage type and region cannot be separated as independent causes.',
                'After the hailstorm, inspections are bundled in the hail centre, and repair shop assignment prefers shops in the vehicle’s home region. Both lengthen the waiting time – first for the inspection, then for the repair shop assignment. Supplements and corrections create possible extra effort, but their effect on time is not quantified.',
                'The steering rules are documented in the motor own-damage SLA catalogue 3.2, which Minerva uses as a context document: it distinguishes normal and catastrophe mode and sets service levels per process segment as well as capacity rules. The most important starting point is therefore the capacity in front of the repair shop assignment – earlier inspection appointments and, where appropriate, the planned redirection across regions – rather than inferring poorer repair performance from the longer total duration.',
              ],
              images: [
                {
                  ...IMG.c2pHailCausePicture,
                  alt: 'Minerva cause picture: the hail series in Franconia in June 2025 leads via bundled inspections in the hail centre to a longer wait for inspection, and via repair shop assignment preferring the home region to a longer wait for assignment – repair completed 20.6 days later on average; supplements and corrections as possible extra effort without quantified time effect (German labels)',
                  caption: 'Minerva’s cause picture: the additional time comes from capacity and steering rules in front of the repair shop – not from the repair.',
                },
                {
                  ...IMG.c2pSlaContext,
                  alt: 'Noreja AI Hub, perspective context of the claims-to-payment perspective: context document “SLA Catalog Motor Insurance Claims” with summary, keywords such as catastrophe mode, appraisal service, partner repair shop and repair order, and chapters on service levels per process segment, quality targets and capacity rules',
                  caption: 'Business context in the AI Hub: the motor own-damage SLA catalogue gives Minerva service levels, catastrophe and capacity rules for the interpretation.',
                },
              ],
            },
          },
          {
            area: 'Triage',
            title: '251 dents take the long route – but not every inspection is avoidable',
            metric: '15.6%',
            metricLabel: 'of the claims classified as dents run through the long repair shop path (251 of 1,604)',
            text: [
              'Of 1,604 claims classified as dents, 251 run through inspection, repair order, vehicle drop-off, dismantling and repair completion. Of these, 173 are inspected on site and 78 in the hail centre. The remaining 1,353 dent cases take the short route via paintless dent repair or cash settlement.',
              'These cases are not automatically mis-routed. For some of them, the actual damage pattern only becomes certain through inspection or appraisal. The 251 cases are clearly identified review candidates that can be opened one by one – the “dent” classification alone does not prove that the more elaborate route was unnecessary.',
              'The lever lies in better early triage – not in less checking across the board.',
            ],
            table: {
              caption: 'Dents on the repair shop path by damage type',
              head: ['Damage type', 'Count'],
              rows: [
                ['Storm damage', '103'],
                ['Hail damage', '78'],
                ['Accident damage', '54'],
                ['Animal collision damage', '16'],
                ['Total', '251'],
              ],
            },
            shift: {
              from: 'How many inspections can we abolish?',
              to: 'Which claims can already be assigned safely to the short settlement route at an early stage?',
            },
            image: {
              ...IMG.c2pDentTriage,
              alt: 'Process graph with the highlighted activity “inspect vehicle (release)” for 251 claims recorded as dents, of which 173 (69%) with on-site inspection; next to it the Minerva answer with the breakdown by damage type – 103 storm, 78 hail, 54 accident, 16 animal collision – and example cases to open (German labels)',
              caption:
                'Dents on the long route: 251 review candidates with example cases that open directly – but not 251 inspections that could safely have been avoided.',
            },
            extraImages: [
              {
                ...IMG.c2pInspectionBranch,
                alt: 'Detail view of the branch after “exposure created”: 4,468 cases (74%) go to inspection release after 4 days 6 hours on average, 1,301 cases (22%) after 3 days 12 hours to “paintless dent repair / cash settlement completed”; edges coloured by duration, the highlighted edge ranges from 1 day to 2 weeks 5 days (German labels)',
                caption: 'This is where the triage decision is made: after the exposure, the process branches into inspection or the short settlement route.',
              },
            ],
          },
          {
            area: 'Supplementary estimate',
            title: 'Rework is not automatically waste',
            metric: '27.7%',
            metricLabel: 'of repair shop cases with at least one supplementary estimate (1,289 of 4,647)',
            text: [
              'For 4,647 repair shop cases, a total of 5,936 repair estimates are produced. 1,289 vehicles are dismantled and estimated at least twice; more than two dismantlings per vehicle drop-off do not occur in the data. Measured against all 6,000 claims, that is 21.5%.',
              'Hidden damage – to brackets, sensors or lines, for example – may only become visible when the vehicle is dismantled. A supplement can therefore be necessary for business reasons.',
              'It still costs time: with a single dismantling, just under 14 hours pass on average between vehicle drop-off and dismantling, for vehicles dismantled twice just over 2 days. The repetition itself is not the problem. What matters is whether the supplement can be detected earlier or validated faster.',
            ],
            table: {
              caption: 'Time from vehicle drop-off to dismantling',
              head: ['Group', 'Vehicles', 'Avg. drop-off → dismantling'],
              rows: [
                ['Dismantled once', '3,358', '13 h 52 min'],
                ['Dismantled at least twice', '1,289', '2 d 8 h 15 min'],
              ],
            },
            shift: {
              from: 'How do we prevent supplementary estimates?',
              to: 'Which supplements are necessary – and where does avoidable waiting time arise in detection and approval?',
            },
            image: {
              ...IMG.c2pRecalculationShare,
              alt: 'Section of the repair shop path: vehicle drop-off (4,647), dismantle vehicle (5,936) and complete repair (4,647); next to it the Minerva answer: hidden damage accounts for 27.74% of repair cases – 1,289 of 4,647 cases with vehicle drop-off, defined as one drop-off and at least two dismantlings; 21.48% measured against all 6,000 claims (German labels)',
              caption:
                'Supplementary estimates on the repair shop path: 5,936 dismantlings for 4,647 vehicle drop-offs – 1,289 vehicles are dismantled and estimated a second time.',
            },
            extraImages: [
              {
                ...IMG.c2pRecalculationTime,
                alt: 'Minerva table: dismantled once 3,358 vehicles, 13 hours 52 minutes on average from drop-off to dismantling; dismantled at least twice 1,289 vehicles, 2 days 8 hours 15 minutes on average (German labels)',
                caption: 'Vehicles with a supplement take just over two days from drop-off to dismantling instead of just under 14 hours.',
              },
            ],
            deepDive: {
              title: 'Structural anomalies across the whole process',
              text: [
                'Dismantling is not the only repetition in the process. Minerva separates three structural patterns that apply to all claims – not only to the repair shop path. They explain possible extra effort, but no proven share of the 20.6 additional days during the June hail.',
                'Claim 1008 shows what a supplement looks like in a single case: the repair estimate is created the day after vehicle drop-off and supplemented almost four days later; repair completion follows just over three days after that.',
              ],
              points: [
                {
                  title: 'Repeated dismantling / possible supplement',
                  text: '1,289 additional dismantling instances. Additional passes are proven; not every supplement is avoidable.',
                },
                {
                  title: 'Correction of claim intake',
                  text: '705 repetitions. Later additions cause extra work; a number of distinct cases is not proven.',
                },
                {
                  title: 'Exposure before vehicle incident',
                  text: '231 cases with an inadmissible recording sequence according to the quality catalogue. An additional effect on cycle time is not quantified.',
                },
              ],
              images: [
                {
                  ...IMG.c2pSingleCase,
                  alt: 'Case view of claim 1008 in the Noreja Analyzer with the error pattern “rework” enabled: repair order assigned on 25 June 2025, vehicle dropped off on 28 June 2025, repair estimate created / supplemented on 29 June 2025 and again on 2 July 2025, repair completed on 6 July 2025 (German labels)',
                  caption: 'Single case with a supplement: the repair estimate is created after vehicle drop-off and supplemented almost four days later.',
                },
                {
                  ...IMG.c2pReworkOverview,
                  alt: 'Complete claims-to-payment process graph with rework highlighted in red: loops back to claim intake (rework count 705), exposure before vehicle incident (231 cases, 4%) and 5,936 dismantlings for 4,647 vehicle drop-offs (German labels)',
                  caption: 'The whole process with rework: repetitions at intake, recording sequence and dismantling appear as error patterns – not as new process variants.',
                },
              ],
            },
          },
        ],

        levers: {
          heading: 'Where the biggest time levers are',
          lead:
            'Looking at the individual segments changes the prioritisation: the longest visible end-to-end duration is not automatically to be optimised where the process appears slow at the end. The management dashboard translates vehicle downtime into a cost basis – 702 hail repair shop cases with about 8.9 additional downtime days at €45.34 per day add up to roughly €284,000 in estimated extra costs for rental cars or loss-of-use compensation. This is a model calculation, not actual costs.',
          rows: [
            {
              area: 'Claim intake',
              statement: 'Digital channels much faster',
              lever: 'Intake by phone',
              value: 'approx. 2.2 days',
            },
            {
              area: 'Inspection',
              statement: 'Steepest rise after the hailstorm',
              lever: 'Exposure to inspection release',
              value: '14.3 vs 2.5 days',
            },
            {
              area: 'Repair shop assignment',
              statement: 'Backlog after the peak load',
              lever: 'Release to assignment',
              value: '14.6 vs 5.6 days',
            },
            {
              area: 'Repair',
              statement: 'Stable despite the hail',
              lever: 'Assignment to repair completion',
              value: '8.5 days',
            },
            {
              area: 'Supplementary estimate',
              statement: 'Partly necessary for business reasons',
              lever: 'Detection and approval',
              value: 'case-dependent',
            },
          ],
          image: {
            ...IMG.c2pDowntimeCost,
            alt: 'Management dashboard “downtime and cost basis at a glance”: 6,000 claims, 37.1 days average cycle time, 15.5 days average downtime from release to repair completion, €45.34 average daily rate; key message ≈ €284,000 estimated extra costs for hail; by damage type 51.3 days cycle time and 23.1 days downtime for hail versus about 14 days downtime for storm, accident and animal collision (German labels)',
            caption:
              'Downtime and cost basis: hail repair shop cases stand still for 23.1 instead of about 14 days on average – a model calculation for rental cars or loss of use, not actual costs.',
          },
        },

        aiContext: {
          heading: 'Causes outside the individual case',
          lead:
            'A single claim can be handled correctly and still wait. After a catastrophe event, many claims compete at the same time for the same appraiser, inspection or repair shop capacity.',
          blocks: [
            {
              title: 'Only idle time in the case history',
              text: [
                'In the isolated case history, this waiting time would only show up as idle time: nothing seems to happen between exposure and inspection release, and no handling step is faulty.',
                'Only the relationship to other cases and shared resources explains why it arises – 1,202 hail claims within a few days meet the same inspection appointments in the hail centre and the same repair shops in the region.',
              ],
              quote: 'The waiting time of a claim cannot be explained from its own history alone.',
            },
            {
              title: 'The cross-case effect',
              text: [
                'A claim’s cycle time is not determined by the claim alone – the volume and capacity utilisation of other claims act on it as well.',
                'An event knowledge graph keeps these relationships: claim, exposure, inspection and repair order stay connected to the inspection location and the repair shop instead of disappearing into separate case histories.',
              ],
              quote: 'Not every cause of a process problem lies within the same process instance.',
            },
          ],
          image: {
            ...IMG.c2pHailTimePattern,
            alt: 'Pattern view of all hail claims in the catastrophe region, relative to the loss date and sorted by duration: inspection releases (red squares) lie between about one and a half and almost four weeks, repair completions (blue dots) between one and two months (German labels)',
            caption:
              'All hail claims of the catastrophe region in one view: many cases from the same event wait for the inspection release at the same time – a pattern the individual case history does not show.',
          },
        },

        measures: {
          heading: 'From finding to prioritised measure',
          lead:
            'A finding alone does not improve a process. In the Impact Board, findings are rated by impact, implementation effort and uncertainty. Process excellence and the business department decide together which measure makes economic and organisational sense.',
          quadrants: [
            { name: 'Quick wins', text: 'High impact, low effort' },
            { name: 'Strategic', text: 'High impact, higher effort' },
            { name: 'Low priority', text: 'Low impact, low effort' },
            { name: 'Postpone', text: 'Low impact, high effort' },
          ],
          costCategories: [
            'Waiting time',
            'Handling effort',
            'Partner capacity',
            'Customer mobility',
            'Service quality',
            'Rework',
            'Quality risk',
          ],
          items: [
            {
              measure: 'Ramp up inspection and appraiser capacity for catastrophe events early',
              benefit: 'Less backlog in front of repair shop assignment',
            },
            {
              measure: 'Use free repair shop capacity across regions more deliberately',
              benefit: 'Shorter assignment time during peak loads',
            },
            {
              measure: 'Use AI-assisted triage earlier in the process',
              benefit: 'Route clear-cut dents to the short settlement route sooner',
            },
            {
              measure: 'Improve detection of hidden damage',
              benefit: 'Fewer late surprises in the repair process',
            },
            {
              measure: 'Speed up approval of supplements',
              benefit: 'Less avoidable waiting time for necessary supplements',
            },
          ],
          image: {
            ...IMG.c2pImpactBoard,
            alt: 'Noreja Impact Board with the impact/effort matrix of the five claims findings: F-002 inspection, F-003 repair shop assignment and F-004 triage / direct repair in the quick wins quadrant, F-001 reporting channel and F-005 supplement in the strategic quadrant; circle size shows how certain the estimate is (German labels)',
            caption:
              'Impact/effort matrix: inspection, repair shop assignment and triage end up as quick wins, reporting channel and supplements are strategic topics.',
          },
        },

        loop: {
          heading: 'The loop: insight → action → impact → feedback',
          lead:
            'The improvement process does not end with implementation. The question is not “Have we used AI now?” but “Has claims handling become faster, more stable or better in quality as a result?”',
          steps: [
            { step: 'Insight', text: 'Recognise an error pattern, a peak load or a missing prerequisite' },
            { step: 'Action', text: 'Derive, assess and prioritise a measure' },
            { step: 'Impact', text: 'Define the expected effect and implement the measure' },
            { step: 'Feedback', text: 'Measure the effect against the process data again' },
          ],
          questions: [
            'Is the time to inspection getting shorter?',
            'Is the waiting time until repair shop assignment going down?',
            'Are suitable dents assigned to the short settlement route earlier?',
            'Does the quality of damage classification hold up?',
            'Are supplements approved faster?',
            'Does the time until the customer is mobile again improve?',
            'Is the bottleneck removed – or only shifted to another region or process phase?',
          ],
        },

        principlesHeading: 'Four principles for the analysis',
        principles: [
          {
            title: 'Preserve granularity',
            text: 'Claim, vehicle incident, exposure, inspection, repair order, estimate and payment are kept with their relationships and are not flattened early into a single event log.',
          },
          {
            title: 'Reduce complexity along business questions',
            text: 'Analyses answer concrete business questions without losing the underlying information and relationships.',
          },
          {
            title: 'Causes, not just anomalies',
            text: 'Long cycle times, repetitions or conspicuous partners are observations at first. Only comparison groups, process relationships and business context show which cause is actually plausible.',
          },
          {
            title: 'Operationalise insights',
            text: 'Findings become measures, are prioritised by impact and effort and are then measured again against the same process data.',
          },
        ],

        faq: [
          {
            question: 'What is a claims-to-payment process?',
            answer:
              'Claims-to-payment is the end-to-end process from the first notice of loss to settlement and payment. In the motor own-damage scenario it runs from claim intake and coverage check through inspection, appraisal, repair shop assignment and repair to invoicing and payment.',
          },
          {
            question: 'Why is storm damage particularly interesting for process mining?',
            answer:
              'Because many claims draw on the same resources and partners within a short time. This creates cross-case dependencies: a single claim can wait even though no error is visible in its own process history.',
          },
          {
            question: 'What does a catastrophe event mean for claims handling?',
            answer:
              'A catastrophe event such as a hail series triggers a large number of similar claims within a short time – in this use case 1,202 hail claims between 5 and 8 June 2025. They hit the same inspection and repair shop capacity at the same time. The SLA catalogue in the use case therefore distinguishes between normal and catastrophe mode.',
          },
          {
            question: 'Which bottlenecks does the analysis reveal in the claims-to-payment process?',
            answer:
              'In the use case, the time from loss date to repair completion rises from 22.2 to 42.8 days during the June hail. The additional time is concentrated on inspection and repair shop assignment; the actual repair time stays practically unchanged at 8.5 days.',
          },
          {
            question: 'Are long repair shop cycle times proof of poor partner performance?',
            answer:
              'No. In the use case, the time from repair shop assignment to repair completion stays at 8.5 days with and without hail. The visible end-to-end effect arises mostly before that.',
          },
          {
            question: 'Are 251 dents on the repair shop path automatically mis-routed?',
            answer:
              'No. For some of the cases, the actual damage pattern only becomes certain through inspection or appraisal. The number shows potential for better triage, not 251 inspections that could safely have been avoided.',
          },
          {
            question: 'Why is a supplementary estimate not automatically a process error?',
            answer:
              'Hidden damage may only become visible when the vehicle is dismantled, so a supplement can be necessary. What should be analysed is whether detection and approval create unnecessary waiting time.',
          },
          {
            question: 'Are the figures from a real insurer?',
            answer:
              'No. The figures come from a synthetic demonstration dataset whose data model is based on Guidewire ClaimCenter. They illustrate analysis paths and methodological relationships and are not production figures of any customer.',
          },
        ],

        caseHeading: 'The full case description',
        caseText:
          'Event knowledge graph, process perspectives, Minerva questions, comparison groups, cross-case dependencies and the way from finding to improvement initiative – step by step in the Noreja Help Center (in German).',
        caseCta: 'Read the case in the Help Center',
      },
    },
  },
  {
    id: 'invoice-to-payment',
    name: 'Invoice-to-Payment',
    caseUrl: 'https://docs.noreja.com/de/article/invoice-to-payment-kreditorenbuchhaltung-im-fahrzeugleasing',
    dateModified: '2026-12-29',
    content: {
      de: {
        scenario: 'End-to-End-Prozess · Kreditorenbuchhaltung im Fahrzeugleasing',
        metaTitle: 'Invoice-to-Payment: Kreditorenbuchhaltung im Leasing | Noreja',
        metaDescription:
          'Invoice-to-Payment im Fahrzeugleasing: Process Mining zeigt, wo trotz 70 % Touchless Geld verloren geht – bei Skonto, Dubletten und Weiterbelastung.',
        keywords: [
          'Invoice-to-Payment',
          'Kreditorenbuchhaltung',
          'Kreditorenprozess',
          'Eingangsrechnungen',
          'Rechnungseingangsprozess',
          'Rechnungsprüfung',
          'Rechnungsfreigabe',
          'Touchless-Quote',
          'Skonto',
          'Skontoverlust',
          'Zahlsperre',
          'Doppelzahlung',
          'Dublettenprüfung',
          'Weiterbelastung',
          'Vier-Augen-Prinzip',
          'Fahrzeugleasing',
          'Process Mining Kreditorenbuchhaltung',
          'SAP FI',
          'Event Knowledge Graph',
          'Causal Process Mining',
        ],
        claim: '70 % Touchless. Trotzdem rund 137.000 € ungenutztes finanzielles Potenzial.',
        tagline:
          'Vom Rechnungseingang bis zur Zahlung und Weiterbelastung: Wie Process Intelligence zeigt, warum trotz schneller Rechnungsbearbeitung Geld an den Übergaben zwischen Workflow, Finanzbuchhaltung und Leasing verloren geht – und welche Maßnahmen genau dort ansetzen.',
        definition:
          'Invoice-to-Payment ist der End-to-End-Prozess von der eingehenden Lieferantenrechnung über Zuordnung, Prüfung und Freigabe bis zur Buchung und Zahlung. Im Fahrzeugleasing geht der Prozess darüber hinaus: Je nach Vertrag und Sachverhalt müssen Kostenanteile an Kunden, Versicherungen oder Garantiegeber weiterbelastet werden.',
        definitionMore: [
          'Eine Werkstattrechnung kann pünktlich bezahlt sein, während der zugehörige Kostenanteil nie weiterbelastet wird. Eine Dublette kann trotz formell erfolgreicher Prüfung bezahlt werden. Und eine Rechnung kann bereits freigegeben sein, aber durch eine nicht aufgehobene Zahlsperre ihr Skonto verlieren.',
          'Die Ursachen liegen häufig an den Übergaben zwischen Rechnungseingang und Workflow, SAP-Finanzbuchhaltung und Leasingsystem. Noreja verbindet Rechnung, Fahrzeug, Vertrag, Buchung, Zahlung und Kostenanteil im Event Knowledge Graph. Damit lassen sich dieselben Daten aus unterschiedlichen fachlichen Perspektiven untersuchen, ohne die Beziehungen zwischen den Objekten aufzulösen.',
          'Minerva nutzt dieses Prozesswissen, um aus Auffälligkeiten konkrete Ursachenhypothesen abzuleiten, sie anhand der Prozessdaten zu prüfen und die betroffenen Rechnungen nachvollziehbar zu identifizieren.',
        ],
        demoNote:
          'Hinweis: Das Szenario basiert auf einem synthetischen Datensatz einer anonymisierten, fiktiven Leasinggesellschaft. Die Kreditorentabellen orientieren sich an SAP FI, der Workflow ist systemneutral. Die Kennzahlen illustrieren Analysewege und stellen keine Produktivkennzahlen eines Kunden dar; das ausgewiesene Potenzial ist keine garantierte Einsparung.',
        definitionImage: {
          ...IMG.i2pEntityGraph,
          alt: 'Event Knowledge Graph der Kreditorenbuchhaltung: Aktivitäten aus den Workflow-Tabellen wf_document (Rechnung manuell oder digital eingegangen, E-Rechnung importiert, per OCR digitalisiert, OCR korrigiert, Lieferant zugeordnet, Rechnung abgelehnt), wf_assignment (Fahrzeug und Vertrag manuell oder automatisch zugeordnet), wf_check (formale, sachliche und wirtschaftliche Prüfung), wf_query (Rückfrage gestellt und beantwortet), wf_complaint (Beanstandung, Korrektur, Vollgutschrift) und wf_approval (Freigabe Stufe 1, Zweitfreigabe, automatische Freigabe), aus SAP FI BKPF, BSEG und REGUH (vorerfasst, gebucht, Kontierung geändert, Zahlsperre gesetzt und aufgehoben, Sperrgrund beseitigt, Zahlung und Zahllauf) sowie cost_allocation und recharge_trigger (Kostenträger Kunde, Versicherung, Garantie oder andere bestimmt, Weiterbelastung angestoßen)',
          caption:
            'Event Knowledge Graph des Invoice-to-Payment-Prozesses: Rechnung, Fahrzeug, Vertrag, Buchung, Zahlung und Kostenanteile bleiben miteinander verbunden. Die Kreditorentabellen orientieren sich an SAP FI, der Workflow ist systemneutral.',
        },

        keyFacts: [
          {
            value: '1.800',
            label: 'Eingangsrechnungen',
            detail: '300 Fahrzeuge, 35 Kunden und 56 Lieferanten im Jahr 2025',
          },
          {
            value: '70 %',
            label: 'Touchless-Quote',
            detail: '1.183 von 1.691 gebuchten Rechnungen nach der Demo-Definition',
          },
          {
            value: '8,7 Tage',
            label: 'Liegezeit nach beseitigtem Sperrgrund',
            detail: 'Team Schaden, andere Teams 0,7 bis 1,1 Tage',
          },
          {
            value: '15',
            label: 'Doppelt bezahlte Rechnungen',
            detail: '16.773 € brutto',
          },
          {
            value: '115.502 €',
            label: 'Nicht weiterbelastete Beträge',
            detail: 'Überfällige Anstöße und falsche Kostenträgerzuordnung',
          },
          {
            value: '137.129 €',
            label: 'Identifiziertes finanzielles Potenzial',
            detail:
              'Nicht weiterbelastete Beträge, Doppelzahlungen brutto und als vermeidbar eingestufter Skontoverlust; keine nachgewiesene Einsparung',
          },
        ],
        keyFactsImage: {
          ...IMG.i2pDashboard,
          alt: 'Management-Dashboard „Eingangsrechnungen im Quartalsvergleich“ für Q1–Q4 2025: 1.800 Rechnungseingänge, 21,0 Tage Ø beobachtete Gesamtlaufzeit, 1.691 gebuchte Rechnungen (93,9 %) und 65,7 % touchless bezogen auf alle Eingänge (1.183 von 1.800); Tabellen zu Gesamtentwicklung mit einer Buchungsquote von 95,8 % in Q1 bis 90,2 % in Q4, Laufzeiten im Quartalsvergleich mit 16,5 Tagen in Q4, Abwicklungsarten und Touchless-Anteil je Quartal, Detailvergleich der Prozessschritte (Zahlsperre bis Sperrgrund beseitigt Ø 5 Tage) und Zahlung (Buchung bis Zahlungsausführung Ø 12 Tage 9 Std. 33 Min.)',
          caption:
            'Das Quartalsdashboard zeigt die Entwicklung von Touchless-Quote, Laufzeiten, Buchungsquote und Zahlung – nicht jedoch die Ursachen der finanziellen Auffälligkeiten. Es bezieht die Touchless-Quote auf alle 1.800 Eingänge (65,7 %), die Kennzahl oben auf die 1.691 gebuchten Rechnungen (70 %).',
        },
        keyFactsText: [
          'Die Management-Kennzahlen zeigen zunächst einen gut funktionierenden Prozess: Die Touchless-Quote bleibt über die Quartale stabil. Im Durchschnitt vergehen rund zwölf Tage von Buchung bis Zahlung. Im vierten Quartal sinkt die beobachtete Gesamtlaufzeit, gleichzeitig geht die Buchungsquote zurück. Noch offene Rechnungen am Stichtag können diesen Vergleich beeinflussen.',
          'Eine gute Durchlaufzeit oder Freigabequote allein beantwortet noch nicht, ob die Rechnung wirtschaftlich richtig verarbeitet wurde. Entscheidend ist, an welcher Übergabe ein Anspruch, eine Kontrolle oder eine rechtzeitige Zahlung verloren geht.',
        ],

        phasesHeading: 'Der Prozess in drei Phasen',
        phasesLead:
          'Die Rechnung durchläuft Rechnungseingang und Workflow, die SAP-Finanzbuchhaltung und das Leasingsystem. Sie wird zugeordnet, geprüft, freigegeben, gebucht und bezahlt – und parallel müssen weiterbelastungspflichtige Kostenanteile bestimmt und an den richtigen Empfänger übergeben werden.',
        phasesImage: {
          ...IMG.i2pEndToEnd,
          alt: 'Prozessperspektive Invoice-to-Payment: Rechnung eingegangen, Rechnungspositionen angelegt, manuell eingegangen und per OCR digitalisiert (gegebenenfalls OCR korrigiert) oder digital eingegangen und als E-Rechnung importiert, Lieferant manuell oder automatisch zugeordnet, gegebenenfalls Rückfrage gestellt und beantwortet, Fahrzeug und Vertrag zugeordnet; formale, sachliche und wirtschaftliche Prüfung; Rechnung vorerfasst oder abgelehnt mit Information an den Lieferanten, Korrektur oder Vollgutschrift eingegangen; Freigabe Stufe 1 mit Zweitfreigabe oder automatische Freigabe; Rechnung gebucht, gegebenenfalls Zahlsperre gesetzt, Sperrgrund beseitigt und Zahlsperre aufgehoben, Zahlung und Zahllauf ausgeführt; parallel Kostenträger Kunde, Versicherung, Garantie oder andere bestimmt und Weiterbelastung angestoßen',
          caption:
            'Die End-to-End-Perspektive verbindet Rechnungseingang, Prüfung und Zahlung mit dem parallel verlaufenden Weiterbelastungsprozess.',
        },
        phases: [
          {
            title: 'Eingang & Zuordnung',
            summary:
              'Rechnungen von Werkstätten, Reifenpartnern, Pannendiensten und anderen Lieferanten kommen über Papier/PDF oder strukturierte E-Rechnungen an. Anschließend werden Lieferant, Fahrzeug und Leasingvertrag zugeordnet. Fehlen Fahrzeug-Identnummer (FIN), Kennzeichen oder andere Angaben, kann eine manuelle Zuordnung notwendig sein.',
            steps: [
              'Rechnung eingegangen',
              'Rechnungsdaten übernommen, gegebenenfalls OCR korrigiert',
              'Fahrzeug und Vertrag zugeordnet',
              'Rechnung zur Prüfung weitergeleitet',
            ],
            objects: ['Eingangsrechnung', 'Lieferant', 'Rechnungsposition', 'Fahrzeug', 'Leasingvertrag'],
            question:
              'Wo entstehen unvollständige oder falsche Zuordnungen, die später Zahlung oder Weiterbelastung beeinflussen?',
          },
          {
            title: 'Prüfung & Freigabe',
            summary:
              'Die Rechnung wird fachlich geprüft, vorerfasst und freigegeben. Bei Beanstandungen oder Rückfragen entstehen zusätzliche Schritte. Nach der internen Freigaberegel des Demo-Szenarios benötigen Rechnungen ab der Schwelle von 5.000 € netto eine zweite Freigabe.',
            steps: [
              'Formale/rechnerische, sachliche und wirtschaftliche Prüfung vorgenommen',
              'Gegebenenfalls Rückfrage oder Korrektur bearbeitet',
              'Rechnung vorerfasst',
              'Erstfreigabe erteilt',
              'Falls erforderlich Zweitfreigabe erteilt',
            ],
            objects: ['Rechnung', 'Prüfung', 'Beanstandung', 'Freigabe', 'Buchhaltungsbeleg'],
            question:
              'Welche Eingriffe sind fachlich notwendig – und welche erzeugen vermeidbare Wartezeit, Nacharbeit oder Kontrolllücken?',
          },
          {
            title: 'Buchung, Zahlung & Weiterbelastung',
            summary:
              'Die Rechnung wird in SAP FI gebucht und gegebenenfalls mit einer Zahlsperre versehen. Sobald die Voraussetzungen erfüllt sind, kann die Zahlung erfolgen: über einen gemeinsamen Zahllauf, einzeln oder per Lastschrift. Parallel müssen weiterbelastungspflichtige Kostenanteile bestimmt und an den richtigen Empfänger übergeben werden.',
            steps: [
              'Rechnung gebucht',
              'Gegebenenfalls Sperrgrund beseitigt und Zahlsperre aufgehoben',
              'Zahlung ausgeführt',
              'Kostenanteile bestimmt und Weiterbelastung an Kunde, Versicherung oder Garantie angestoßen',
            ],
            objects: ['Buchung', 'Zahlsperre', 'Zahlung', 'Zahllauf', 'Kostenanteil', 'Kostenträger', 'Weiterbelastung'],
            question:
              'Ist die Rechnung nur bezahlt – oder sind auch alle wirtschaftlich relevanten Folgeprozesse vollständig und richtig angestoßen?',
          },
        ],
        objectsNote:
          'Ein Geschäftsfall ist hier mehr als die einzelne Rechnung: Ein Kostenanteil hat seine eigene Frist, ein Zahllauf verbindet mehrere Rechnungen, ein Fahrzeug mehrere Leistungen. Erst wenn diese Objekte mit ihren Beziehungen erhalten bleiben, lässt sich jedes Finding bis zur betroffenen Rechnung, Zahlung oder zum einzelnen Kostenanteil zurückverfolgen.',

        statusOverview: {
          heading: 'Was läuft glatt, was ist erledigt und was hängt?',
          lead: [
            'Eine fehlende Buchung ist nicht automatisch ein Fehler. Eine abgelehnte Dublette oder eine vollständig gutgeschriebene Rechnung kann fachlich abgeschlossen sein. Ein offener Vorgang kann regulär in Bearbeitung sein oder tatsächlich feststecken.',
          ],
          table: {
            caption: 'Rechnungsstatus zum Stichtag 31.12.2025',
            head: ['Beobachtung', 'Anzahl', 'Bezugsgröße'],
            rows: [
              ['Gebuchte Rechnungen', '1.691', '93,9 % aller Eingänge'],
              ['Touchless gebucht', '1.183', '70,0 % der gebuchten Rechnungen'],
              ['Fachlich ohne Buchung erledigt', '51', '2,8 % aller Eingänge'],
              ['Hängende Fälle im Minerva-Bericht', '50', '2,8 % aller Eingänge'],
              ['Davon Rückfrage ohne Antwort', '23', 'Teilmenge der 50'],
              ['Davon Zahlsperre noch aktiv', '27', 'Teilmenge der 50'],
            ],
          },
          notes: [
            'Touchless bedeutet hier: gebucht ohne OCR-Korrektur, Rückfrage, Zahlsperre oder Kontierungsänderung nach der Freigabe. Manuelle Zuordnung und Freigabe sind nach dieser Definition weiterhin möglich. Die Kennzahl bezeichnet daher nicht zwingend eine vollständig automatisierte Verarbeitung.',
            'Die 50 hängenden Fälle beziehen sich auf offene Rückfragen und Zahlsperren in der Minerva-Auswertung; offene Beanstandungen sind nicht enthalten. Die Statuszeilen bilden keine vollständige disjunkte Aufteilung aller Eingänge.',
          ],
          text: [
            'Im Prozessgraphen werden Abweichungen als unterschiedliche Muster erkennbar: 86 Rechnungen mit Rückfrage, 77 mit wiederholter sachlicher Prüfung, 34 mit Zahlung vor Freigabe sowie 23 weiterhin aktive Zahlsperren trotz beseitigtem Grund. Diese Muster liefern Ansatzpunkte für die tiefergehende Analyse.',
          ],
          images: [
            {
              ...IMG.i2pTouchlessStatus,
              alt: 'Minerva-Auswertung des Rechnungsstatus: 1.183 Touchless-Rechnungen (69,96 % von 1.691 gebuchten Rechnungen); 51 fachlich ohne Buchung und Zahlung erledigte Rechnungen (2,83 % von 1.800), davon 39 abgelehnt mit Information an den Lieferanten, 6 Vollgutschriften und 6 in der Freigabe Stufe 1 abgelehnt; 50 blockierte Rechnungen (2,78 %), davon 23 Rückfragen ohne Antwort, 23 aktive Zahlsperren trotz beseitigtem Sperrgrund und 4 Zahlsperren mit noch nicht beseitigtem Grund; Empfehlung, zuerst die 23 Fälle mit beseitigtem Sperrgrund zu prüfen',
              caption:
                'Minerva unterscheidet touchless gebuchte, fachlich erledigte und hängende Rechnungen mit ihren jeweiligen Bezugsgrößen.',
            },
            {
              ...IMG.i2pStructureErrors,
              alt: 'Prozessgraph in den drei Phasen Eingang und Zuordnung, Prüfung und Freigabe sowie Buchung, Zahlung und Weiterbelastung mit markierten Mustern: PDF und E-Rechnung als Eingangswege, 86 Rechnungen mit Rückfrage (gehäuft ohne FIN), 77 Rechnungen sachlich zweimal geprüft, 34 Rechnungen vor der Freigabe bezahlt, Kontierung nach der Freigabe geändert, fehlende Weiterbelastung von Kostenanteilen und 23 Zahlsperren, deren Grund beseitigt ist',
              caption:
                'Zusätzliche Schritte, Wiederholungen, falsche Reihenfolgen und blockierte Übergaben werden als eigene Prozessmuster sichtbar.',
            },
          ],
        },

        findingsHeading: 'Vier Findings entlang des Prozesses',
        findingsLead:
          'Vier typische Managementfragen führen von auffälligen Kennzahlen zu konkreten Prozesszusammenhängen. Jede Analyse zeigt, was ein isoliertes Reporting übersieht, wie Noreja die relevanten Objekte und Ereignisse verbindet und an welcher Stelle eine Maßnahme ansetzen kann.',
        findings: [
          {
            area: 'Skonto',
            title: 'Der größte Zeitunterschied entsteht nach der Freigabe',
            metric: '4.854 €',
            metricLabel: 'als vermeidbar eingestufter Skontoverlust im Demo-Datensatz – 167 von 893 skontofähigen Rechnungen ohne Skonto bezahlt',
            text: [
              'Von 893 skontofähigen Rechnungen werden 167 ohne Skonto bezahlt. Die naheliegende Vermutung: Die Prüfung dauert zu lange.',
              'Die getrennte Betrachtung von Freigabe und Zahlung zeichnet ein anderes Bild: Bis zur letzten Freigabe unterscheiden sich die Laufzeiten nur um 18 Stunden; danach warten Rechnungen mit verpasstem Skonto fast 15 Tage länger.',
            ],
            table: [
              {
                caption: 'Skontonutzung im Demo-Jahr 2025',
                head: ['Kennzahl', 'Ergebnis'],
                rows: [
                  ['Skontofähige Rechnungen', '893'],
                  ['Ohne Skonto', '167 (18,7 %)'],
                  ['Nicht gezogenes Skonto', '5.466 €'],
                  ['Bewusst akzeptierter Verzicht durch Monatslauf', '612 €'],
                  ['Als vermeidbar eingestuft', '4.854 €'],
                ],
              },
              {
                caption: 'Ø Laufzeit je Rechnung: Skonto verpasst (167) gegenüber Skonto genutzt (726)',
                head: ['Messstrecke', 'Skonto verpasst', 'Skonto genutzt', 'Unterschied'],
                rows: [
                  ['Eingang → erste Freigabe', '4 Tage 13 Std.', '3 Tage 21 Std.', '16 Std.'],
                  ['Eingang → letzte Freigabe', '4 Tage 17 Std.', '3 Tage 23 Std.', '18 Std.'],
                  ['Letzte Freigabe → Zahlung', '21 Tage 7 Std.', '6 Tage 11 Std.', '14 Tage 20 Std.'],
                  ['Eingang → Zahlung', '25 Tage 23 Std.', '10 Tage 10 Std.', '15 Tage 14 Std.'],
                ],
              },
            ],
            shift: {
              from: 'Wie beschleunigen wir die Rechnungsprüfung?',
              to: 'Worauf warten bereits freigegebene Rechnungen, die ihr Skonto verpassen?',
            },
            image: {
              ...IMG.i2pCashDiscount,
              alt: 'Minerva-Tabelle zum Skontoverlust: Rechnungseingang bis erste Freigabe 4 Tage 13 Std. bei verlorenem Skonto (167 Rechnungen) gegenüber 3 Tagen 21 Std. bei gezogenem Skonto (726 Rechnungen), bis zur letzten Freigabe 4 Tage 17 Std. gegenüber 3 Tagen 23 Std., letzte Freigabe bis Zahlung 21 Tage 7 Std. gegenüber 6 Tagen 11 Std. (14 Tage 20 Std. länger), Rechnungseingang bis Zahlung 25 Tage 23 Std. gegenüber 10 Tagen 10 Std. (15 Tage 14 Std. länger)',
              caption:
                'Skonto verpasst oder genutzt: Der größte Laufzeitunterschied liegt zwischen der letzten Freigabe und der Zahlung.',
            },
            deepDive: {
              title: 'Ursachenbild: Der Sperrgrund ist beseitigt, die Sperre bleibt',
              text: [
                'Im Team Schaden vergehen nach Beseitigung des Sperrgrundes durchschnittlich 8,7 Tage bis zur Aufhebung der Zahlsperre; in den anderen Teams sind es 0,7 bis 1,1 Tage. Alle 48 skontofähigen Fälle der betrachteten Bearbeitergruppe Schaden verpassen das Skonto.',
                'Ein Einzelfall macht den Zusammenhang nachvollziehbar: Eine Rechnung über 10.000 € mit 200 € Skonto geht am 26. Januar ein. Der Sperrgrund ist am 2. Februar beseitigt. Zwei Zahlläufe wären vor der Skontofrist am 9. Februar möglich gewesen. Die Sperre wird jedoch erst am 10. Februar aufgehoben.',
                'Ein reiner Durchlaufzeitvergleich würde zu einer weiteren Beschleunigung der Prüfung verleiten. Noreja verknüpft Freigabe, Buchung, Sperrgrund, Sperraufhebung, Skontofrist und Zahllauf. Dadurch lässt sich eine fachlich noch notwendige Sperre von einer liegen gebliebenen Sperre unterscheiden und der verpasste Zahlungstermin im Einzelfall nachvollziehen.',
              ],
            },
            note: {
              title: 'Vom Ursachenbild zur Maßnahme',
              text: 'Der gezielte Hebel ist, die Zahlsperre nach dokumentierter Beseitigung ihres Grundes zeitnah aufzuheben. Die Wirkung lässt sich über die Liegezeit nach Sperrgrundbeseitigung je Team sowie den Anteil rechtzeitig genutzter Skontomöglichkeiten messen.',
            },
          },
          {
            area: 'Dubletten',
            title: 'Die Prüfung funktioniert – aber die Rechnungsperspektive hat Grenzen',
            metric: '15',
            metricLabel: 'Doppelzahlungen über 16.773 € brutto – erst durch die Verknüpfung von Rechnungen am selben Fahrzeug erkennbar',
            text: [
              'Die vorhandene Dublettenprüfung stoppt 22 verdächtige Rechnungen im Bruttowert von 24.081 €. Darunter sind 18 exakte Dubletten, eine Leistungsdublette und drei Verdachtsfälle ohne passende erste Rechnung. Nicht jede abgelehnte Rechnung ist somit eine bestätigte Doppelabrechnung.',
              'Ein Vergleich über Fahrzeug und Leistung deckt weitere Fälle auf: Eine Werkstatt kann dieselbe Leistung mit abweichender Rechnungsnummer oder über einen anderen Rechnungskanal erneut abrechnen.',
              'Dafür wechselt die Analyse die Perspektive: Nicht mehr die einzelne Rechnung ist der Fall, sondern das Fahrzeug. Erst so werden Rechnungen, die zu derselben Leistung am selben Fahrzeug gehören, gemeinsam sichtbar – und Doppelzahlungen erkennbar. Minerva untersucht dafür alle 300 Fahrzeuge. Die Prüfkriterien sind gleiche Leistung, gleicher Nettobetrag und Leistungsdaten innerhalb von drei Tagen; die frühere Rechnung darf nicht abgelehnt worden sein und für die spätere muss eine Zahlung dokumentiert sein. Gezählt wird nur die später eingegangene Rechnung; Tankkarten-Sammelrechnungen und Fahrzeugkäufe sind ausgeschlossen.',
            ],
            table: {
              caption: 'Bestehende Dublettenprüfung und Fahrzeugvergleich',
              head: ['Ergebnis', 'Anzahl', 'Betrag brutto'],
              rows: [
                ['Gestoppte Dublettenverdachtsfälle', '22', '24.081 €'],
                ['Identifizierte doppelt bezahlte Rechnungen', '15', '16.773 €'],
              ],
            },
            shift: {
              from: 'Haben zwei Rechnungen dieselbe Nummer?',
              to: 'Wurde dieselbe Leistung am selben Fahrzeug mehrfach abgerechnet und bezahlt, auch wenn die Rechnungsnummer abweicht?',
            },
            image: {
              ...IMG.i2pDuplicateInvoice,
              alt: 'Prozessgraph der Rechnungsperspektive, gefiltert auf die Ablehnungsgründe „Rechnung bereits erfasst“ und „Leistung bereits abgerechnet“: 22 Rechnungen laufen über Fahrzeug- und Vertragszuordnung und die formale, sachliche und wirtschaftliche Prüfung zu „Rechnung abgelehnt“ und „Lieferant informiert“; Detailpanel mit Bruttobeträgen (Summe 24.080,92 €, Ø 1.094,59 €) und Rechnungsarten; daneben die Minerva-Auswertung aller Ablehnungen nach Prüfschritt und dokumentiertem Grund',
              caption:
                'Rechnungsperspektive: Die bestehende Prüfung stoppt 22 Dublettenverdachtsfälle über 24.081 € brutto.',
            },
            extraImages: [
              {
                ...IMG.i2pDuplicateRejections,
                alt: 'Minerva-Tabelle „Rechnungsablehnungen: Gründe, Lieferanten und Bruttobeträge“: 21 Rechnungen mit dem Grund „Rechnung bereits erfasst“ über 21.594,41 € brutto bei elf Lieferanten, darunter zwei Werkstätten mit je fünf Belegen, und eine Rechnung mit dem Grund „Leistung bereits abgerechnet“ über 2.486,51 €; Gesamtsumme 22 Rechnungen über 24.080,92 €',
                caption:
                  'Die gestoppten Verdachtsfälle nach Lieferant: 21 Rechnungen als „bereits erfasst“, eine als „Leistung bereits abgerechnet“ abgelehnt – nicht jede davon ist eine bestätigte Doppelabrechnung.',
              },
            ],
            deepDive: {
              title: 'Einzelfall: dieselben Bremsen, zweimal bezahlt',
              text: [
                'Für Fahrzeug 135 wird eine Bremsenreparatur zunächst als XRechnung (RE-4711) und später unter neuer Nummer (RE-4890) als PDF abgerechnet. Beide Rechnungen über jeweils 380 € netto werden bezahlt. Auf dem zweiten Beleg fehlen Kennzeichen und FIN; die manuelle Zuordnung führt zudem zum falschen Leasingvertrag.',
                '79 % der im Demo-Datensatz identifizierten Dubletten stammen von Lieferanten, die beide Rechnungskanäle verwenden. Das ist ein Hinweis auf ein kanalübergreifendes Risiko, kein Nachweis, dass der Eingangskanal allein die Doppelzahlung verursacht.',
                'Die bestehende Prüfung erkennt Übereinstimmungen einzelner Rechnungsmerkmale. Noreja erweitert diese Sicht durch die fachlichen Beziehungen zwischen Rechnung, Fahrzeug, Leistung und Vertrag. Minerva kann damit mögliche Leistungsdubletten auch bei einer neuen Rechnungsnummer identifizieren und die Originalrechnung mit der späteren Rechnung vergleichen.',
              ],
              images: [
                {
                  ...IMG.i2pDuplicateSingleCase,
                  alt: 'Minerva-Vergleich zweier Rechnungen desselben Lieferanten zum Fahrzeug mit dem Kennzeichen K-UR 2977: Original RE-4711 und doppelt bezahlte Rechnung RE-4890 für „Bremsen erneuert“, Leistungsdatum 03.05. und 04.05.2025, Eingang am 22.05.2025 als XRechnung und am 15.06.2025 als PDF, jeweils 380,00 € netto bzw. 452,20 € brutto, beide gebucht und am 20.06. bzw. 11.07.2025 bezahlt',
                  caption:
                    'Zwei Rechnungsnummern und zwei Eingangskanäle betreffen dieselbe Bremsenreparatur am Fahrzeug 135.',
                },
              ],
            },
            note: {
              title: 'Vom Ursachenbild zur Maßnahme',
              text: 'Der Hebel ist eine kanalübergreifende Dublettenprüfung mit Fahrzeug- und Leistungsbezug. Nach der Umsetzung wird gemessen, wie viele tatsächliche Dubletten vor der Zahlung erkannt werden und ob berechtigte Rechnungen weiterhin ohne unnötige Verzögerung verarbeitet werden.',
            },
          },
          {
            area: 'Weiterbelastung',
            title: 'Die Rechnung ist bezahlt. Der Kostenanteil fehlt trotzdem.',
            metric: '8,8 %',
            metricLabel: 'der fälligen Weiterbelastungsanteile ohne Anstoß – 137 von 1.564 Anteilen über 103.999 €',
            text: [
              'Ein Leasingunternehmen bezahlt bestimmte Leistungen zunächst selbst und belastet den entsprechenden Vertragsanteil anschließend an Kunde, Versicherung oder Garantie weiter. Ob dieser Anstoß erfolgt, ist in einer reinen Kreditorenperspektive nicht ersichtlich. Von 110 Rechnungen mit fehlendem Anstoß waren zum Stichtag bereits 107 bezahlt. Aus Sicht der Kreditorenbuchhaltung konnte der Vorgang somit erfolgreich erscheinen, obwohl im Folgeprozess ein finanzieller Anspruch offenblieb.',
              'Im Demo-Datensatz wurden insgesamt 1.480 Weiterbelastungen über 967.008 € angestoßen. Angestoßen bedeutet nicht automatisch, dass der Betrag bereits eingegangen ist. Zum Stichtag waren 1.564 Kostenanteile gemäß den hinterlegten Demo-Fristen fällig. Bei 137 fehlt der Anstoß.',
              'Zusätzlich identifiziert die Analyse 11.503 € durch eine falsche Kostenträgerzuordnung. Damit ergibt sich ein nicht korrekt weiterbelastetes Gesamtvolumen von rund 115.502 €. Ob diese Beträge noch eingezogen werden können, ist gesondert zu prüfen.',
            ],
            table: {
              caption: 'Fällige Kostenanteile zum Stichtag 31.12.2025 nach Kostenträger',
              head: ['Kostenträger', 'Fällige Anteile', 'Ohne Anstoß', 'Offener Betrag'],
              rows: [
                ['Kunde', '1.261', '102', '39.290,62 €'],
                ['Versicherung', '273', '32', '61.699,09 €'],
                ['Garantie', '30', '3', '3.009,19 €'],
                ['Gesamt', '1.564', '137', '103.998,90 €'],
              ],
            },
            shift: {
              from: 'Sind alle Lieferantenrechnungen bezahlt?',
              to: 'Welche fälligen Kostenanteile wurden noch nicht angestoßen oder einem falschen Kostenträger zugeordnet?',
            },
            image: {
              ...IMG.i2pRechargeTriggered,
              alt: 'Minerva-Tabelle: In der ungefilterten Perspektive wurden 1.480 Weiterbelastungen über 967.008,11 € angestoßen – 1.193 an Kunden (463.557,83 €), 258 an Versicherungen (471.975,48 €) und 29 an Garantiegeber (31.474,80 €)',
              caption:
                'Angestoßene Weiterbelastungen nach Kostenträger: 1.480 Anstöße über 967.008 € – angestoßen heißt noch nicht eingegangen.',
            },
            extraImages: [
              {
                ...IMG.i2pRechargeOpen,
                alt: 'Minerva-Tabelle zu Kostenanteilen mit Frist bis einschließlich 31.12.2025: Bei 1.427 von 1.564 Anteilen (91,24 %) wurde die Weiterbelastung angestoßen; offen sind 102 Kundenanteile (39.290,62 €), 32 Versicherungsanteile (61.699,09 €) und 3 Garantieanteile (3.009,19 €), zusammen 137 Anteile über 103.998,90 €',
                caption:
                  'Fällige, aber nicht angestoßene Anteile: 137 offene Kostenanteile über 103.999 € – der größte Betrag entfällt auf Versicherungsanteile.',
              },
            ],
            deepDive: {
              title: 'Ursachenbild: Manuelle Zuordnung als Risikosignal',
              text: [
                'Bei manueller Zuordnung fehlt in 35,4 % der betrachteten Fälle der Weiterbelastungsanstoß, bei automatischer Zuordnung in 6,7 % – gut fünfmal so häufig. Der Vergleich lenkt den Blick auf die Schnittstelle zwischen Fahrzeug-/Vertragszuordnung und Weiterbelastung. Welche konkreten Arbeitsschritte den fehlenden Anstoß verursachen, muss anhand der Einzelfälle und gegebenenfalls unterschiedlicher Vertrags- und Rechnungsarten weiter geklärt werden.',
                'Noreja verbindet die Rechnung mit Position, Vertrag, Kostenanteil, Kostenträger und dem Weiterbelastungsereignis. Jeder Anteil behält seine eigene Frist und wird nur einmal gezählt. Minerva kann deshalb die fehlenden Anstöße nach Kostenträger aufschlüsseln, noch nicht fällige Anteile abgrenzen und die Zuordnungsart als möglichen Einflussfaktor untersuchen.',
              ],
            },
            note: {
              title: 'Vom Ursachenbild zur Maßnahme',
              text: 'Der gezielte Hebel ist ein kontrollierter Pflichtanstoß für weiterbelastungspflichtige Kostenanteile bei manueller Zuordnung. So wird die Übergabe abgesichert, anstatt alle Rechnungen langsamer zu bearbeiten. Als Wirkungskriterien dienen die fristgerechte Anstoßquote je Zuordnungsart, die korrekte Kostenträgerzuordnung und das überfällige offene Volumen.',
            },
          },
          {
            area: 'Vier-Augen-Prinzip',
            title: '100 % freigegeben heißt nicht 100 % regelkonform',
            metric: '5',
            metricLabel: 'Rechnungen ab 5.000 € netto ohne erforderliche Zweitfreigabe – vier davon bereits bezahlt',
            text: [
              'Die formale Freigabequote der gebuchten Rechnungen liegt bei 100 %. Dennoch fehlen bei fünf Rechnungen ab 5.000 € netto die erforderlichen Zweitfreigaben. Vier dieser Rechnungen sind bereits bezahlt.',
              'Bei weiteren vier Rechnungen über insgesamt 119.579 € netto ist die Zweitfreigabe dokumentiert – aber erst zwei bis drei Tage nach der Zahlung.',
            ],
            table: {
              caption: 'Kontrollmuster rund um die Freigabegrenze von 5.000 € netto',
              head: ['Kontrollmuster', 'Auffällige Fälle', 'Fachliche Einordnung'],
              text: true,
              rows: [
                ['Zweitfreigabe fehlt', '5 Rechnungen', 'Vorgesehene Kontrolle nicht dokumentiert'],
                ['Zahlung vor Zweitfreigabe', '4 Rechnungen', 'Kontrolle in falscher Reihenfolge'],
                ['Mögliche Aufteilung von Rechnungen', '6 Rechnungspaare', 'Prüfkandidaten, kein Nachweis absichtlicher Umgehung'],
              ],
            },
            shift: {
              from: 'Wurde eine Rechnung freigegeben?',
              to: 'Bei welchen Rechnungen ab 5.000 € netto fehlt die Zweitfreigabe – und welche wurden bezahlt, bevor sie erfolgte?',
            },
            image: {
              ...IMG.i2pSecondApprovalMissing,
              alt: 'Noreja Analyzer mit den Filtern Nettobetrag ab 5.000 €, „Rechnung gebucht“ und nicht „Zweitfreigabe“: Prozessgraph von fünf gebuchten Rechnungen über formale, sachliche und wirtschaftliche Prüfung, Vorerfassung und Freigabe (Stufe 1) zur Buchung, die Zweitfreigabe ist ausgegraut; Minerva-Antwort: Bei allen fünf Rechnungen zwischen 5.210 € und 47.848 € netto ist die Erstfreigabe dokumentiert, die vorgeschriebene Zweitfreigabe fehlt, in vier Fällen ist auch eine Zahlung dokumentiert',
              caption: 'Bei fünf gebuchten Rechnungen ab 5.000 € netto fehlt die erforderliche Zweitfreigabe.',
            },
            extraImages: [
              {
                ...IMG.i2pSecondApprovalLate,
                alt: 'Prozessgraph der 153 Rechnungen mit Zweitfreigabe, mit aktivierten Fehlermustern für Reihenfolgefehler und Auslassungen: rot eingezeichnete Kanten zwischen Freigabe (Stufe 1), Zweitfreigabe, Buchung, Zahlung und Weiterbelastung markieren Übergänge entgegen der vorgesehenen Freigabesequenz',
                caption: 'Reihenfolgefehler im Prozessgraphen: Rote Kanten zeigen Übergänge entgegen der vorgesehenen Freigabesequenz.',
              },
              {
                ...IMG.i2pSecondApprovalLateDetail,
                alt: 'Minerva-Tabelle: Bei vier Rechnungen wurde die Zweitfreigabe erst nach der Zahlung erfasst – Zahlungen am 03.02., 17.03., 15.04. und 04.12.2025, die Zweitfreigabe jeweils zwei bis drei Tage später; zusammen 119.579,00 € netto bzw. 142.299,01 € brutto',
                caption:
                  'Vier Rechnungen über zusammen 119.579 € netto wurden bezahlt, bevor die erforderliche Zweitfreigabe dokumentiert war.',
              },
            ],
            deepDive: {
              title: 'Die Freigabegrenze endet nicht an der einzelnen Rechnung',
              text: [
                'Sechs Rechnungspaare betreffen jeweils dasselbe Fahrzeug, denselben Lieferanten und denselben Kalendermonat. Jeder Beleg liegt einzeln unter 5.000 € netto, zusammen erreichen oder überschreiten sie die Grenze. Keiner der zwölf Belege enthält eine Zweitfreigabe. Ein Paar ähnelt einer möglichen Doppelabrechnung; fünf Paare werden als mögliche Splitting-Konstellationen eingeordnet.',
                'Beispiel: Für Fahrzeug 216 werden am 26. und 27. Juni zwei Rechnungen über 4.338,24 € und 2.841,71 € gestellt. Zusammen ergeben sie 7.179,95 € netto. Ob beide Belege eine einheitliche Leistung betreffen, muss fachlich geprüft werden. Ein Muster dieser Art ist ein Prüfauftrag, kein Beweis für Betrug oder absichtliche Regelumgehung.',
                'Noreja unterscheidet im Prozessgraphen zwischen einer fehlenden Freigabe und einer Freigabe in falscher Reihenfolge. Die Fahrzeugperspektive macht zusätzlich mehrere zusammenhängende Rechnungen gemeinsam überprüfbar. Damit kann Minerva sowohl die Einhaltung der Freigaberegel pro Rechnung als auch fallübergreifende Prüfmuster untersuchen. Warum eine Kontrolle organisatorisch umgangen oder verspätet erfasst wurde, ist gesondert zu klären.',
              ],
              images: [
                {
                  ...IMG.i2pSplittingCandidates,
                  alt: 'Prozessgraph der sechs ausgewählten Fahrzeugfälle und Minerva-Tabelle mit sechs prüfenswerten Rechnungsgruppen: je zwei Rechnungen desselben Lieferanten zum selben Fahrzeug im selben Kalendermonat, einzeln unter 5.000 € netto, zusammen zwischen 5.459,50 € und 8.843,72 € netto, meist mit fortlaufenden Rechnungsnummern und dem Vermerk „Reparatur Teil 2“; eine Gruppe mit gleicher Leistung und gleichem Betrag als mögliche Doppelabrechnung; für keinen der zwölf Belege ist eine Zweitfreigabe dokumentiert',
                  caption:
                    'Sechs auffällige Rechnungspaare am selben Fahrzeug liefern Prüfkandidaten, keinen Nachweis von Rechnungssplitting.',
                },
              ],
            },
            note: {
              title: 'Vom Ursachenbild zur Maßnahme',
              text: 'Der gezielte Hebel ist die Überwachung der erforderlichen Freigabesequenz und eine fachliche Prüfung auffälliger Rechnungspaare. Gemessen wird, ob erforderliche Zweitfreigaben vor der Zahlung vorliegen und wie die Prüfkandidaten abschließend eingeordnet werden.',
            },
          },
        ],

        levers: {
          heading: 'Wo die größten finanziellen Hebel liegen',
          lead:
            'Die Demo zeigt, dass selbst bei 70 % Touchless-Abwicklung finanzielle Auffälligkeiten bestehen bleiben. Die identifizierten Beträge ergeben folgende Größenordnung.',
          columns: ['Bereich', 'Einordnung', 'Möglicher Hebel', 'Betrag'],
          rows: [
            {
              area: 'Weiterbelastung',
              statement: 'Fehlender fristgerechter Anstoß und falscher Kostenträger',
              lever: 'Pflichtanstoß bei manueller Zuordnung',
              value: '115.502 €',
            },
            {
              area: 'Doppelzahlungen',
              statement: 'Bruttobetrag der späteren Rechnungen',
              lever: 'Dublettenprüfung über Fahrzeug und Leistung',
              value: '16.773 €',
            },
            {
              area: 'Skonto',
              statement: 'Als vermeidbar eingestufter Verzicht',
              lever: 'Zahlsperre nach beseitigtem Grund zeitnah aufheben',
              value: '4.854 €',
            },
            {
              area: 'Summe',
              statement: 'Aggregiertes finanzielles Potenzial im synthetischen Datensatz',
              lever: '–',
              value: '137.129 €',
            },
          ],
          note: 'Die Summe kombiniert unterschiedliche Betragsarten und ist weder eine bereits realisierte Einsparung noch eine geprüfte Nettoverlustrechnung. Freigabe- und Splitting-Risikovolumina werden nicht hinzuaddiert. Eine konsistente wirtschaftliche Bewertung, Rückholbarkeit und etwaige Überschneidungen sind vor einer Übertragung auf reale Daten zu prüfen.',
        },

        aiContext: {
          heading: 'Ursachen außerhalb der einzelnen Rechnung',
          lead: 'Nicht jede Ursache ist in der isolierten Prozesshistorie einer Rechnung auffindbar.',
          blocks: [
            {
              title: 'Gemeinsame Ressourcen und Zahlungsrhythmen',
              text: [
                '114 Zahlläufe verbinden im Demo-Jahr mehrere Rechnungen. Werkstätten werden dienstags und freitags bezahlt, weitere Lieferanten überwiegend im Monatslauf; hinzu kommen Einzelzahlungen und Lastschriften.',
              ],
              quote: 'Die Organisation des Zahllaufs beeinflusst, ob eine bereits freigegebene Rechnung ihre Skontofrist einhalten kann.',
            },
            {
              title: 'Systemübergreifende und fallübergreifende Zusammenhänge',
              text: [
                'Die Fahrzeugperspektive verbindet verschiedene Rechnungen derselben Leistung. Die Vertragsperspektive verbindet Rechnung, Kostenanteil und Weiterbelastung.',
                'Der Wissensgraph erhält diese Beziehungen, sodass Minerva die Fachfrage anhand der jeweils relevanten Objekte und Ereignisse untersuchen kann.',
              ],
              quote: 'Dieselben Daten liefern je nach Fachfrage eine andere Sicht auf die Ursache – und auf den passenden Hebel.',
            },
          ],
          image: {
            ...IMG.i2pCrossCase,
            alt: 'Prozessperspektive mit geöffnetem Dialog „Select case ID columns“ an der Aktivität „Fahrzeug und Vertrag zugeordnet“: Von den Schlüsselspalten assignment_id, contract_id, vehicle_id und version ist vehicle_id ausgewählt, sodass Ereignisse mit derselben Fahrzeug-ID zu einem Fall zusammengefasst werden',
            caption:
              'Perspektivwechsel über den Fallschlüssel: Mit der Fahrzeug-ID als Fall werden alle Rechnungen zu einem Fahrzeug verbunden – ebenso lassen sich Rechnungen über Vertrag oder gemeinsamen Zahllauf verbinden.',
          },
        },

        measures: {
          heading: 'Vom Finding zur priorisierten Maßnahme',
          lead:
            'Das Impact Board verbindet die Befunde mit möglichen Maßnahmen. Wirkung, Aufwand und Unsicherheit werden bewertet, bevor der Fachbereich entscheidet. Die exemplarische Einordnung zeigt drei Quick Wins und zwei strategische Initiativen.',
          tableHeading: 'Exemplarische Einordnung der Findings',
          quadrants: [
            { name: 'Quick Wins', text: 'Hohe Wirkung, vergleichsweise geringer Aufwand' },
            { name: 'Strategisch', text: 'Hohe Wirkung, höherer Aufwand' },
            { name: 'Low Priority', text: 'Geringere Wirkung bei geringem Aufwand' },
            { name: 'Verschieben', text: 'Geringere Wirkung bei höherem Aufwand' },
          ],
          costCategories: [
            'Skontonutzung',
            'Doppelzahlungsrisiko',
            'Vollständigkeit der Weiterbelastung',
            'Kontrollwirksamkeit',
            'Wartezeit und Bearbeitungsaufwand',
          ],
          items: [
            {
              finding: 'F-1 · Skonto (Quick Win)',
              measure: 'Sperre nach beseitigtem Grund zeitnah aufheben',
              benefit: 'Weniger vermeidbare Skontoverluste',
            },
            {
              finding: 'F-2 · Dubletten (Quick Win)',
              measure: 'Rechnungen über Fahrzeug und Leistung vergleichen',
              benefit: 'Mehr erkannte Dubletten, weniger Doppelzahlungen',
            },
            {
              finding: 'F-4 · Vier-Augen-Prinzip (Quick Win)',
              measure: 'Freigabesequenz überwachen und auffällige Rechnungspaare fachlich prüfen',
              benefit: 'Höhere Kontrollwirksamkeit',
            },
            {
              finding: 'F-3 · Weiterbelastung (strategisch)',
              measure: 'Pflichtanstoß bei manueller Zuordnung sicherstellen',
              benefit: 'Weniger fehlende oder falsche Weiterbelastungen',
            },
            {
              finding: 'F-5 · Prozess (strategisch)',
              measure: 'Hängende Fälle gezielt nachhalten',
              benefit: 'Weniger unbemerkte Blockaden',
            },
          ],
          image: {
            ...IMG.i2pImpactBoard,
            alt: 'Noreja Impact Board mit Impact-/Aufwand-Matrix der fünf Invoice-to-Payment-Findings: F-1 Skonto (4.854 EUR vermeidbar), F-2 Dubletten (15 doppelt bezahlt) und F-4 Vier-Augen (5 ohne Zweitfreigabe) im Quadranten Quick Wins, F-3 Weiterbelastung (115.502 EUR offen) und F-5 Prozess (50 Rechnungen hängen) im Quadranten Strategisch',
            caption:
              'Exemplarische Impact-Matrix: Skonto, Dubletten und Vier-Augen-Prinzip als Quick Wins; Weiterbelastung und hängende Rechnungen als strategische Initiativen.',
          },
          note: 'Die Einordnung entspricht der exemplarischen Impact-Matrix und ist keine bereits gemessene Maßnahmenwirkung.',
        },

        loop: {
          heading: 'Der Kreislauf: Insight → Action → Impact → Feedback',
          lead:
            'Die Wirksamkeit einer Maßnahme zeigt sich nicht durch ihre Einführung, sondern durch die erneute Analyse der tatsächlichen Prozessausführung – anhand derselben Prozessdaten.',
          steps: [
            {
              step: 'Insight',
              text: 'Im Team Schaden bleibt die Zahlsperre nach beseitigtem Grund liegen (F-1). Bei manueller Zuordnung fehlt der Weiterbelastungsanstoß gut fünfmal so häufig (F-3).',
            },
            {
              step: 'Action',
              text: 'Sperre nach Beseitigung des Grundes zeitnah aufheben, Pflichtanstoß bei manueller Zuordnung sicherstellen und Dubletten über Fahrzeug und Leistung prüfen.',
            },
            {
              step: 'Impact',
              text: 'Ziel ist, Skonto zu nutzen, Doppelzahlungen zu vermeiden und die fälligen Kundenanteile weiterzubelasten.',
            },
            {
              step: 'Feedback',
              text: 'Sperrdauer nach beseitigtem Grund je Team, Anstoßquote je Zuordnungsart und Dubletten je Rechnungskanal anhand derselben Prozessdaten messen. Soll- und Ist-Wirkung vergleichen.',
            },
          ],
          questions: [
            'Sinkt die Zeit von der Beseitigung des Sperrgrundes bis zur Sperraufhebung?',
            'Werden mehr tatsächlich skontofähige Rechnungen innerhalb ihrer Frist bezahlt?',
            'Werden Leistungsdubletten erkannt, ohne legitime Rechnungen unnötig zu blockieren?',
            'Werden fällige Kostenanteile vollständig und fristgerecht angestoßen?',
            'Erfolgen erforderliche Zweitfreigaben vor der Zahlung?',
            'Bleibt die Bearbeitung effizient, ohne fachlich notwendige Kontrollen abzubauen?',
          ],
        },

        principlesHeading: 'Vier Prinzipien für die Analyse',
        principles: [
          {
            title: 'Geschäftsobjekte in ihrer Granularität erhalten',
            text: 'Rechnung, Fahrzeug, Vertrag, Buchung, Zahlung, Zahllauf und Kostenanteil bleiben mit ihren Beziehungen verbunden.',
          },
          {
            title: 'Perspektiven nach Fachfrage wählen',
            text: 'Dubletten lassen sich am Fahrzeug untersuchen, Skontoverluste an Zahlsperren und fehlende Weiterbelastungen am einzelnen Kostenanteil.',
          },
          {
            title: 'Erklärungen anhand von Prozessdaten prüfen',
            text: 'Eine lange Gesamtlaufzeit oder gute Freigabequote genügt nicht. Teilstrecken, fachliche Voraussetzungen und Vergleichsgruppen machen den Unterschied zwischen Symptom und plausibler Ursache sichtbar.',
          },
          {
            title: 'Erkenntnisse in messbare Maßnahmen übersetzen',
            text: 'Die Wirksamkeit einer Initiative zeigt sich nicht durch ihre Einführung, sondern durch die erneute Analyse der tatsächlichen Prozessausführung.',
          },
        ],

        faq: [
          {
            question: 'Was ist Invoice-to-Payment?',
            answer:
              'Der Prozess reicht vom Rechnungseingang über Zuordnung, Prüfung, Freigabe und Buchung bis zur Zahlung. Im Leasing gehören auch die Verteilung und Weiterbelastung vertragsabhängiger Kostenanteile zur End-to-End-Betrachtung.',
          },
          {
            question: 'Wie unterscheidet sich Invoice-to-Payment von Purchase-to-Pay?',
            answer:
              'Purchase-to-Pay umfasst typischerweise auch den vorgelagerten Einkauf, von Bedarf und Bestellung bis zum Wareneingang und zur Zahlung. Invoice-to-Payment beginnt bei der Eingangsrechnung und fokussiert auf ihre korrekte und wirtschaftliche Abwicklung.',
          },
          {
            question: 'Warum reicht eine hohe Touchless-Quote nicht aus?',
            answer:
              'Die Quote misst einen definierten Bearbeitungsweg. Sie zeigt nicht automatisch, ob alle Freigaberegeln eingehalten, Dubletten verhindert, Skontofristen genutzt und Kostenanteile weiterbelastet wurden.',
          },
          {
            question: 'Wie hilft Process Intelligence bei Doppelzahlungen?',
            answer:
              'Sie ermöglicht den Perspektivwechsel von der einzelnen Rechnung zum Fahrzeug und seiner Leistungshistorie. So können mögliche Doppelabrechnungen auch bei unterschiedlichen Rechnungsnummern erkannt werden.',
          },
          {
            question: 'Warum geht trotz schneller Freigabe Skonto verloren?',
            answer:
              'Zwischen Freigabe und Zahlung können Zahlsperren oder Zahlungsrhythmen zusätzliche Wartezeit verursachen. Die einzelnen Prozessübergänge müssen getrennt betrachtet werden.',
          },
          {
            question: 'Was ist eine fehlende Weiterbelastung?',
            answer:
              'Ein fremder Kostenanteil wurde als weiterbelastungspflichtig bestimmt, der erforderliche Folgeprozess aber nicht fristgerecht angestoßen oder dem falschen Kostenträger zugeordnet.',
          },
          {
            question: 'Bedeutet Rechnungssplitting automatisch eine Regelverletzung?',
            answer:
              'Nein. Mehrere Rechnungen am selben Fahrzeug können fachlich berechtigt sein. Ein auffälliges Paar bildet einen Prüfkandidaten, dessen Leistungsbezug und Freigaberegeln geklärt werden müssen.',
          },
          {
            question: 'Stammen die Zahlen aus einem echten Kundenprojekt?',
            answer:
              'Nein. Die Daten und Namen sind synthetisch und veranschaulichen die Vorgehensweise. Die tatsächliche Wirkung von Maßnahmen lässt sich erst mit den jeweiligen Unternehmensdaten ermitteln.',
          },
        ],

        caseHeading: 'Die vollständige Case-Beschreibung',
        caseText:
          'Die ausführliche Analyse mit Event Knowledge Graph, Prozessperspektiven, Minerva-Auswertungen und Verbesserungsinitiativen im Noreja Help Center.',
        caseCta: 'Case im Help Center lesen',
      },

      en: {
        scenario: 'End-to-end process · Accounts payable in vehicle leasing',
        metaTitle: 'Invoice-to-Payment: Accounts Payable in Leasing | Noreja',
        metaDescription:
          'Invoice-to-payment in vehicle leasing: process mining shows where money leaks despite 70% touchless processing – cash discounts, duplicates and recharging.',
        keywords: [
          'invoice-to-payment',
          'accounts payable',
          'accounts payable process',
          'incoming invoices',
          'invoice verification',
          'invoice approval',
          'touchless rate',
          'cash discount',
          'early payment discount',
          'payment block',
          'duplicate payments',
          'duplicate invoice check',
          'cost recharging',
          'four-eyes principle',
          'vehicle leasing',
          'process mining accounts payable',
          'SAP FI',
          'event knowledge graph',
          'causal process mining',
        ],
        claim: '70% touchless. Still around €137,000 in untapped financial potential.',
        tagline:
          'From invoice receipt to payment and recharging: how process intelligence shows why money is lost at the handovers between workflow, financial accounting and leasing despite fast invoice processing – and which measures address exactly those points.',
        definition:
          'Invoice-to-payment is the end-to-end process from the incoming supplier invoice through assignment, verification and approval to posting and payment. In vehicle leasing the process goes further: depending on the contract and the facts of the case, cost shares have to be recharged to customers, insurers or warranty providers.',
        definitionMore: [
          'A repair shop invoice can be paid on time while the related cost share is never recharged. A duplicate can be paid despite a formally successful check. And an invoice can already be approved but lose its cash discount because a payment block was never lifted.',
          'The causes often lie at the handovers between invoice receipt and workflow, SAP financial accounting and the leasing system. Noreja connects invoice, vehicle, contract, posting, payment and cost share in the event knowledge graph. This lets the same data be examined from different business perspectives without breaking up the relationships between the objects.',
          'Minerva uses this process knowledge to derive concrete cause hypotheses from anomalies, test them against the process data and identify the affected invoices traceably.',
        ],
        demoNote:
          'Note: the scenario is based on a synthetic dataset of an anonymised, fictitious leasing company. The accounts payable tables are modelled on SAP FI, the workflow is system-neutral. The figures illustrate analysis paths and are not production figures of any customer; the potential shown is not a guaranteed saving.',
        definitionImage: {
          ...IMG.i2pEntityGraph,
          alt: 'Event knowledge graph of accounts payable: activities from the workflow tables wf_document (invoice received manually or digitally, e-invoice imported, digitised by OCR, OCR corrected, supplier assigned, invoice rejected), wf_assignment (vehicle and contract assigned manually or automatically), wf_check (formal, factual and commercial check), wf_query (query raised and answered), wf_complaint (dispute, correction, full credit note) and wf_approval (level 1 approval, second approval, automatic approval), from SAP FI BKPF, BSEG and REGUH (parked, posted, account assignment changed, payment block set and lifted, block reason resolved, payment and payment run) and from cost_allocation and recharge_trigger (cost bearer customer, insurer, warranty or other determined, recharge triggered)',
          caption:
            'Event knowledge graph of the invoice-to-payment process: invoice, vehicle, contract, posting, payment and cost shares stay connected. The accounts payable tables are modelled on SAP FI, the workflow is system-neutral.',
        },

        keyFacts: [
          {
            value: '1,800',
            label: 'Incoming invoices',
            detail: '300 vehicles, 35 customers and 56 suppliers in 2025',
          },
          {
            value: '70%',
            label: 'Touchless rate',
            detail: '1,183 of 1,691 posted invoices under the demo definition',
          },
          {
            value: '8.7 days',
            label: 'Idle time after the block reason is resolved',
            detail: 'Damage team; other teams 0.7 to 1.1 days',
          },
          {
            value: '15',
            label: 'Invoices paid twice',
            detail: '€16,773 gross',
          },
          {
            value: '€115,502',
            label: 'Amounts not recharged',
            detail: 'Overdue triggers and wrong cost bearer assignment',
          },
          {
            value: '€137,129',
            label: 'Identified financial potential',
            detail:
              'Amounts not recharged, duplicate payments (gross) and cash discount loss classified as avoidable; not a proven saving',
          },
        ],
        keyFactsImage: {
          ...IMG.i2pDashboard,
          alt: 'Management dashboard “Incoming invoices by quarter” for Q1–Q4 2025: 1,800 incoming invoices, 21.0 days average observed cycle time, 1,691 posted invoices (93.9%) and 65.7% touchless relative to all incoming invoices (1,183 of 1,800); tables on overall development with a posting rate from 95.8% in Q1 to 90.2% in Q4, cycle times by quarter with 16.5 days in Q4, processing types and touchless share per quarter, a detailed comparison of process steps (payment block to block reason resolved, about 5 days on average) and payment (posting to payment execution, 12 days 9 h 33 min on average)',
          caption:
            'The quarterly dashboard shows the development of the touchless rate, cycle times, posting rate and payment – but not the causes of the financial anomalies. It relates the touchless rate to all 1,800 incoming invoices (65.7%), the key figure above to the 1,691 posted invoices (70%).',
        },
        keyFactsText: [
          'At first, the management KPIs show a process that works well: the touchless rate stays stable across the quarters. On average, about twelve days pass from posting to payment. In the fourth quarter the observed cycle time falls while the posting rate drops at the same time. Invoices still open at the cut-off date can influence this comparison.',
          'A good cycle time or approval rate alone does not answer whether the invoice was processed correctly in economic terms. What matters is at which handover a claim, a control or a timely payment is lost.',
        ],

        phasesHeading: 'The process in three phases',
        phasesLead:
          'The invoice passes through invoice receipt and workflow, SAP financial accounting and the leasing system. It is assigned, verified, approved, posted and paid – and in parallel, cost shares subject to recharging have to be determined and handed over to the right recipient.',
        phasesImage: {
          ...IMG.i2pEndToEnd,
          alt: 'Invoice-to-payment process perspective: invoice received, invoice items created, received manually and digitised by OCR (OCR corrected where needed) or received digitally and imported as an e-invoice, supplier assigned manually or automatically, query raised and answered where needed, vehicle and contract assigned; formal, factual and commercial check; invoice parked or rejected with the supplier informed, correction or full credit note received; level 1 approval with second approval or automatic approval; invoice posted, payment block set where needed, block reason resolved and payment block lifted, payment and payment run executed; in parallel, cost bearer customer, insurer, warranty or other determined and recharge triggered',
          caption:
            'The end-to-end perspective connects invoice receipt, verification and payment with the recharging process that runs in parallel.',
        },
        phases: [
          {
            title: 'Receipt & assignment',
            summary:
              'Invoices from repair shops, tyre partners, breakdown services and other suppliers arrive on paper/PDF or as structured e-invoices. Supplier, vehicle and leasing contract are then assigned. If the vehicle identification number (VIN), licence plate or other details are missing, a manual assignment may be needed.',
            steps: [
              'Invoice received',
              'Invoice data captured, OCR corrected where needed',
              'Vehicle and contract assigned',
              'Invoice forwarded for verification',
            ],
            objects: ['Incoming invoice', 'Supplier', 'Invoice item', 'Vehicle', 'Leasing contract'],
            question:
              'Where do incomplete or wrong assignments arise that later affect payment or recharging?',
          },
          {
            title: 'Verification & approval',
            summary:
              'The invoice is checked, parked and approved. Disputes or queries create additional steps. Under the internal approval rule of the demo scenario, invoices from a threshold of €5,000 net need a second approval.',
            steps: [
              'Formal/arithmetical, factual and commercial check carried out',
              'Query or correction handled where needed',
              'Invoice parked',
              'First approval granted',
              'Second approval granted where required',
            ],
            objects: ['Invoice', 'Check', 'Dispute', 'Approval', 'Accounting document'],
            question:
              'Which interventions are necessary from a business point of view – and which create avoidable waiting time, rework or control gaps?',
          },
          {
            title: 'Posting, payment & recharging',
            summary:
              'The invoice is posted in SAP FI and given a payment block where needed. Once the prerequisites are met, it can be paid: in a shared payment run, individually or by direct debit. In parallel, cost shares subject to recharging have to be determined and handed over to the right recipient.',
            steps: [
              'Invoice posted',
              'Block reason resolved and payment block lifted where needed',
              'Payment executed',
              'Cost shares determined and recharge to customer, insurer or warranty triggered',
            ],
            objects: ['Posting', 'Payment block', 'Payment', 'Payment run', 'Cost share', 'Cost bearer', 'Recharge'],
            question:
              'Is the invoice merely paid – or have all economically relevant follow-up processes been triggered completely and correctly?',
          },
        ],
        objectsNote:
          'A business case here is more than the single invoice: a cost share has its own due date, a payment run connects several invoices, a vehicle several services. Only when these objects are kept with their relationships can every finding be traced back to the affected invoice, payment or individual cost share.',

        statusOverview: {
          heading: 'What runs smoothly, what is settled and what is stuck?',
          lead: [
            'A missing posting is not automatically an error. A rejected duplicate or a fully credited invoice can be closed from a business point of view. An open case may be in regular processing or genuinely stuck.',
          ],
          table: {
            caption: 'Invoice status at the cut-off date of 31 December 2025',
            head: ['Observation', 'Count', 'Base'],
            rows: [
              ['Posted invoices', '1,691', '93.9% of all incoming invoices'],
              ['Posted touchless', '1,183', '70.0% of posted invoices'],
              ['Settled without posting', '51', '2.8% of all incoming invoices'],
              ['Stuck cases in the Minerva report', '50', '2.8% of all incoming invoices'],
              ['Of which: query without answer', '23', 'Subset of the 50'],
              ['Of which: payment block still active', '27', 'Subset of the 50'],
            ],
          },
          notes: [
            'Touchless here means: posted without OCR correction, query, payment block or change of account assignment after approval. Manual assignment and approval are still possible under this definition, so the figure does not necessarily mean fully automated processing.',
            'The 50 stuck cases refer to open queries and payment blocks in the Minerva evaluation; open disputes are not included. The status rows do not form a complete, disjoint breakdown of all incoming invoices.',
          ],
          text: [
            'In the process graph, deviations show up as distinct patterns: 86 invoices with a query, 77 with a repeated factual check, 34 paid before approval and 23 payment blocks still active although their reason has been resolved. These patterns are starting points for the deeper analysis.',
          ],
          images: [
            {
              ...IMG.i2pTouchlessStatus,
              alt: 'Minerva evaluation of invoice status: 1,183 touchless invoices (69.96% of 1,691 posted invoices); 51 invoices settled without posting and payment (2.83% of 1,800), of which 39 rejected with the supplier informed, 6 full credit notes and 6 rejected in level 1 approval; 50 blocked invoices (2.78%), of which 23 queries without answer, 23 active payment blocks although the block reason has been resolved and 4 payment blocks whose reason has not been resolved yet; recommendation to check the 23 cases with a resolved block reason first',
              caption:
                'Minerva distinguishes invoices posted touchless, settled cases and stuck invoices, each with its own base.',
            },
            {
              ...IMG.i2pStructureErrors,
              alt: 'Process graph in the three phases receipt and assignment, verification and approval, and posting, payment and recharging, with marked patterns: PDF and e-invoice as receipt channels, 86 invoices with a query (frequently without VIN), 77 invoices checked factually twice, 34 invoices paid before approval, account assignment changed after approval, missing recharges of cost shares and 23 payment blocks whose reason has been resolved',
              caption:
                'Additional steps, repetitions, wrong sequences and blocked handovers become visible as process patterns of their own.',
            },
          ],
        },

        findingsHeading: 'Four findings along the process',
        findingsLead:
          'Four typical management questions lead from conspicuous KPIs to concrete process relationships. Each analysis shows what isolated reporting misses, how Noreja connects the relevant objects and events, and where a measure can take effect.',
        findings: [
          {
            area: 'Cash discount',
            title: 'The biggest time gap arises after approval',
            metric: '€4,854',
            metricLabel: 'cash discount loss classified as avoidable in the demo dataset – 167 of 893 discount-eligible invoices paid without discount',
            text: [
              'Of 893 invoices eligible for a cash discount, 167 are paid without the discount. The obvious assumption: verification takes too long.',
              'Looking at approval and payment separately paints a different picture: up to the last approval, cycle times differ by only 18 hours; after that, invoices that miss the discount wait almost 15 days longer.',
            ],
            table: [
              {
                caption: 'Cash discount use in the 2025 demo year',
                head: ['Metric', 'Result'],
                rows: [
                  ['Invoices eligible for a cash discount', '893'],
                  ['Without cash discount', '167 (18.7%)'],
                  ['Cash discount not taken', '€5,466'],
                  ['Deliberately accepted loss due to the monthly run', '€612'],
                  ['Classified as avoidable', '€4,854'],
                ],
              },
              {
                caption: 'Average duration per invoice: discount missed (167) versus discount taken (726)',
                head: ['Segment', 'Discount missed', 'Discount taken', 'Difference'],
                rows: [
                  ['Receipt → first approval', '4 d 13 h', '3 d 21 h', '16 h'],
                  ['Receipt → last approval', '4 d 17 h', '3 d 23 h', '18 h'],
                  ['Last approval → payment', '21 d 7 h', '6 d 11 h', '14 d 20 h'],
                  ['Receipt → payment', '25 d 23 h', '10 d 10 h', '15 d 14 h'],
                ],
              },
            ],
            shift: {
              from: 'How do we speed up invoice verification?',
              to: 'What are already approved invoices that miss their cash discount waiting for?',
            },
            image: {
              ...IMG.i2pCashDiscount,
              alt: 'Minerva table on lost cash discounts: invoice receipt to first approval 4 days 13 hours with the discount lost (167 invoices) versus 3 days 21 hours with the discount taken (726 invoices), to the last approval 4 days 17 hours versus 3 days 23 hours, last approval to payment 21 days 7 hours versus 6 days 11 hours (14 days 20 hours longer), invoice receipt to payment 25 days 23 hours versus 10 days 10 hours (15 days 14 hours longer)',
              caption:
                'Discount missed or taken: the biggest difference in duration lies between the last approval and payment.',
            },
            deepDive: {
              title: 'Cause picture: the block reason is resolved, the block stays',
              text: [
                'In the damage team, an average of 8.7 days pass between resolving the block reason and lifting the payment block; in the other teams it is 0.7 to 1.1 days. All 48 discount-eligible cases of the damage team processor group miss the cash discount.',
                'A single case makes the connection traceable: an invoice for €10,000 with a €200 discount arrives on 26 January. The block reason is resolved on 2 February. Two payment runs would have been possible before the discount deadline on 9 February. The block, however, is only lifted on 10 February.',
                'A pure cycle time comparison would tempt you to speed up verification even further. Noreja links approval, posting, block reason, block release, discount deadline and payment run. This makes it possible to tell a block that is still needed from one that has been left lying, and to trace the missed payment date in the individual case.',
              ],
            },
            note: {
              title: 'From cause picture to measure',
              text: 'The targeted lever is to lift the payment block promptly once its reason has been documented as resolved. The effect can be measured by the idle time after the block reason is resolved, per team, and by the share of cash discounts taken in time.',
            },
          },
          {
            area: 'Duplicates',
            title: 'The check works – but the invoice perspective has limits',
            metric: '15',
            metricLabel: 'duplicate payments totalling €16,773 gross – only visible by linking invoices for the same vehicle',
            text: [
              'The existing duplicate check stops 22 suspicious invoices with a gross value of €24,081. They include 18 exact duplicates, one service duplicate and three suspected cases without a matching first invoice. So not every rejected invoice is a confirmed double billing.',
              'A comparison by vehicle and service uncovers further cases: a repair shop can bill the same service again under a different invoice number or through another invoice channel.',
              'To do this, the analysis switches perspective: the case is no longer the individual invoice but the vehicle. Only then do invoices for the same service on the same vehicle become visible together – and duplicate payments become detectable. Minerva examines all 300 vehicles. The criteria are the same service, the same net amount and service dates within three days; the earlier invoice must not have been rejected and a payment must be documented for the later one. Only the invoice received later is counted; fuel card collective invoices and vehicle purchases are excluded.',
            ],
            table: {
              caption: 'Existing duplicate check and vehicle comparison',
              head: ['Result', 'Count', 'Gross amount'],
              rows: [
                ['Suspected duplicates stopped', '22', '€24,081'],
                ['Invoices identified as paid twice', '15', '€16,773'],
              ],
            },
            shift: {
              from: 'Do two invoices have the same number?',
              to: 'Was the same service for the same vehicle billed and paid more than once, even if the invoice number differs?',
            },
            image: {
              ...IMG.i2pDuplicateInvoice,
              alt: 'Process graph of the invoice perspective, filtered on the rejection reasons “invoice already recorded” and “service already billed”: 22 invoices run through vehicle and contract assignment and the formal, factual and commercial check to “invoice rejected” and “supplier informed”; detail panel with gross amounts (sum €24,080.92, average €1,094.59) and invoice types; next to it the Minerva evaluation of all rejections by check step and documented reason',
              caption: 'Invoice perspective: the existing check stops 22 suspected duplicates totalling €24,081 gross.',
            },
            extraImages: [
              {
                ...IMG.i2pDuplicateRejections,
                alt: 'Minerva table “Invoice rejections: reasons, suppliers and gross amounts”: 21 invoices with the reason “invoice already recorded” totalling €21,594.41 gross from eleven suppliers, including two repair shops with five documents each, and one invoice with the reason “service already billed” for €2,486.51; total 22 invoices for €24,080.92',
                caption:
                  'The stopped suspected cases by supplier: 21 invoices rejected as “already recorded”, one as “service already billed” – not every one of them is a confirmed double billing.',
              },
            ],
            deepDive: {
              title: 'Single case: the same brakes, paid twice',
              text: [
                'For vehicle 135, a brake repair is first billed as an XRechnung e-invoice (RE-4711) and later under a new number (RE-4890) as a PDF. Both invoices of €380 net each are paid. The second document lacks licence plate and VIN; the manual assignment also leads to the wrong leasing contract.',
                '79% of the duplicates identified in the demo dataset come from suppliers that use both invoice channels. That points to a cross-channel risk; it does not prove that the receipt channel alone causes the duplicate payment.',
                'The existing check recognises matches of individual invoice attributes. Noreja extends this view with the business relationships between invoice, vehicle, service and contract. This lets Minerva identify possible service duplicates even under a new invoice number and compare the original invoice with the later one.',
              ],
              images: [
                {
                  ...IMG.i2pDuplicateSingleCase,
                  alt: 'Minerva comparison of two invoices from the same supplier for the vehicle with licence plate K-UR 2977: original RE-4711 and the invoice paid twice, RE-4890, for “brakes replaced”, service dates 3 and 4 May 2025, received on 22 May 2025 as XRechnung and on 15 June 2025 as PDF, each €380.00 net or €452.20 gross, both posted and paid on 20 June and 11 July 2025',
                  caption: 'Two invoice numbers and two receipt channels concern the same brake repair on vehicle 135.',
                },
              ],
            },
            note: {
              title: 'From cause picture to measure',
              text: 'The lever is a cross-channel duplicate check that takes vehicle and service into account. After implementation, the measure is how many actual duplicates are caught before payment and whether legitimate invoices are still processed without unnecessary delay.',
            },
          },
          {
            area: 'Recharging',
            title: 'The invoice is paid. The cost share is still missing.',
            metric: '8.8%',
            metricLabel: 'of the cost shares due for recharging without a trigger – 137 of 1,564 shares worth €103,999',
            text: [
              'A leasing company first pays certain services itself and then recharges the corresponding contract share to the customer, insurer or warranty provider. Whether this trigger happens is not visible from a pure accounts payable perspective. Of 110 invoices with a missing trigger, 107 had already been paid at the cut-off date. From the accounts payable point of view the case could look successful even though a financial claim remained open in the follow-up process.',
              'In the demo dataset, a total of 1,480 recharges worth €967,008 were triggered. Triggered does not automatically mean that the amount has been received. At the cut-off date, 1,564 cost shares were due according to the stored demo deadlines. For 137 of them, the trigger is missing.',
              'In addition, the analysis identifies €11,503 due to a wrong cost bearer assignment. This results in a total of around €115,502 that was not recharged correctly. Whether these amounts can still be collected has to be checked separately.',
            ],
            table: {
              caption: 'Cost shares due at the cut-off date of 31 December 2025 by cost bearer',
              head: ['Cost bearer', 'Shares due', 'Without trigger', 'Open amount'],
              rows: [
                ['Customer', '1,261', '102', '€39,290.62'],
                ['Insurer', '273', '32', '€61,699.09'],
                ['Warranty', '30', '3', '€3,009.19'],
                ['Total', '1,564', '137', '€103,998.90'],
              ],
            },
            shift: {
              from: 'Are all supplier invoices paid?',
              to: 'Which cost shares that are due have not been triggered yet or were assigned to the wrong cost bearer?',
            },
            image: {
              ...IMG.i2pRechargeTriggered,
              alt: 'Minerva table: in the unfiltered perspective, 1,480 recharges worth €967,008.11 were triggered – 1,193 to customers (€463,557.83), 258 to insurers (€471,975.48) and 29 to warranty providers (€31,474.80)',
              caption:
                'Triggered recharges by cost bearer: 1,480 triggers worth €967,008 – triggered does not yet mean received.',
            },
            extraImages: [
              {
                ...IMG.i2pRechargeOpen,
                alt: 'Minerva table on cost shares due up to and including 31 December 2025: the recharge was triggered for 1,427 of 1,564 shares (91.24%); open are 102 customer shares (€39,290.62), 32 insurer shares (€61,699.09) and 3 warranty shares (€3,009.19), together 137 shares worth €103,998.90',
                caption:
                  'Shares due but not triggered: 137 open cost shares worth €103,999 – the largest amount falls on insurer shares.',
              },
            ],
            deepDive: {
              title: 'Cause picture: manual assignment as a risk signal',
              text: [
                'With manual assignment, the recharge trigger is missing in 35.4% of the cases examined, with automatic assignment in 6.7% – more than five times as often. The comparison draws attention to the interface between vehicle/contract assignment and recharging. Which specific work steps cause the missing trigger has to be clarified further using the individual cases and, where relevant, different contract and invoice types.',
                'Noreja connects the invoice with item, contract, cost share, cost bearer and the recharge event. Every share keeps its own due date and is counted only once. Minerva can therefore break down the missing triggers by cost bearer, separate shares that are not yet due and examine the assignment type as a possible influencing factor.',
              ],
            },
            note: {
              title: 'From cause picture to measure',
              text: 'The targeted lever is a controlled mandatory trigger for cost shares subject to recharging when the assignment was manual. This secures the handover instead of slowing down all invoices. Effect criteria are the on-time trigger rate per assignment type, the correct cost bearer assignment and the overdue open volume.',
            },
          },
          {
            area: 'Four-eyes principle',
            title: '100% approved does not mean 100% compliant',
            metric: '5',
            metricLabel: 'invoices of €5,000 net or more without the required second approval – four of them already paid',
            text: [
              'The formal approval rate of posted invoices is 100%. Nevertheless, five invoices of €5,000 net or more lack the required second approval. Four of these invoices have already been paid.',
              'For another four invoices totalling €119,579 net, the second approval is documented – but only two to three days after payment.',
            ],
            table: {
              caption: 'Control patterns around the €5,000 net approval threshold',
              head: ['Control pattern', 'Conspicuous cases', 'Business assessment'],
              text: true,
              rows: [
                ['Second approval missing', '5 invoices', 'Intended control not documented'],
                ['Payment before second approval', '4 invoices', 'Control in the wrong order'],
                ['Possible splitting of invoices', '6 invoice pairs', 'Review candidates, no proof of deliberate circumvention'],
              ],
            },
            shift: {
              from: 'Was an invoice approved?',
              to: 'Which invoices of €5,000 net or more lack the second approval – and which were paid before it was given?',
            },
            image: {
              ...IMG.i2pSecondApprovalMissing,
              alt: 'Noreja Analyzer with the filters net amount of at least €5,000, “invoice posted” and not “second approval”: process graph of five posted invoices through formal, factual and commercial check, parking and level 1 approval to posting, with the second approval greyed out; Minerva answer: for all five invoices between €5,210 and €47,848 net the first approval is documented, the required second approval is missing, and in four cases a payment is documented as well',
              caption: 'Five posted invoices of €5,000 net or more lack the required second approval.',
            },
            extraImages: [
              {
                ...IMG.i2pSecondApprovalLate,
                alt: 'Process graph of the 153 invoices with a second approval, with violation patterns for wrong order and omissions switched on: edges drawn in red between level 1 approval, second approval, posting, payment and recharge mark transitions against the intended approval sequence',
                caption: 'Sequence errors in the process graph: red edges show transitions against the intended approval sequence.',
              },
              {
                ...IMG.i2pSecondApprovalLateDetail,
                alt: 'Minerva table: for four invoices the second approval was only recorded after payment – payments on 3 February, 17 March, 15 April and 4 December 2025, the second approval two to three days later in each case; together €119,579.00 net or €142,299.01 gross',
                caption:
                  'Four invoices totalling €119,579 net were paid before the required second approval was documented.',
              },
            ],
            deepDive: {
              title: 'The approval threshold does not end at the single invoice',
              text: [
                'Six pairs of invoices each concern the same vehicle, the same supplier and the same calendar month. Each document is below €5,000 net on its own; together they reach or exceed the threshold. None of the twelve documents has a second approval. One pair resembles a possible double billing; five pairs are classified as possible splitting constellations.',
                'Example: for vehicle 216, two invoices for €4,338.24 and €2,841.71 are issued on 26 and 27 June. Together they come to €7,179.95 net. Whether both documents concern a single service has to be checked by the business. A pattern of this kind is a review task, not proof of fraud or deliberate circumvention of rules.',
                'In the process graph, Noreja distinguishes between a missing approval and an approval in the wrong order. The vehicle perspective also makes several related invoices reviewable together. This lets Minerva examine both compliance with the approval rule per invoice and review patterns across cases. Why a control was bypassed organisationally or recorded late has to be clarified separately.',
              ],
              images: [
                {
                  ...IMG.i2pSplittingCandidates,
                  alt: 'Process graph of the six selected vehicle cases and Minerva table with six invoice groups worth reviewing: two invoices each from the same supplier for the same vehicle in the same calendar month, each below €5,000 net, together between €5,459.50 and €8,843.72 net, mostly with consecutive invoice numbers and the note “repair part 2”; one group with the same service and the same amount as a possible double billing; no second approval is documented for any of the twelve documents',
                  caption: 'Six conspicuous invoice pairs for the same vehicle are review candidates, not proof of invoice splitting.',
                },
              ],
            },
            note: {
              title: 'From cause picture to measure',
              text: 'The targeted lever is monitoring the required approval sequence and a business review of conspicuous invoice pairs. The measure is whether required second approvals are in place before payment and how the review candidates are finally classified.',
            },
          },
        ],

        levers: {
          heading: 'Where the biggest financial levers lie',
          lead:
            'The demo shows that financial anomalies remain even with 70% touchless processing. The amounts identified add up to the following order of magnitude.',
          columns: ['Area', 'Classification', 'Possible lever', 'Amount'],
          rows: [
            {
              area: 'Recharging',
              statement: 'Missing on-time trigger and wrong cost bearer',
              lever: 'Mandatory trigger for manual assignment',
              value: '€115,502',
            },
            {
              area: 'Duplicate payments',
              statement: 'Gross amount of the later invoices',
              lever: 'Duplicate check by vehicle and service',
              value: '€16,773',
            },
            {
              area: 'Cash discount',
              statement: 'Loss classified as avoidable',
              lever: 'Lift the payment block promptly once its reason is resolved',
              value: '€4,854',
            },
            {
              area: 'Total',
              statement: 'Aggregated financial potential in the synthetic dataset',
              lever: '–',
              value: '€137,129',
            },
          ],
          note: 'The total combines different kinds of amounts and is neither a saving already realised nor an audited net loss calculation. Approval and splitting risk volumes are not added. A consistent economic valuation, recoverability and possible overlaps have to be checked before transferring the figures to real data.',
        },

        aiContext: {
          heading: 'Causes outside the single invoice',
          lead: 'Not every cause can be found in the isolated process history of an invoice.',
          blocks: [
            {
              title: 'Shared resources and payment rhythms',
              text: [
                'In the demo year, 114 payment runs connect several invoices. Repair shops are paid on Tuesdays and Fridays, other suppliers mostly in the monthly run; on top come individual payments and direct debits.',
              ],
              quote: 'How the payment run is organised affects whether an invoice that is already approved can meet its cash discount deadline.',
            },
            {
              title: 'Relationships across systems and cases',
              text: [
                'The vehicle perspective connects different invoices for the same service. The contract perspective connects invoice, cost share and recharge.',
                'The knowledge graph keeps these relationships, so Minerva can examine the business question using the objects and events that are relevant to it.',
              ],
              quote: 'Depending on the business question, the same data gives a different view of the cause – and of the right lever.',
            },
          ],
          image: {
            ...IMG.i2pCrossCase,
            alt: 'Process perspective with the dialog “Select case ID columns” open on the activity “vehicle and contract assigned”: of the key columns assignment_id, contract_id, vehicle_id and version, vehicle_id is selected, so events with the same vehicle ID are grouped into one case',
            caption:
              'Switching perspective via the case key: with the vehicle ID as the case, all invoices for a vehicle are connected – invoices can likewise be connected via contract or a shared payment run.',
          },
        },

        measures: {
          heading: 'From finding to prioritised measure',
          lead:
            'The Impact Board links the findings with possible measures. Impact, effort and uncertainty are assessed before the business department decides. The example classification shows three quick wins and two strategic initiatives.',
          tableHeading: 'Example classification of the findings',
          quadrants: [
            { name: 'Quick wins', text: 'High impact, comparatively low effort' },
            { name: 'Strategic', text: 'High impact, higher effort' },
            { name: 'Low priority', text: 'Lower impact at low effort' },
            { name: 'Postpone', text: 'Lower impact at higher effort' },
          ],
          costCategories: [
            'Cash discount use',
            'Duplicate payment risk',
            'Completeness of recharging',
            'Control effectiveness',
            'Waiting time and processing effort',
          ],
          items: [
            {
              finding: 'F-1 · Cash discount (quick win)',
              measure: 'Lift the block promptly once its reason is resolved',
              benefit: 'Fewer avoidable cash discount losses',
            },
            {
              finding: 'F-2 · Duplicates (quick win)',
              measure: 'Compare invoices by vehicle and service',
              benefit: 'More duplicates caught, fewer duplicate payments',
            },
            {
              finding: 'F-4 · Four-eyes principle (quick win)',
              measure: 'Monitor the approval sequence and review conspicuous invoice pairs',
              benefit: 'More effective controls',
            },
            {
              finding: 'F-3 · Recharging (strategic)',
              measure: 'Ensure a mandatory trigger for manual assignment',
              benefit: 'Fewer missing or wrong recharges',
            },
            {
              finding: 'F-5 · Process (strategic)',
              measure: 'Follow up stuck cases in a targeted way',
              benefit: 'Fewer blockages going unnoticed',
            },
          ],
          image: {
            ...IMG.i2pImpactBoard,
            alt: 'Noreja Impact Board with the impact/effort matrix of the five invoice-to-payment findings: F-1 cash discount (EUR 4,854 avoidable), F-2 duplicates (15 paid twice) and F-4 four-eyes principle (5 without second approval) in the quick wins quadrant, F-3 recharging (EUR 115,502 open) and F-5 process (50 invoices stuck) in the strategic quadrant',
            caption:
              'Example impact matrix: cash discount, duplicates and the four-eyes principle as quick wins; recharging and stuck invoices as strategic initiatives.',
          },
          note: 'The classification follows the example impact matrix and is not an impact of measures that has already been measured.',
        },

        loop: {
          heading: 'The loop: Insight → Action → Impact → Feedback',
          lead:
            'Whether a measure works is not shown by introducing it, but by analysing the actual process execution again – using the same process data.',
          steps: [
            {
              step: 'Insight',
              text: 'In the damage team, the payment block is left lying after its reason is resolved (F-1). With manual assignment, the recharge trigger is missing more than five times as often (F-3).',
            },
            {
              step: 'Action',
              text: 'Lift the block promptly once its reason is resolved, ensure a mandatory trigger for manual assignment and check for duplicates by vehicle and service.',
            },
            {
              step: 'Impact',
              text: 'The goal is to take cash discounts, avoid duplicate payments and recharge the customer shares that are due.',
            },
            {
              step: 'Feedback',
              text: 'Measure block duration after the reason is resolved per team, trigger rate per assignment type and duplicates per invoice channel using the same process data. Compare target and actual impact.',
            },
          ],
          questions: [
            'Does the time from resolving the block reason to lifting the block go down?',
            'Are more invoices that are actually discount-eligible paid within their deadline?',
            'Are service duplicates caught without blocking legitimate invoices unnecessarily?',
            'Are cost shares that are due triggered completely and on time?',
            'Are required second approvals in place before payment?',
            'Does processing stay efficient without removing controls that are needed?',
          ],
        },

        principlesHeading: 'Four principles for the analysis',
        principles: [
          {
            title: 'Keep business objects at their granularity',
            text: 'Invoice, vehicle, contract, posting, payment, payment run and cost share stay connected with their relationships.',
          },
          {
            title: 'Choose the perspective by business question',
            text: 'Duplicates can be examined at the vehicle, cash discount losses at payment blocks and missing recharges at the individual cost share.',
          },
          {
            title: 'Test explanations against process data',
            text: 'A long overall cycle time or a good approval rate is not enough. Segments, business prerequisites and comparison groups make the difference between symptom and plausible cause visible.',
          },
          {
            title: 'Translate insights into measurable measures',
            text: 'Whether an initiative works is not shown by introducing it, but by analysing the actual process execution again.',
          },
        ],

        faq: [
          {
            question: 'What is invoice-to-payment?',
            answer:
              'The process runs from invoice receipt through assignment, verification, approval and posting to payment. In leasing, the allocation and recharging of contract-dependent cost shares are also part of the end-to-end view.',
          },
          {
            question: 'How does invoice-to-payment differ from purchase-to-pay?',
            answer:
              'Purchase-to-pay typically also covers upstream procurement, from requirement and purchase order to goods receipt and payment. Invoice-to-payment starts with the incoming invoice and focuses on processing it correctly and economically.',
          },
          {
            question: 'Why is a high touchless rate not enough?',
            answer:
              'The rate measures a defined processing path. It does not automatically show whether all approval rules were followed, duplicates prevented, cash discount deadlines met and cost shares recharged.',
          },
          {
            question: 'How does process intelligence help against duplicate payments?',
            answer:
              'It enables the switch in perspective from the single invoice to the vehicle and its service history. This makes it possible to detect possible double billing even when the invoice numbers differ.',
          },
          {
            question: 'Why is the cash discount lost despite fast approval?',
            answer:
              'Between approval and payment, payment blocks or payment rhythms can add waiting time. The individual process transitions have to be looked at separately.',
          },
          {
            question: 'What is a missing recharge?',
            answer:
              'A third-party cost share was determined to be subject to recharging, but the required follow-up process was not triggered on time or was assigned to the wrong cost bearer.',
          },
          {
            question: 'Does invoice splitting automatically mean a rule violation?',
            answer:
              'No. Several invoices for the same vehicle can be justified. A conspicuous pair is a review candidate whose service reference and approval rules have to be clarified.',
          },
          {
            question: 'Do the figures come from a real customer project?',
            answer:
              'No. The data and names are synthetic and illustrate the approach. The actual effect of measures can only be determined with the respective company data.',
          },
        ],

        caseHeading: 'The full case description',
        caseText:
          'The detailed analysis with event knowledge graph, process perspectives, Minerva evaluations and improvement initiatives in the Noreja Help Center (in German).',
        caseCta: 'Read the case in the Help Center',
      },
    },
  },
];

export function getEndToEndProcessById(id: string): EndToEndProcess | undefined {
  return endToEndProcesses.find((process) => process.id === id.toLowerCase());
}
