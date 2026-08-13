import AdminLoginForm from "@/components/AdminLoginForm";
import { Shield } from "lucide-react";

export const metadata = {
  title: "Admin - Connexion | Immo's Paris",
  description: "Page de connexion pour les administrateurs",
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Espace Admin</h1>
            <p className="text-gray-600 mt-2">Connexion au tableau de bord</p>
          </div>

          {/* Form */}
          <AdminLoginForm />

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Cet accès est réservé aux administrateurs. Toutes les connexions sont enregistrées.
            </p>
          </div>
        </div>

        {/* Info Box */}
       {/*  <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Démo</h3>
          <p className="text-sm text-blue-800">
            Identifiants : <span className="font-mono">Jhon KAKA / admin123</span>
          </p>
        </div> */}
      </div>
    </div>
  );
}
