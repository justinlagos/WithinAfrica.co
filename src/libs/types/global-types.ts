export interface PaginatedQuery {
  page?: number;
  size?: number;
  filter?: string | boolean;
  filterBy?: string;
  order?: 'asc' | 'desc';
  orderBy?: string;
  from?: string;
  to?: string;
}

export interface SearchQuery extends PaginatedQuery {
  keyword: string;
}

// export interface FileValidationProps {
//   supportedFormats: string[];
//   maxFileSize: number;
//   files: Express.Multer.File[];
// }
