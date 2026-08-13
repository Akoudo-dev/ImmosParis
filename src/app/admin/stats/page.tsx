"use client";

import AdminProtectedLayout from "@/components/AdminProtectedLayout";
import { BarChart3, PieChart, TrendingUp } from "lucide-react";

const StatsPage = () => {
  return (
    <AdminProtectedLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Statistiques</h1>
          <p className="text-gray-600 mt-1">Analysez les performances de la plateforme</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Visites ce mois</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">1,245</p>
                <p className="text-green-600 text-xs mt-2">↑ 15% vs mois dernier</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Demandes de contact</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">42</p>
                <p className="text-green-600 text-xs mt-2">↑ 8% vs mois dernier</p>
              </div>
              <PieChart className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Taux de conversion</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">3.4%</p>
                <p className="text-green-600 text-xs mt-2">↑ 0.2% vs mois dernier</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Detailed Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Visites par jour (7 derniers jours)</h2>
            <div className="h-64 flex items-end gap-4">
              {[120, 145, 110, 165, 155, 140, 180].map((value, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-blue-500 rounded-t"
                    style={{ height: `${(value / 200) * 200}px` }}
                  ></div>
                  <span className="text-xs text-gray-600 mt-2">{String(idx + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Top propriétés consultées</h2>
            <div className="space-y-4">
              {[
                { name: "Apartment 75008", views: 245 },
                { name: "House Le Marais", views: 189 },
                { name: "Studio 75001", views: 156 },
                { name: "Loft 75011", views: 124 },
              ].map((property, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{property.name}</span>
                  <div className="flex-1 mx-4 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(property.views / 245) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{property.views}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminProtectedLayout>
  );
};

export default StatsPage;
