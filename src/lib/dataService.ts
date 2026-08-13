// Service pour gérer les données en localStorage
// En production, cela serait remplacé par des appels API à une base de données

export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  type: string;
  description?: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: string;
  image?: string;
}

export interface Agency {
  id: string;
  name: string;
  location: string;
  contact: string;
  email: string;
  description?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  joinDate: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
}

// Properties CRUD
export const propertiesService = {
  getAll: (): Property[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem("properties");
    return data ? JSON.parse(data) : [];
  },

  add: (property: Omit<Property, "id">) => {
    const properties = propertiesService.getAll();
    const newProperty: Property = {
      ...property,
      id: Date.now().toString(),
    };
    properties.push(newProperty);
    localStorage.setItem("properties", JSON.stringify(properties));
    return newProperty;
  },

  update: (id: string, updates: Partial<Property>) => {
    const properties = propertiesService.getAll();
    const index = properties.findIndex((p) => p.id === id);
    if (index !== -1) {
      properties[index] = { ...properties[index], ...updates };
      localStorage.setItem("properties", JSON.stringify(properties));
      return properties[index];
    }
    return null;
  },

  delete: (id: string) => {
    const properties = propertiesService.getAll();
    const filtered = properties.filter((p) => p.id !== id);
    localStorage.setItem("properties", JSON.stringify(filtered));
  },
};

// Agencies CRUD
export const agenciesService = {
  getAll: (): Agency[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem("agencies");
    return data ? JSON.parse(data) : [];
  },

  add: (agency: Omit<Agency, "id">) => {
    const agencies = agenciesService.getAll();
    const newAgency: Agency = {
      ...agency,
      id: Date.now().toString(),
    };
    agencies.push(newAgency);
    localStorage.setItem("agencies", JSON.stringify(agencies));
    return newAgency;
  },

  update: (id: string, updates: Partial<Agency>) => {
    const agencies = agenciesService.getAll();
    const index = agencies.findIndex((a) => a.id === id);
    if (index !== -1) {
      agencies[index] = { ...agencies[index], ...updates };
      localStorage.setItem("agencies", JSON.stringify(agencies));
      return agencies[index];
    }
    return null;
  },

  delete: (id: string) => {
    const agencies = agenciesService.getAll();
    const filtered = agencies.filter((a) => a.id !== id);
    localStorage.setItem("agencies", JSON.stringify(filtered));
  },
};

// Users CRUD
export const usersService = {
  getAll: (): User[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem("users");
    return data ? JSON.parse(data) : [];
  },

  add: (user: Omit<User, "id">) => {
    const users = usersService.getAll();
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    return newUser;
  },

  update: (id: string, updates: Partial<User>) => {
    const users = usersService.getAll();
    const index = users.findIndex((u) => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      localStorage.setItem("users", JSON.stringify(users));
      return users[index];
    }
    return null;
  },

  delete: (id: string) => {
    const users = usersService.getAll();
    const filtered = users.filter((u) => u.id !== id);
    localStorage.setItem("users", JSON.stringify(filtered));
  },
};

// Messages CRUD
export const messagesService = {
  getAll: (): ContactMessage[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem("messages");
    return data ? JSON.parse(data) : [];
  },

  add: (message: Omit<ContactMessage, "id">) => {
    const messages = messagesService.getAll();
    const newMessage: ContactMessage = {
      ...message,
      id: Date.now().toString(),
    };
    messages.push(newMessage);
    localStorage.setItem("messages", JSON.stringify(messages));
    return newMessage;
  },

  markAsRead: (id: string) => {
    const messages = messagesService.getAll();
    const index = messages.findIndex((m) => m.id === id);
    if (index !== -1) {
      messages[index].read = true;
      localStorage.setItem("messages", JSON.stringify(messages));
      return messages[index];
    }
    return null;
  },

  delete: (id: string) => {
    const messages = messagesService.getAll();
    const filtered = messages.filter((m) => m.id !== id);
    localStorage.setItem("messages", JSON.stringify(filtered));
  },
};

// Initialize with default data if empty
export const initializeDefaultData = () => {
  if (typeof window === "undefined") return;

  if (!localStorage.getItem("properties")) {
    const defaultProperties: Property[] = [
      {
        id: "1",
        title: "Apartment 75008",
        location: "Paris 8e",
        price: "€450,000",
        type: "Apartment",
        description: "Bel appartement au cœur de Paris",
        bedrooms: 2,
        bathrooms: 1,
        area: "85 m²",
      },
      {
        id: "2",
        title: "House Le Marais",
        location: "Paris 4e",
        price: "€750,000",
        type: "House",
        description: "Maison de charme dans Le Marais",
        bedrooms: 4,
        bathrooms: 2,
        area: "180 m²",
      },
    ];
    localStorage.setItem("properties", JSON.stringify(defaultProperties));
  }

  if (!localStorage.getItem("agencies")) {
    const defaultAgencies: Agency[] = [
      {
        id: "1",
        name: "Agence Eiffel",
        location: "Paris 7e",
        contact: "01.45.67.89.00",
        email: "contact@eiffel.fr",
        description: "Agence spécialisée en immobilier de luxe",
      },
      {
        id: "2",
        name: "Agence Le Marais",
        location: "Paris 4e",
        contact: "01.42.71.22.33",
        email: "contact@marais.fr",
        description: "Expert en biens anciens parisiens",
      },
    ];
    localStorage.setItem("agencies", JSON.stringify(defaultAgencies));
  }

  if (!localStorage.getItem("messages")) {
    const defaultMessages: ContactMessage[] = [
      {
        id: "1",
        name: "Jean Dupont",
        email: "jean@example.com",
        subject: "Demande de visite",
        message: "Intéressé par l'apartment Paris 8e",
        date: "2024-08-13",
        read: false,
      },
      {
        id: "2",
        name: "Marie Martin",
        email: "marie@example.com",
        subject: "Estimation",
        message: "Demande d'estimation pour maison Le Marais",
        date: "2024-08-12",
        read: true,
      },
    ];
    localStorage.setItem("messages", JSON.stringify(defaultMessages));
  }
};
