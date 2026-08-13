"use client";

import AdminProtectedLayout from "@/components/AdminProtectedLayout";
import { TrendingUp, Home, Building2, Users, MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";
import {
  propertiesService,
  agenciesService,
  usersService,
  messagesService,
  initializeDefaultData,
} from "@/lib/dataService";

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  trend?: string;
}) => (
  <div className="bg-white rounded-lg shadow p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-600 text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        {trend && <p className="text-green-600 text-xs mt-2">{trend}</p>}
      </div>
      <div className="p-3 bg-blue-100 rounded-lg">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>
    </div>
  </div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    properties: 0,
    agencies: 0,
    users: 0,
    messages: 0,
    unreadMessages: 0,
  });

  useEffect(() => {
    initializeDefaultData();
    loadStats();
  }, []);

  const loadStats = () => {
    const properties = propertiesService.getAll();
    const agencies = agenciesService.getAll();
    const users = usersService.getAll();
    const messages = messagesService.getAll();
    const unreadMessages = messages.filter((m) => !m.read).length;

    setStats({
      properties: properties.length,
      agencies: agencies.length,
      users: users.length,
      messages: messages.length,
      unreadMessages,
    });
  };

  return (
    <AdminProtectedLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-gray-600 mt-1">Bienvenue dans votre espace d'administration</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total des biens"
            value={stats.properties}
            icon={Home}
            trend="Biens immobiliers"
          />
          <StatCard
            title="Agences actives"
            value={stats.agencies}
            icon={Building2}
            trend="Partenaires"
          />
          <StatCard
            title="Utilisateurs"
            value={stats.users}
            icon={Users}
            trend="Clients inscrits"
          />
          <StatCard
            title="Messages reçus"
            value={stats.messages}
            icon={MessageSquare}
            trend={`${stats.unreadMessages} non lu${stats.unreadMessages > 1 ? "s" : ""}`}
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/admin/properties"
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
            >
              <div className="flex items-center gap-3">
                <Home className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Gérer les biens</p>
                  <p className="text-sm text-gray-600">Ajouter, modifier, supprimer</p>
                </div>
              </div>
            </a>
            <a
              href="/admin/messages"
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Messages</p>
                  <p className="text-sm text-gray-600">
                    {stats.unreadMessages > 0
                      ? `${stats.unreadMessages} message${stats.unreadMessages > 1 ? "s" : ""} non lu${stats.unreadMessages > 1 ? "s" : ""}`
                      : "Consultez les demandes"}
                  </p>
                </div>
              </div>
            </a>
            <a
              href="/admin/stats"
              className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition"
            >
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Statistiques</p>
                  <p className="text-sm text-gray-600">Analyser les données</p>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Résumé des données</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Biens immobiliers</p>
                <p className="text-xs text-gray-600">
                  {stats.properties} bien{stats.properties > 1 ? "s" : ""} en base de données
                </p>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {stats.properties}
              </span>
            </div>
            <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Messages de contact</p>
                <p className="text-xs text-gray-600">
                  {stats.unreadMessages} message{stats.unreadMessages > 1 ? "s" : ""} non lu
                  {stats.unreadMessages > 1 ? "s" : ""}
                </p>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {stats.messages}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Agences partenaires</p>
                <p className="text-xs text-gray-600">
                  {stats.agencies} agence{stats.agencies > 1 ? "s" : ""} enregistrée
                  {stats.agencies > 1 ? "s" : ""}
                </p>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {stats.agencies}
              </span>
            </div>
          </div>
        </div>
      </div>
    </AdminProtectedLayout>
  );
}
