import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuoteEstimate, AUTHORIZED_TARIFFS } from './pricing';
import { recommendServices } from './recommender';

test('Authorized tariffs match exact specification MXN table', () => {
  assert.equal(AUTHORIZED_TARIFFS.informative_web.basePriceMxn, 15900);
  assert.equal(AUTHORIZED_TARIFFS.ecommerce.basePriceMxn, 30800);
  assert.equal(AUTHORIZED_TARIFFS.web_maintenance.basePriceMxn, 3800);
  assert.equal(AUTHORIZED_TARIFFS.sales_funnels.basePriceMxn, 18900);
  assert.equal(AUTHORIZED_TARIFFS.digital_marketing.basePriceMxn, 9900);
  assert.equal(AUTHORIZED_TARIFFS.google_ads_setup.basePriceMxn, 8000);
  assert.equal(AUTHORIZED_TARIFFS.google_ads_management.basePriceMxn, 6000);
  assert.equal(AUTHORIZED_TARIFFS.strategic_diagnostic.basePriceMxn, 2900);
  assert.equal(AUTHORIZED_TARIFFS.corporate_training.basePriceMxn, 8900);
  assert.equal(AUTHORIZED_TARIFFS.team_integration.basePriceMxn, 15900);
  assert.equal(AUTHORIZED_TARIFFS.events_networking.basePriceMxn, null);
  assert.equal(AUTHORIZED_TARIFFS.traditional_marketing.basePriceMxn, null);
});

test('Ecommerce + optional web maintenance computes exact sum and optional VAT', () => {
  const noVat = calculateQuoteEstimate({
    primaryService: 'web-ecommerce',
    answers: { siteType: 'ecommerce', needsMaintenance: true },
    taxConfig: { applyVat: false, vatRate: 0.16 },
  });
  assert.equal(noVat.baseSubtotalMxn, 34600);
  assert.equal(noVat.vatAmountMxn, null);
  assert.equal(noVat.totalWithVatMxn, 34600);

  const withVat = calculateQuoteEstimate({
    primaryService: 'web-ecommerce',
    answers: { siteType: 'ecommerce', needsMaintenance: true },
    taxConfig: { applyVat: true, vatRate: 0.16 },
  });
  assert.equal(withVat.baseSubtotalMxn, 34600);
  assert.equal(withVat.vatAmountMxn, 5536);
  assert.equal(withVat.totalWithVatMxn, 40136);
});

test('Events and Traditional Marketing never invent automatic prices', () => {
  const eventsEst = calculateQuoteEstimate({
    primaryService: 'events-networking',
    answers: { attendance: '200+', declaredBudget: '150000' },
  });
  assert.equal(eventsEst.isCustomQuoteOnly, true);
  assert.equal(eventsEst.baseSubtotalMxn, null);
  assert.equal(eventsEst.totalWithVatMxn, null);

  const tradEst = calculateQuoteEstimate({
    primaryService: 'traditional-marketing',
    answers: { media: ['radio', 'ooh'] },
  });
  assert.equal(tradEst.isCustomQuoteOnly, true);
  assert.equal(tradEst.baseSubtotalMxn, null);
});

test('Digital Marketing + Google Ads avoids double-charging standalone management fee', () => {
  const combined = calculateQuoteEstimate({
    primaryService: 'digital-marketing',
    answers: { platforms: ['meta_ads', 'google_ads'] },
  });
  assert.equal(combined.baseSubtotalMxn, 17900); // 9900 + 8000 setup (NOT +6000)
  assert.ok(combined.overlapNoteEs);

  const googleOnly = calculateQuoteEstimate({
    primaryService: 'digital-marketing',
    answers: { platforms: ['google_ads'] },
  });
  assert.equal(googleOnly.baseSubtotalMxn, 14000); // 8000 setup + 6000 monthly
});

test('Corporate training base tariff applies strictly to 1-4 people and 4 hours', () => {
  const standard = calculateQuoteEstimate({
    primaryService: 'training-teams',
    answers: { trainingType: 'corporate_training', participants: '1-4', trainingHours: '4h' },
  });
  assert.equal(standard.baseSubtotalMxn, 8900);
  assert.equal(standard.isCustomQuoteOnly, false);

  const largeGroup = calculateQuoteEstimate({
    primaryService: 'training-teams',
    answers: { trainingType: 'corporate_training', participants: '5-10', trainingHours: '4h' },
  });
  assert.equal(largeGroup.isCustomQuoteOnly, true);
  assert.equal(largeGroup.baseSubtotalMxn, null);
});

test('Declared prospect budget never inflates estimate', () => {
  const lowBudget = calculateQuoteEstimate({
    primaryService: 'sales-funnels',
    answers: { declaredBudget: '20000' },
  });
  const highBudget = calculateQuoteEstimate({
    primaryService: 'sales-funnels',
    answers: { declaredBudget: '500000' },
  });
  assert.equal(lowBudget.baseSubtotalMxn, 18900);
  assert.equal(highBudget.baseSubtotalMxn, 18900);
});

test('Mango recommender guides leads-without-closing to Sales Funnels', () => {
  const rec = recommendServices(['leads_no_close']);
  assert.ok(rec);
  assert.equal(rec.primaryService, 'sales-funnels');
});
