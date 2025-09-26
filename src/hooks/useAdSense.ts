import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface AdSenseSettings {
  id?: string;
  publisher_id?: string;
  is_enabled: boolean;
  auto_ads_enabled: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AdUnit {
  id?: string;
  name: string;
  ad_client: string;
  ad_slot: string;
  ad_format: string;
  position: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export const useAdSense = () => {
  const [settings, setSettings] = useState<AdSenseSettings>({
    is_enabled: false,
    auto_ads_enabled: false
  });
  const [adUnits, setAdUnits] = useState<AdUnit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch AdSense settings
  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('adsense_settings')
        .select('*')
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
        throw error;
      }

      if (data) {
        setSettings(data);
      }
    } catch (err) {
      console.error('Error fetching AdSense settings:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch settings');
    }
  };

  // Fetch ad units
  const fetchAdUnits = async () => {
    try {
      const { data, error } = await supabase
        .from('ad_units')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAdUnits(data || []);
    } catch (err) {
      console.error('Error fetching ad units:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch ad units');
    }
  };

  // Save AdSense settings
  const saveSettings = async (newSettings: Partial<AdSenseSettings>) => {
    try {
      const { data, error } = await supabase
        .from('adsense_settings')
        .upsert({
          id: settings.id,
          ...settings,
          ...newSettings,
          updated_at: new Date().toISOString()
        })
        .select()
        .single();

      if (error) throw error;
      setSettings(data);
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save settings';
      setError(errorMessage);
      return { data: null, error: errorMessage };
    }
  };

  // Create ad unit
  const createAdUnit = async (adUnit: Omit<AdUnit, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('ad_units')
        .insert(adUnit)
        .select()
        .single();

      if (error) throw error;
      setAdUnits(prev => [data, ...prev]);
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create ad unit';
      setError(errorMessage);
      return { data: null, error: errorMessage };
    }
  };

  // Update ad unit
  const updateAdUnit = async (id: string, updates: Partial<AdUnit>) => {
    try {
      const { data, error } = await supabase
        .from('ad_units')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setAdUnits(prev => prev.map(unit => unit.id === id ? data : unit));
      return { data, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update ad unit';
      setError(errorMessage);
      return { data: null, error: errorMessage };
    }
  };

  // Delete ad unit
  const deleteAdUnit = async (id: string) => {
    try {
      const { error } = await supabase
        .from('ad_units')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setAdUnits(prev => prev.filter(unit => unit.id !== id));
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete ad unit';
      setError(errorMessage);
      return { error: errorMessage };
    }
  };

  // Get active ad units for a specific position
  const getAdUnitsForPosition = (position: string) => {
    return adUnits.filter(unit => unit.position === position && unit.is_active);
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchSettings(), fetchAdUnits()]);
      setLoading(false);
    };

    loadData();
  }, []);

  return {
    settings,
    adUnits,
    loading,
    error,
    saveSettings,
    createAdUnit,
    updateAdUnit,
    deleteAdUnit,
    getAdUnitsForPosition,
    refetch: () => Promise.all([fetchSettings(), fetchAdUnits()])
  };
};