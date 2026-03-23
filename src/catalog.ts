import type { OTCService, ServiceCategory } from './types.js';

const API_UMN: OTCService['sections'] = [
  { name: 'User Guide', path: 'umn' },
  { name: 'API Reference', path: 'api-ref' },
];

const API_UMN_BP: OTCService['sections'] = [
  { name: 'User Guide', path: 'umn' },
  { name: 'API Reference', path: 'api-ref' },
  { name: 'Best Practices', path: 'best-practices' },
];

export const SERVICE_CATALOG: OTCService[] = [
  // ── Computing ──────────────────────────────────────────────────────────────
  {
    name: 'Auto Scaling',
    slug: 'auto-scaling',
    shortName: 'AS',
    category: 'Computing',
    description: 'Automatically adjusts compute resources based on load',
    sections: API_UMN_BP,
  },
  {
    name: 'Bare Metal Server',
    slug: 'bare-metal-server',
    shortName: 'BMS',
    category: 'Computing',
    description: 'Dedicated physical servers for high-performance workloads',
    sections: API_UMN,
  },
  {
    name: 'Dedicated Host',
    slug: 'dedicated-host',
    shortName: 'DeH',
    category: 'Computing',
    description: 'Physical hosts dedicated to a single tenant',
    sections: API_UMN,
  },
  {
    name: 'Elastic Cloud Server',
    slug: 'elastic-cloud-server',
    shortName: 'ECS',
    category: 'Computing',
    description: 'Scalable virtual machines in the cloud',
    sections: [
      { name: 'User Guide', path: 'umn' },
      { name: 'API Reference', path: 'api-ref' },
      { name: 'Developer Guide', path: 'dev-guide' },
      { name: 'Best Practices', path: 'best-practices' },
    ],
  },
  {
    name: 'FunctionGraph',
    slug: 'functiongraph',
    shortName: 'FunctionGraph',
    category: 'Computing',
    description: 'Serverless function execution service',
    sections: API_UMN_BP,
  },
  {
    name: 'Image Management Service',
    slug: 'image-management-service',
    shortName: 'IMS',
    category: 'Computing',
    description: 'Create, register and manage custom VM images',
    sections: API_UMN,
  },

  // ── Network ────────────────────────────────────────────────────────────────
  {
    name: 'Direct Connect',
    slug: 'direct-connect',
    shortName: 'DC',
    category: 'Network',
    description: 'Dedicated network connection between on-premises and OTC',
    sections: API_UMN,
  },
  {
    name: 'Domain Name Service',
    slug: 'domain-name-service',
    shortName: 'DNS',
    category: 'Network',
    description: 'Highly available and scalable DNS service',
    sections: API_UMN,
  },
  {
    name: 'Elastic IP',
    slug: 'elastic-ip',
    shortName: 'EIP',
    category: 'Network',
    description: 'Static public IP addresses for cloud resources',
    sections: API_UMN,
  },
  {
    name: 'Elastic Load Balancing',
    slug: 'elastic-load-balancing',
    shortName: 'ELB',
    category: 'Network',
    description: 'Distribute incoming traffic across multiple backend servers',
    sections: API_UMN_BP,
  },
  {
    name: 'Enterprise Router',
    slug: 'enterprise-router',
    shortName: 'ER',
    category: 'Network',
    description: 'Centralized routing for connecting multiple VPCs and on-premises networks',
    sections: API_UMN_BP,
  },
  {
    name: 'Enterprise Switch',
    slug: 'enterprise-switch',
    shortName: 'ESW',
    category: 'Network',
    description: 'Virtual switch for enterprise network management',
    sections: API_UMN,
  },
  {
    name: 'NAT Gateway',
    slug: 'nat-gateway',
    shortName: 'NAT',
    category: 'Network',
    description: 'Network address translation for private subnet internet access',
    sections: API_UMN_BP,
  },
  {
    name: 'Private Link Access Service',
    slug: 'private-link-access-service',
    shortName: 'PLAS',
    category: 'Network',
    description: 'Access OTC services privately without internet exposure',
    sections: API_UMN,
  },
  {
    name: 'Secure Mail Gateway',
    slug: 'secure-mail-gateway',
    shortName: 'SMG',
    category: 'Network',
    description: 'Cloud-based email security gateway',
    sections: API_UMN,
  },
  {
    name: 'Virtual Private Cloud',
    slug: 'virtual-private-cloud',
    shortName: 'VPC',
    category: 'Network',
    description: 'Isolated virtual network in the cloud',
    sections: API_UMN_BP,
  },
  {
    name: 'Virtual Private Network',
    slug: 'virtual-private-network',
    shortName: 'VPN',
    category: 'Network',
    description: 'Encrypted tunnel connecting on-premises to OTC VPC',
    sections: API_UMN,
  },
  {
    name: 'VPC Endpoint',
    slug: 'vpc-endpoint',
    shortName: 'VPCEP',
    category: 'Network',
    description: 'Private endpoints to access OTC services within a VPC',
    sections: API_UMN,
  },

  // ── Storage ────────────────────────────────────────────────────────────────
  {
    name: 'Cloud Backup and Recovery',
    slug: 'cloud-backup-recovery',
    shortName: 'CBR',
    category: 'Storage',
    description: 'Backup and restore cloud servers and disks',
    sections: API_UMN_BP,
  },
  {
    name: 'Cloud Server Backup Service',
    slug: 'cloud-server-backup-service',
    shortName: 'CSBS',
    category: 'Storage',
    description: 'Legacy backup service for cloud servers',
    sections: API_UMN,
  },
  {
    name: 'Elastic Volume Service',
    slug: 'elastic-volume-service',
    shortName: 'EVS',
    category: 'Storage',
    description: 'Scalable block storage volumes for cloud servers',
    sections: API_UMN_BP,
  },
  {
    name: 'Object Storage Service',
    slug: 'object-storage-service',
    shortName: 'OBS',
    category: 'Storage',
    description: 'Scalable object storage for unstructured data',
    sections: [
      { name: 'User Guide', path: 'umn' },
      { name: 'API Reference', path: 'api-ref' },
      { name: 'S3 API Reference', path: 's3api' },
      { name: 'Tool Guide (obsutil)', path: 'tool-guide-obsutil' },
      { name: 'Best Practices', path: 'best-practices' },
    ],
  },
  {
    name: 'Scalable File Service',
    slug: 'scalable-file-service',
    shortName: 'SFS',
    category: 'Storage',
    description: 'Shared NFS file storage for multiple cloud servers',
    sections: API_UMN_BP,
  },
  {
    name: 'Storage Disaster Recovery Service',
    slug: 'storage-disaster-recovery-service',
    shortName: 'SDRS',
    category: 'Storage',
    description: 'Host-level disaster recovery for cloud servers',
    sections: API_UMN,
  },
  {
    name: 'Volume Backup Service',
    slug: 'volume-backup-service',
    shortName: 'VBS',
    category: 'Storage',
    description: 'Legacy disk backup service',
    sections: API_UMN,
  },

  // ── Application ────────────────────────────────────────────────────────────
  {
    name: 'API Gateway',
    slug: 'api-gateway',
    shortName: 'APIG',
    category: 'Application',
    description: 'Create, publish and manage APIs at any scale',
    sections: API_UMN_BP,
  },
  {
    name: 'Application Operations Management',
    slug: 'application-operations-management',
    shortName: 'AOM',
    category: 'Application',
    description: 'Unified monitoring and O&M for applications and infrastructure',
    sections: API_UMN,
  },
  {
    name: 'Application Performance Management',
    slug: 'application-performance-management',
    shortName: 'APM',
    category: 'Application',
    description: 'End-to-end application performance monitoring and tracing',
    sections: API_UMN,
  },
  {
    name: 'Distributed Message Service for Kafka',
    slug: 'distributed-message-service-kafka',
    shortName: 'DMS',
    category: 'Application',
    description: 'Fully managed Apache Kafka message streaming service',
    sections: API_UMN_BP,
  },
  {
    name: 'Simple Message Notification',
    slug: 'simple-message-notification',
    shortName: 'SMN',
    category: 'Application',
    description: 'Pub/sub messaging and notifications service',
    sections: API_UMN,
  },

  // ── Data Analysis ──────────────────────────────────────────────────────────
  {
    name: 'Cloud Search Service',
    slug: 'cloud-search-service',
    shortName: 'CSS',
    category: 'Data Analysis',
    description: 'Fully managed Elasticsearch service for search and analytics',
    sections: API_UMN_BP,
  },
  {
    name: 'Data Lake Insight',
    slug: 'data-lake-insight',
    shortName: 'DLI',
    category: 'Data Analysis',
    description: 'Serverless big data analytics on data lakes',
    sections: API_UMN_BP,
  },
  {
    name: 'Data Warehouse Service',
    slug: 'data-warehouse-service',
    shortName: 'DWS',
    category: 'Data Analysis',
    description: 'Fully managed cloud data warehouse based on Gaussdb',
    sections: API_UMN_BP,
  },
  {
    name: 'DataArts Studio',
    slug: 'dataarts-studio',
    shortName: 'DataArts',
    category: 'Data Analysis',
    description: 'One-stop data development and governance platform',
    sections: API_UMN,
  },
  {
    name: 'MapReduce Service',
    slug: 'mapreduce-service',
    shortName: 'MRS',
    category: 'Data Analysis',
    description: 'Managed Hadoop ecosystem for big data processing',
    sections: API_UMN_BP,
  },
  {
    name: 'ModelArts',
    slug: 'modelarts',
    shortName: 'ModelArts',
    category: 'Data Analysis',
    description: 'End-to-end AI development platform for building and deploying models',
    sections: API_UMN,
  },
  {
    name: 'Optical Character Recognition',
    slug: 'optical-character-recognition',
    shortName: 'OCR',
    category: 'Data Analysis',
    description: 'Extract text from images and documents using AI',
    sections: API_UMN,
  },

  // ── Container ──────────────────────────────────────────────────────────────
  {
    name: 'Application Service Mesh',
    slug: 'application-service-mesh',
    shortName: 'ASM',
    category: 'Container',
    description: 'Service mesh for microservices traffic management and observability',
    sections: API_UMN,
  },
  {
    name: 'Cloud Container Engine',
    slug: 'cloud-container-engine',
    shortName: 'CCE',
    category: 'Container',
    description: 'Managed Kubernetes service for containerized applications',
    sections: API_UMN_BP,
  },
  {
    name: 'Cloud Container Instance',
    slug: 'cloud-container-instance',
    shortName: 'CCI',
    category: 'Container',
    description: 'Serverless container service without cluster management',
    sections: API_UMN,
  },
  {
    name: 'Software Repository for Container',
    slug: 'software-repository-container',
    shortName: 'SWR',
    category: 'Container',
    description: 'Private container image registry service',
    sections: API_UMN,
  },

  // ── Databases ──────────────────────────────────────────────────────────────
  {
    name: 'Data Replication Service',
    slug: 'data-replication-service',
    shortName: 'DRS',
    category: 'Databases',
    description: 'Migrate and synchronize databases in real time',
    sections: API_UMN_BP,
  },
  {
    name: 'Distributed Cache Service',
    slug: 'distributed-cache-service',
    shortName: 'DCS',
    category: 'Databases',
    description: 'Managed Redis and Memcached in-memory cache service',
    sections: API_UMN_BP,
  },
  {
    name: 'Distributed Database Middleware',
    slug: 'distributed-database-middleware',
    shortName: 'DDM',
    category: 'Databases',
    description: 'Horizontal sharding and read/write splitting for MySQL',
    sections: API_UMN,
  },
  {
    name: 'Document Database Service',
    slug: 'document-database-service',
    shortName: 'DDS',
    category: 'Databases',
    description: 'Managed MongoDB-compatible document database',
    sections: API_UMN_BP,
  },
  {
    name: 'GeminiDB',
    slug: 'geminidb',
    shortName: 'GeminiDB',
    category: 'Databases',
    description: 'Multi-model NoSQL database (Cassandra, HBase, InfluxDB, Redis)',
    sections: API_UMN,
  },
  {
    name: 'Relational Database Service',
    slug: 'relational-database-service',
    shortName: 'RDS',
    category: 'Databases',
    description: 'Managed MySQL, PostgreSQL and SQL Server database service',
    sections: API_UMN_BP,
  },
  {
    name: 'TaurusDB',
    slug: 'gaussdb-mysql',
    shortName: 'TaurusDB',
    category: 'Databases',
    description: 'High-performance MySQL-compatible cloud-native database',
    sections: API_UMN,
  },

  // ── Management ─────────────────────────────────────────────────────────────
  {
    name: 'Cloud Create',
    slug: 'cloud-create',
    shortName: 'CC',
    category: 'Management',
    description: 'Infrastructure automation and provisioning service',
    sections: API_UMN,
  },
  {
    name: 'Cloud Eye',
    slug: 'cloud-eye',
    shortName: 'CES',
    category: 'Management',
    description: 'Cloud resource monitoring, alerting and metrics service',
    sections: API_UMN,
  },
  {
    name: 'Cloud Trace Service',
    slug: 'cloud-trace-service',
    shortName: 'CTS',
    category: 'Management',
    description: 'Audit log of all operations performed on OTC resources',
    sections: API_UMN,
  },
  {
    name: 'Config',
    slug: 'config',
    shortName: 'Config',
    category: 'Management',
    description: 'Assess, audit and evaluate cloud resource configurations',
    sections: API_UMN,
  },
  {
    name: 'Enterprise Project Management Service',
    slug: 'enterprise-project-management-service',
    shortName: 'EPS',
    category: 'Management',
    description: 'Organize and manage cloud resources by project',
    sections: API_UMN,
  },
  {
    name: 'Log Tank Service',
    slug: 'log-tank-service',
    shortName: 'LTS',
    category: 'Management',
    description: 'Collect, store and analyze log data from cloud services',
    sections: API_UMN_BP,
  },
  {
    name: 'Resource Formation Service',
    slug: 'resource-formation-service',
    shortName: 'RFS',
    category: 'Management',
    description: 'Infrastructure-as-code using templates (Terraform-compatible)',
    sections: API_UMN,
  },
  {
    name: 'Tag Management Service',
    slug: 'tag-management-service',
    shortName: 'TMS',
    category: 'Management',
    description: 'Manage and query tags across all cloud resources',
    sections: API_UMN,
  },

  // ── Security ───────────────────────────────────────────────────────────────
  {
    name: 'Anti-DDoS',
    slug: 'anti-ddos',
    shortName: 'Anti-DDoS',
    category: 'Security',
    description: 'Protection against distributed denial-of-service attacks',
    sections: API_UMN,
  },
  {
    name: 'Cloud Firewall',
    slug: 'cloud-firewall',
    shortName: 'CFW',
    category: 'Security',
    description: 'Cloud-native firewall for internet and VPC traffic control',
    sections: API_UMN_BP,
  },
  {
    name: 'Database Security Service',
    slug: 'database-security-service',
    shortName: 'DBSS',
    category: 'Security',
    description: 'Audit and protect database access and sensitive data',
    sections: API_UMN,
  },
  {
    name: 'Host Security Service',
    slug: 'host-security-service',
    shortName: 'HSS',
    category: 'Security',
    description: 'Detect and defend against threats on cloud servers',
    sections: API_UMN_BP,
  },
  {
    name: 'Identity and Access Management',
    slug: 'identity-access-management',
    shortName: 'IAM',
    category: 'Security',
    description: 'Control user access and permissions to OTC resources',
    sections: API_UMN,
  },
  {
    name: 'Key Management Service',
    slug: 'key-management-service',
    shortName: 'KMS',
    category: 'Security',
    description: 'Create and manage encryption keys for data protection',
    sections: API_UMN,
  },
  {
    name: 'Web Application Firewall',
    slug: 'web-application-firewall',
    shortName: 'WAF',
    category: 'Security',
    description: 'Protect web applications from common attacks (OWASP top 10)',
    sections: API_UMN_BP,
  },
  {
    name: 'Web Application Firewall Dedicated',
    slug: 'web-application-firewall-dedicated',
    shortName: 'WAF-D',
    category: 'Security',
    description: 'Dedicated WAF instances for higher throughput and isolation',
    sections: API_UMN,
  },
];

// ── Lookup helpers ──────────────────────────────────────────────────────────

export function findService(query: string): OTCService | undefined {
  const q = query.trim();
  const lower = q.toLowerCase();

  // 1. Exact slug match
  let match = SERVICE_CATALOG.find((s) => s.slug === lower);
  if (match) return match;

  // 2. Exact shortName match (case-insensitive)
  match = SERVICE_CATALOG.find((s) => s.shortName.toLowerCase() === lower);
  if (match) return match;

  // 3. Name contains query
  match = SERVICE_CATALOG.find((s) => s.name.toLowerCase().includes(lower));
  if (match) return match;

  // 4. Slug contains query
  match = SERVICE_CATALOG.find((s) => s.slug.includes(lower));
  if (match) return match;

  return undefined;
}

export function searchCatalog(keyword: string): OTCService[] {
  const lower = keyword.toLowerCase();
  return SERVICE_CATALOG.filter(
    (s) =>
      s.name.toLowerCase().includes(lower) ||
      s.shortName.toLowerCase().includes(lower) ||
      (s.description ?? '').toLowerCase().includes(lower) ||
      s.slug.includes(lower) ||
      s.category.toLowerCase().includes(lower),
  );
}

export function getServicesByCategory(category: ServiceCategory): OTCService[] {
  return SERVICE_CATALOG.filter((s) => s.category === category);
}

export function closestMatches(query: string, limit = 3): OTCService[] {
  const lower = query.toLowerCase();
  // Score by how early the match appears
  const scored = SERVICE_CATALOG.map((s) => {
    const fields = [s.shortName, s.name, s.slug, s.description ?? ''].map((f) =>
      f.toLowerCase(),
    );
    const score = fields.reduce((best, field) => {
      const idx = field.indexOf(lower);
      if (idx === -1) return best;
      // lower index = better match; also prefer shorter fields
      return Math.max(best, 100 - idx - field.length * 0.1);
    }, -Infinity);
    return { service: s, score };
  });
  return scored
    .filter((x) => x.score > -Infinity)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.service);
}
