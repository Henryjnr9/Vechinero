import { createContext, useContext, useEffect, useState } from "react";

const AccountContext = createContext(null);

const STORAGE_KEY = "vechinero_account";

export const availableLocations = [
  "Lagos, Nigeria",
  "Abuja, Nigeria",
  "Port Harcourt, Nigeria",
  "Ibadan, Nigeria",
  "London, United Kingdom",
  "New York, United States",
];

const defaultAccountState = {
  isLoggedIn: true,
  user: {
    name: "Adetola Okonkwo",
    email: "adetola@vechinero.com",
    memberId: "VCH-84920",
    phone: "+234 803 000 4120",
    location: "Lagos, Nigeria",
  },
  notifications: {
    dropAlerts: true,
    orderUpdates: true,
    editorialNotes: false,
  },
  favourites: [1, 3],
  styleProfile: {
    aesthetic: "Minimalist Tailoring",
    fit: "Oversized",
    occasion: "Everyday & Gallery Events",
    topSize: "L",
    bottomSize: "32",
    notes: "Prefer earth, ink, and bone palettes in heavyweight cotton.",
  },
  orders: [
    {
      id: "VCH-2048",
      date: "November 28, 2026",
      status: "In Transit",
      eta: "Expected December 2, 2026",
      total: 153000,
      deliveryAddress: "14 Bourdillon Road, Ikoyi, Lagos",
      trackingNumber: "LGS-994821-VCH",
      items: [
        {
          id: 1,
          title: "Bone Oversized Shirt",
          size: "L",
          quantity: 1,
          price: 68000,
          image: "/images/arrival-1.jpg",
        },
        {
          id: 3,
          title: "Tailored Earth Pants",
          size: "32",
          quantity: 1,
          price: 85000,
          image: "/images/arrival-3.jpg",
        },
      ],
      trackingSteps: [
        {
          label: "Order Confirmed",
          time: "Nov 28 · 10:15 AM",
          completed: true,
        },
        {
          label: "Tailored & Inspected",
          time: "Nov 29 · 2:40 PM",
          completed: true,
        },
        {
          label: "Dispatched from Victoria Island Atelier",
          time: "Nov 30 · 9:10 AM",
          completed: true,
        },
        {
          label: "Out for Delivery in Lagos",
          time: "In progress",
          completed: false,
        },
      ],
    },
    {
      id: "VCH-1982",
      date: "October 14, 2026",
      status: "Delivered",
      eta: "Delivered October 16, 2026",
      total: 120000,
      deliveryAddress: "14 Bourdillon Road, Ikoyi, Lagos",
      trackingNumber: "LGS-882104-VCH",
      items: [
        {
          id: 5,
          title: "Harmattan Overshirt",
          size: "L",
          quantity: 1,
          price: 120000,
          image: "/images/arrival-5.jpg",
        },
      ],
      trackingSteps: [
        {
          label: "Order Confirmed",
          time: "Oct 14 · 11:02 AM",
          completed: true,
        },
        {
          label: "Tailored & Inspected",
          time: "Oct 14 · 5:30 PM",
          completed: true,
        },
        {
          label: "Dispatched from Victoria Island Atelier",
          time: "Oct 15 · 8:45 AM",
          completed: true,
        },
        {
          label: "Delivered to Recipient",
          time: "Oct 16 · 1:20 PM",
          completed: true,
        },
      ],
    },
  ],
  referral: {
    code: "VCH-ADETOLA15",
    invitedCount: 4,
    completedCount: 2,
    creditEarned: 20000,
  },
};

export function AccountProvider({ children }) {
  const [account, setAccount] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultAccountState;
    } catch {
      return defaultAccountState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(account));
    } catch {
      // Ignore storage restrictions
    }
  }, [account]);

  const updateUser = (updates) => {
    setAccount((prev) => ({
      ...prev,
      user: { ...prev.user, ...updates },
    }));
  };

  const updateLocation = (newLocation) => {
    if (!newLocation?.trim()) return;
    updateUser({ location: newLocation.trim() });
  };

  const updateNotifications = (updates) => {
    setAccount((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, ...updates },
    }));
  };

  const updateStyleProfile = (updates) => {
    setAccount((prev) => ({
      ...prev,
      styleProfile: { ...prev.styleProfile, ...updates },
    }));
  };

  const toggleFavourite = (productId) => {
    setAccount((prev) => {
      const exists = prev.favourites.some(
        (id) => String(id) === String(productId),
      );
      return {
        ...prev,
        favourites: exists
          ? prev.favourites.filter((id) => String(id) !== String(productId))
          : [...prev.favourites, productId],
      };
    });
  };

  const isFavourite = (productId) =>
    account.favourites.some((id) => String(id) === String(productId));

  const logout = () => {
    setAccount((prev) => ({ ...prev, isLoggedIn: false }));
  };

  const login = (emailInput, nameInput) => {
    setAccount((prev) => ({
      ...prev,
      isLoggedIn: true,
      user: {
        ...prev.user,
        email: emailInput?.trim() || prev.user.email,
        name: nameInput?.trim() || prev.user.name,
      },
    }));
  };

  return (
    <AccountContext.Provider
      value={{
        ...account,
        updateUser,
        updateLocation,
        updateNotifications,
        updateStyleProfile,
        toggleFavourite,
        isFavourite,
        logout,
        login,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (!context) {
    throw new Error("useAccount must be used inside an AccountProvider");
  }
  return context;
}
