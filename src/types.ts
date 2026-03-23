export interface DocSection {
  name: string;
  path: string;
}

export type ServiceCategory =
  | 'Computing'
  | 'Network'
  | 'Storage'
  | 'Application'
  | 'Data Analysis'
  | 'Container'
  | 'Databases'
  | 'Management'
  | 'Security';

export interface OTCService {
  name: string;
  slug: string;
  shortName: string;
  category: ServiceCategory;
  sections: DocSection[];
  description?: string;
}

export type OTCErrorCode =
  | 'SERVICE_NOT_FOUND'
  | 'SECTION_NOT_FOUND'
  | 'FETCH_FAILED'
  | 'PARSE_FAILED'
  | 'RATE_LIMITED';

export class OTCError extends Error {
  constructor(
    message: string,
    public readonly code: OTCErrorCode,
  ) {
    super(message);
    this.name = 'OTCError';
  }
}
