"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
;
const createPagination = ({ count, page, limit }) => {
    return {
        totalItems: count,
        totalPage: Math.ceil(count / limit),
        currentPage: page,
        previousPage: page > 1 ? page - 1 : null,
        nextPage: page < Math.ceil(count / limit) ? page + 1 : null,
    };
};
exports.default = createPagination;
