export interface ScanReport {

  url: {
    domain: string;
    normalized_url: string;
  };

  security: {
    score: number;
    grade: string;
    risk: string;
    breakdown: string[];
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