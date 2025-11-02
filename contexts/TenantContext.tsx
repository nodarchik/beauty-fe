'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Tenant, TenantContextType } from '@/lib/types';
import { apiClient } from '@/lib/api/client';

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export function TenantProvider({ children }: { children: ReactNode }) {
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tenantId, setTenantIdState] = useState<string>(
    process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID || 'default-salon'
  );

  useEffect(() => {
    const fetchTenant = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiClient.getTenant(tenantId);
        if (response.success && response.data) {
          setTenant(response.data);
        } else {
          setError(response.error || 'Failed to load tenant data');
        }
      } catch (err) {
        setError('Failed to load tenant data');
        console.error('Error fetching tenant:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTenant();
  }, [tenantId]);

  const setTenantId = (id: string) => {
    setTenantIdState(id);
  };

  return (
    <TenantContext.Provider value={{ tenant, loading, error, setTenantId }}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
}


