export const securityModules = {
  "SSL / TLS": {
    description:
      "SSL/TLS encrypts communication between a user's browser and your website. It prevents attackers from intercepting sensitive information while data is being transmitted.",

    importance: [
      "Protects usernames and passwords.",
      "Secures payment information.",
      "Prevents Man-in-the-Middle attacks.",
      "Improves visitor trust.",
      "Required by modern browsers."
    ],

    recommendation:
      "Always use a valid SSL certificate, enable TLS 1.2 or TLS 1.3, and renew certificates before they expire."
  },

  "DNS Intelligence": {
    description:
      "DNS converts a website name into an IP address so visitors can reach your server.",

    importance: [
      "Detects DNS misconfigurations.",
      "Checks DNS security.",
      "Helps identify hijacking risks.",
      "Improves availability."
    ],

    recommendation:
      "Use secure DNS records, DNSSEC where possible, and keep DNS configurations up to date."
  },

  "Security Headers": {
    description:
      "HTTP Security Headers tell browsers how to securely interact with your website.",

    importance: [
      "Protects against XSS attacks.",
      "Protects against Clickjacking.",
      "Enforces HTTPS.",
      "Reduces browser-based attacks."
    ],

    recommendation:
      "Implement Content-Security-Policy, HSTS, X-Frame-Options and other recommended headers."
  },

  "HTTP Intelligence": {
    description:
      "Analyzes how your web server responds to HTTP requests and identifies insecure configurations.",

    importance: [
      "Detects insecure HTTP behaviour.",
      "Checks redirect configuration.",
      "Identifies exposed server information.",
      "Improves web security."
    ],

    recommendation:
      "Disable unnecessary server headers and enforce HTTPS redirects."
  },

  "Domain (WHOIS)": {
    description:
      "WHOIS information provides details about domain ownership, registration and expiration.",

    importance: [
      "Checks domain expiration.",
      "Identifies registration issues.",
      "Verifies ownership information.",
      "Helps assess domain trust."
    ],

    recommendation:
      "Renew domains early and keep registration information accurate."
  },

  "Network Ports": {
    description:
      "Open network ports expose services running on your server to the internet.",

    importance: [
      "Detects unnecessary open ports.",
      "Reduces attack surface.",
      "Identifies risky services.",
      "Improves network security."
    ],

    recommendation:
      "Close unused ports and expose only services that are required."
  },

  Technologies: {
    description:
      "CyberInsight detects technologies running on your website such as frameworks, servers and programming languages.",

    importance: [
      "Identifies outdated software.",
      "Detects exposed technologies.",
      "Highlights vulnerable components.",
      "Improves maintenance planning."
    ],

    recommendation:
      "Keep all detected technologies updated with the latest security patches."
  }
};