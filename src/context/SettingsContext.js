import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "../api/axios";
import AlertService from "../Components/common/AlertService";

const SettingsContext = createContext();

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSettings = async () => {
    try {
      const response = await axios.get("/setting");
      setSettings(response.data);
    } catch (err) {
      console.error("Settings yüklenirken hata:", err);
      AlertService.error("Ayarlar yüklenemedi ❌");
    } finally {
      setLoading(false);
    }
  };

  const updateSettings = async (updatedSettings) => {
    try {
      await axios.put("/setting", updatedSettings);
      setSettings(updatedSettings);
      AlertService.success("Ayarlar başarıyla güncellendi ✅");
      return true;
    } catch (err) {
      console.error("Settings güncellenirken hata:", err);
      AlertService.error("Ayarlar güncellenirken hata oluştu ❌");
      return false;
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const value = {
    settings,
    loading,
    fetchSettings,
    updateSettings,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export default SettingsContext;
