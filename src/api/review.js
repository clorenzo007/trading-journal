import { api } from "./api";

// Admin: read any user's journal. Owner and admins: comments on a trade.
export const getUserAccounts = (userId) => api(`/review/users/${userId}/accounts`);
export const getUserTrades = (userId, accountId) => api(`/review/users/${userId}/accounts/${accountId}/trades`);
export const getReviewTrade = (id) => api(`/review/trades/${id}`);
export const addTradeComment = (id, text) =>
  api(`/review/trades/${id}/comments`, { method: "POST", body: JSON.stringify({ text }) });
export const deleteTradeComment = (id, commentId) =>
  api(`/review/trades/${id}/comments/${commentId}`, { method: "DELETE" });
