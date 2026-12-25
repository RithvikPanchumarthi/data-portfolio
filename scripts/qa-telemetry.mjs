const TELEMETRY_HOST = /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|clarity\.ms|doubleclick\.net)$/i;

export async function stubTelemetry(page) {
  await page.setRequestInterception(true);
  page.on('request', (request) => {
    const { hostname } = new URL(request.url());
    return TELEMETRY_HOST.test(hostname) ? request.respond({ status: 204 }) : request.continue();
  });
}
