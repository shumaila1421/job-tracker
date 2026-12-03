import api from "../lib/axios";

async function getApplication() {
  let { data } = await api.get("/application");
  return data;
}

async function createApplication(formData) {
  const { data } = await api.post("/application", formData);
  return data;
}

async function editApplication(formData, id) {
  const { data } = await api.put(`/application/${id}`, formData);
  return data;
}

async function deleteApplication(id) {
  const { data } = await api.delete(`/application/${id}`);
  return data;
}

export {
  getApplication,
  createApplication,
  editApplication,
  deleteApplication,
};
