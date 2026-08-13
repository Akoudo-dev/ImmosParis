"use client";

import AdminProtectedLayout from "@/components/AdminProtectedLayout";
import Modal from "@/components/Modal";
import PropertyForm from "@/components/PropertyForm";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { propertiesService, Property, initializeDefaultData } from "@/lib/dataService";

const PropertiesPage = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | undefined>();

  useEffect(() => {
    initializeDefaultData();
    loadProperties();
  }, []);

  const loadProperties = () => {
    const data = propertiesService.getAll();
    setProperties(data);
  };

  const handleAddProperty = (propertyData: Omit<Property, "id">) => {
    propertiesService.add(propertyData);
    loadProperties();
    setIsModalOpen(false);
  };

  const handleUpdateProperty = (propertyData: Omit<Property, "id">) => {
    if (editingProperty) {
      propertiesService.update(editingProperty.id, propertyData);
      loadProperties();
      setIsModalOpen(false);
      setEditingProperty(undefined);
    }
  };

  const handleDeleteProperty = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce bien?")) {
      propertiesService.delete(id);
      loadProperties();
    }
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProperty(undefined);
  };

  const filteredProperties = properties.filter(
    (property) =>
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminProtectedLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestion des biens</h1>
            <p className="text-gray-600 mt-1">
              Gérez tous les biens immobiliers ({filteredProperties.length})
            </p>
          </div>
          <button
            onClick={() => {
              setEditingProperty(undefined);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-5 h-5" />
            Ajouter un bien
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un bien..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500">Aucun bien trouvé</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Titre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Localisation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Prix
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProperties.map((property) => (
                  <tr key={property.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {property.title}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {property.location}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {property.type}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {property.price}
                    </td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button
                        onClick={() => handleEditProperty(property)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProperty(property.id)}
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
        title={editingProperty ? "Modifier le bien" : "Ajouter un nouveau bien"}
      >
        <PropertyForm
          property={editingProperty}
          onSubmit={editingProperty ? handleUpdateProperty : handleAddProperty}
          onCancel={handleCloseModal}
        />
      </Modal>
    </AdminProtectedLayout>
  );
};

export default PropertiesPage;
