// Client-safe: the check page's client components import this, so it holds no server code.

/** Messages for the codes the scan API returns, shared by the server page and the form script. */
export const AGENT_CHECK_ERRORS: Record<string, string> = {
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.invalid_url
  invalid_url: "That doesn't look like a website address.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.address_blocked
  address_blocked: "That address points at a private network. Only public sites can be checked.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.dns_failed
  dns_failed: "We couldn't find that domain. Check the spelling.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.timeout
  timeout: "The site took longer than 10 seconds to answer.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.protocol_not_allowed
  protocol_not_allowed: "Only http and https addresses can be checked.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.port_not_allowed
  port_not_allowed: "Only sites on the standard ports, 80 and 443, can be checked.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.credentials_in_url
  credentials_in_url: "Remove the username and password from the address.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.response_too_large
  response_too_large: "The page is larger than 2 MB.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.too_many_redirects
  too_many_redirects: "The page redirects too many times.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.request_failed
  request_failed: "The site didn't accept the connection.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.not_html
  not_html: "That address doesn't serve a web page.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.page_error
  page_error: "The page answered with a server error.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.host_busy
  host_busy: "That site was checked a lot in the last few minutes. Try again shortly.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.rate_limited
  rate_limited: "You've run a lot of checks. Try again in a few minutes.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.body_too_large
  body_too_large: "Send only the website address.",
  // @uxid docs/src/lib/agents-check-messages::AGENT_CHECK_ERRORS.unavailable
  unavailable: "The agent-ready check is not available right now.",
};

export function agentCheckErrorMessage(code: string | undefined): string {
  return (code && AGENT_CHECK_ERRORS[code]) || "The check couldn't run. Try again in a moment.";
}

/** The check page for a site. Opening it with JavaScript runs the check for that address. */
export function agentCheckPath(url: string): string {
  return `/agents/check?url=${encodeURIComponent(url)}`;
}
