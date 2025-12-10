interface PaginationProps {
  count: number;
  limit: number;
  page: number;
};

const createPagination = ({ count, page, limit }: PaginationProps) => {
  return {
    totalItems: count,
    totalPage: Math.ceil(count / limit),
    currentPage: page,
    previousPage: page > 1 ? page - 1 : null,
    nextPage: page < Math.ceil(count / limit) ? page + 1 : null,
  }
};

export default createPagination;