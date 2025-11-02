'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Service, StaffMember, BookingFormData, BookingContextType } from '@/lib/types';

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormDataState] = useState<BookingFormData | null>(null);

  const setStep = (step: number) => {
    setCurrentStep(step);
  };

  const selectService = (service: Service) => {
    setSelectedService(service);
    setSelectedStaff(null); // Reset staff when service changes
  };

  const selectStaff = (staff: StaffMember | null) => {
    setSelectedStaff(staff);
  };

  const selectDateTime = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
  };

  const setFormData = (data: BookingFormData) => {
    setFormDataState(data);
  };

  const resetBooking = () => {
    setCurrentStep(0);
    setSelectedService(null);
    setSelectedStaff(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setFormDataState(null);
  };

  return (
    <BookingContext.Provider
      value={{
        currentStep,
        selectedService,
        selectedStaff,
        selectedDate,
        selectedTime,
        formData,
        setStep,
        selectService,
        selectStaff,
        selectDateTime,
        setFormData,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}


