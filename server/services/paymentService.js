// Provider-neutral seam: adapt a gateway here and call it from checkout/webhook routes.
exports.createPaymentIntent = async ({ amount, currency = 'USD', orderId }) => ({ provider: 'pending', status: 'pending', amount, currency, orderId, reference: null });
exports.verifyWebhook = async () => { throw new Error('Configure a payment provider adapter before enabling webhooks'); };
