import api from "./api";
export const fetchLogs = async () => (await api.get("/logbook/")).data;
export const addLog = async (entry) => (await api.post("/logbook/", entry)).data;
export const updateLog = async (id, fields) => (await api.patch(`/logbook/${id}`, fields)).data;
export const deleteLog = async (id) => api.delete(`/logbook/${id}`);
