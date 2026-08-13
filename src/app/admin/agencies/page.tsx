"use client";

import AdminProtectedLayout from "@/components/AdminProtectedLayout";
import Modal from "@/components/Modal";
import AgencyForm from "@/components/AgencyForm";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { agenciesService, Agency, initializeDefaultData } from "@/lib/dataService";

const AgenciesPage = () => {
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAgency, setEditingAgency] = useState<Agency | undefined>();

  useEffect(() => {
    initializeDefaultData();
    loadAgencies();
  }, []);

  const loadAgencies = () => {
    const data = agenciesService.getAll();
    setAgencies(data);
  };

  const handleAddAgency = (agencyData: Omit<Agency, "id">) => {
    agenciesService.add(agencyData);
    loadAgencies();
    setIsModalOpen(false);
  };

  const handleUpdateAgency = (agencyData: Omit<Agency, "id">) => {
    if (editingAgency) {
      agenciesService.update(editingAgency.id, agencyData);
      loadAgencies();
      setIsModalOpen(false);
      setEditingAgency(undefined);
    }
  };

  const handleDeleteAgency = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette agence?")) {
      agenciesService.delete(id);
      loadAgencies();
    }
  };

  const handleEditAgency = (agency: Agency) => {
    setEditingAgency(agency);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAgency(undefined);
  };

  const filteredAgencies = agencies.filter(
    (agency) =>
      agency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agency.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminProtectedLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestion des agences</h1>
            <p className="text-gray-600 mt-1">
              Gérez toutes les agences partenaires ({filteredAgencies.length})
            </p>
          </div>
          <button
            onClick={() => {
              setEditingAgency(undefined);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-5 h-5" />
            Ajouter une agence
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une agence..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {filteredAgencies.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500">Aucune agence trouvée</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Nom
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Localisation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAgencies.map((agency) => (
                  <tr key={agency.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {agency.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {agency.location}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {agency.contact}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {agency.email}
                    </td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button
                        onClick={() => handleEditAgency(agency)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteAgency(agency.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingAgency ? "Modifier l'agence" : "Ajouter une nouvelle agence"}
      >
        <AgencyForm
          agency={editingAgency}
          onSubmit={editingAgency ? handleUpdateAgency : handleAddAgency}
          onCancel={handleCloseModal}
        />
      </Modal>
    </AdminProtectedLayout>
  );
};

export default AgenciesPage;
