import { createAppError, ERROR_CODES } from './errors.js';

/**
 * Normalizes and validates the API analysis payload.
 * Accepts common field aliases from the backend.
 */
export const normalizeAnalysisResult = (data) => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw createAppError(
      ERROR_CODES.API_INVALID_RESPONSE,
      'Server returned an invalid response.'
    );
  }

  // Support both wrapped { success, data } and raw response
  const result = data.data || data;
  if (data.success === false || !result || typeof result !== 'object' || Array.isArray(result)) {
    throw createAppError(ERROR_CODES.API_INVALID_RESPONSE, 'Server returned an invalid analysis.');
  }

  const levels = { safe: 'Safe', low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' };
  const rawLevel = typeof result.riskLevel === 'string' ? result.riskLevel.trim().toLowerCase() : '';
  // The reported risk level is authoritative. Derive every visual from this same verdict.
  // Never interpret a missing or malformed analysis as an automatic Safe result.
  const riskLevel = levels[rawLevel] || (!rawLevel && typeof result.isSafe === 'boolean'
    ? result.isSafe ? 'Safe' : 'Medium'
    : null);
  if (!riskLevel) {
    throw createAppError(ERROR_CODES.API_INVALID_RESPONSE, 'Analysis did not include a valid safety verdict.');
  }
  const isSafe = riskLevel === 'Safe';

  return {
    isSafe,
    riskLevel,
    confidenceScore: Number(result.confidenceScore) || 0,
    attackType: result.attackType || 'Unknown',
    indicators: Array.isArray(result.indicators) ? result.indicators : [],
    explanation: result.explanation || '',
    recommendedActions: Array.isArray(result.recommendedActions) ? result.recommendedActions : [],
    affectedElements: Array.isArray(result.affectedElements) ? result.affectedElements : [],
    severityBreakdown: result.severityBreakdown || { urgency: 'None', dataRisk: 'None', financialRisk: 'None' },
    scenarioType: isSafe ? 'safe' : riskLevel === 'Critical' || riskLevel === 'High' ? 'danger' : 'warning',
    miraMessage: result.miraMessage || '',
    scannedAt: new Date().toISOString(),
  };
};
