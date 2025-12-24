import { PaginatedResponse } from '../types/api.types';

export const paginate = <T>(
  items: T[],
  page: number,
  pageSize: number
): PaginatedResponse<T> => {
  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const offset = (page - 1) * pageSize;
  const paginatedItems = items.slice(offset, offset + pageSize);

  return {
    success: true,
    data: {
      items: paginatedItems,
      pagination: {
        page,
        pageSize,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    }
  };
};

export const parseQueryParams = (query: any) => {
  const page = query.page ? parseInt(query.page as string) : 1;
  const pageSize = query.pageSize ? parseInt(query.pageSize as string) : 20;

  return {
    page: isNaN(page) || page < 1 ? 1 : page,
    pageSize: isNaN(pageSize) || pageSize < 1 ? 20 : pageSize,
  };
};
