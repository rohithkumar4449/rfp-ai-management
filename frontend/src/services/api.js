import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// RFP APIs
export const createRFP = (naturalLanguageInput) => {
  return api.post("/rfps/create", { naturalLanguageInput });
};

export const getAllRFPs = () => {
  return api.get("/rfps");
};

export const getRFPById = (id) => {
  return api.get(`/rfps/${id}`);
};

export const deleteRFP = (id) => {
  return api.delete(`/rfps/${id}`);
};

// Vendor APIs
export const createVendor = (vendorData) => {
  return api.post("/vendors", vendorData);
};

export const getAllVendors = () => {
  return api.get("/vendors");
};

export const getVendorById = (id) => {
  return api.get(`/vendors/${id}`);
};

export const updateVendor = (id, vendorData) => {
  return api.put(`/vendors/${id}`, vendorData);
};

export const deleteVendor = (id) => {
  return api.delete(`/vendors/${id}`);
};

// Proposal APIs
export const sendRFPToVendors = (rfpId, vendorIds) => {
  return api.post("/proposals/send-rfp", { rfpId, vendorIds });
};

export const createProposal = (proposalData) => {
  return api.post("/proposals/create", proposalData);
};

export const getProposalsByRFP = (rfpId) => {
  return api.get(`/proposals/rfp/${rfpId}`);
};

export const compareProposals = (rfpId) => {
  return api.get(`/proposals/compare/${rfpId}`);
};

export default api;
