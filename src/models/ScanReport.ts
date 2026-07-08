export interface ScanReport {

  url: {
    domain: string;
    normalized_url: string;
  };

  security: {
    score: number;
    rating: string;
    risk: string;
    findings: string[];
    recommendations: string[];
  };

  ssl: any;

  dns: any;

  dns_intelligence: any;

  http_intelligence: any;

  domain: any;

  headers: any;

  port_intelligence: any;

  technology: any;

  tls_intelligence: any;
}