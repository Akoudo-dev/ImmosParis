"use client";

import AdminProtectedLayout from "@/components/AdminProtectedLayout";
import { Trash2, Search, Eye, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { messagesService, ContactMessage, initializeDefaultData } from "@/lib/dataService";
import Modal from "@/components/Modal";

const MessagesPage = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    initializeDefaultData();
    loadMessages();
  }, []);

  const loadMessages = () => {
    const data = messagesService.getAll();
    setMessages(data);
  };

  const handleViewMessage = (message: ContactMessage) => {
    messagesService.markAsRead(message.id);
    setSelectedMessage(message);
    setIsModalOpen(true);
    loadMessages();
  };

  const handleDeleteMessage = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce message?")) {
      messagesService.delete(id);
      loadMessages();
    }
  };

  const filteredMessages = messages.filter(
    (message) =>
      message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <AdminProtectedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Messages de contact</h1>
          <p className="text-gray-600 mt-1">
            Gérez les messages reçus ({filteredMessages.length})
            {unreadCount > 0 && (
              <span className="ml-2 inline-block px-3 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">
                {unreadCount} non lu{unreadCount > 1 ? "s" : ""}
              </span>
            )}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un message..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {filteredMessages.length === 0 ? (
            <div className="p-12 text-center">
              <Mail className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Aucun message trouvé</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expéditeur</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sujet</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMessages.map((msg) => (
                  <tr
                    key={msg.id}
                    className={`border-b border-gray-200 hover:bg-gray-50 ${
                      !msg.read ? "bg-blue-50" : ""
                    }`}
                  >
                    <td className="px-6 py-4 text-sm">
                      <div className="font-medium text-gray-900">{msg.name}</div>
                      <div className="text-xs text-gray-600">{msg.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {!msg.read && (
                        <span className="inline-block w-2 h-2 rounded-full bg-blue-600 mr-2"></span>
                      )}
                      {msg.subject}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 truncate max-w-xs">
                      {msg.message}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{msg.date}</td>
                    <td className="px-6 py-4 text-sm flex gap-2">
                      <button
                        onClick={() => handleViewMessage(msg)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        title="Voir le message"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                        title="Supprimer le message"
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
        onClose={() => {
          setIsModalOpen(false);
          setSelectedMessage(null);
        }}
        title="Message de contact"
      >
        {selectedMessage && (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-600">Nom</label>
                <p className="text-gray-900 font-semibold">{selectedMessage.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Email</label>
                <p className="text-gray-900 font-semibold">{selectedMessage.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Sujet</label>
                <p className="text-gray-900 font-semibold">{selectedMessage.subject}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Date</label>
                <p className="text-gray-900">{selectedMessage.date}</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 block mb-2">Message</label>
              <div className="bg-gray-50 p-4 rounded-lg text-gray-900 whitespace-pre-wrap">
                {selectedMessage.message}
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t border-gray-200">
              <a
                href={`mailto:${selectedMessage.email}`}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
              >
                Répondre par email
              </a>
              <button
                onClick={() => {
                  handleDeleteMessage(selectedMessage.id);
                  setIsModalOpen(false);
                  setSelectedMessage(null);
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
              >
                Supprimer
              </button>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setSelectedMessage(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Fermer
              </button>
            </div>
          </div>
        )}
      </Modal>
    </AdminProtectedLayout>
  );
};

export default MessagesPage;
