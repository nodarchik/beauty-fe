'use client';

import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '@/contexts/BookingContext';
import { useTenant } from '@/contexts/TenantContext';
import { Service, StaffMember, TimeSlot } from '@/lib/types';
import { apiClient } from '@/lib/api/client';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Calendar from '@/components/ui/Calendar';

export default function BookingFlow() {
  const t = useTranslations('booking');
  const searchParams = useSearchParams();
  const { tenant } = useTenant();
  const {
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
  } = useBooking();

  const [services, setServices] = useState<Service[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const steps = [
    t('steps.service'),
    t('steps.staff'),
    t('steps.datetime'),
    t('steps.details'),
  ];

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      const response = await apiClient.getServices();
      if (response.success && response.data) {
        setServices(response.data);
        
        // Pre-select service from URL if provided
        const serviceId = searchParams.get('service');
        if (serviceId) {
          const service = response.data.find((s) => s.id === serviceId);
          if (service) {
            selectService(service);
            setStep(1);
          }
        }
      }
      setLoading(false);
    };

    fetchServices();
  }, [searchParams]);

  useEffect(() => {
    if (selectedService && currentStep === 1) {
      const fetchStaff = async () => {
        setLoading(true);
        const response = await apiClient.getStaffByService(selectedService.id);
        if (response.success && response.data) {
          setStaff(response.data);
        }
        setLoading(false);
      };
      fetchStaff();
    }
  }, [selectedService, currentStep]);

  useEffect(() => {
    if (selectedDate && selectedService && currentStep === 2) {
      const fetchTimeSlots = async () => {
        setLoading(true);
        const response = await apiClient.getAvailability(
          selectedDate,
          selectedService.id,
          selectedStaff?.id
        );
        if (response.success && response.data) {
          setTimeSlots(response.data);
        }
        setLoading(false);
      };
      fetchTimeSlots();
    }
  }, [selectedDate, selectedService, selectedStaff, currentStep]);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData?.firstName?.trim()) errors.firstName = 'Required';
    if (!formData?.lastName?.trim()) errors.lastName = 'Required';
    if (!formData?.email?.trim()) errors.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = 'Invalid email';
    if (!formData?.phone?.trim()) errors.phone = 'Required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm() || !selectedService || !selectedDate || !selectedTime || !formData) {
      return;
    }

    setBookingStatus('submitting');

    try {
      const response = await apiClient.createBooking({
        tenantId: tenant?.id || 'default-salon',
        serviceId: selectedService.id,
        staffId: selectedStaff?.id || null,
        date: selectedDate,
        time: selectedTime,
        customer: formData,
      });

      if (response.success) {
        setBookingStatus('success');
      } else {
        setBookingStatus('error');
      }
    } catch (error) {
      console.error('Booking error:', error);
      setBookingStatus('error');
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card
                key={service.id}
                hover
                onClick={() => {
                  selectService(service);
                  setStep(1);
                }}
                className={`cursor-pointer ${
                  selectedService?.id === service.id ? 'ring-2 ring-pink-600' : ''
                }`}
              >
                {service.image && (
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-40 object-cover"
                  />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">{service.duration} min</span>
                    <span className="text-pink-600 font-bold text-lg">
                      {service.price} {service.currency}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <Card
              hover
              onClick={() => {
                selectStaff(null);
                setStep(2);
              }}
              className="cursor-pointer p-6"
            >
              <div className="flex items-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mr-4">
                  <svg
                    className="w-8 h-8 text-pink-600"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold">{t('anyStaff')}</h3>
                  <p className="text-sm text-gray-600">First available specialist</p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {staff.map((member) => (
                <Card
                  key={member.id}
                  hover
                  onClick={() => {
                    selectStaff(member);
                    setStep(2);
                  }}
                  className={`cursor-pointer ${
                    selectedStaff?.id === member.id ? 'ring-2 ring-pink-600' : ''
                  }`}
                >
                  <div className="flex items-start p-6">
                    <img
                      src={member.photo}
                      alt={member.fullName}
                      className="w-20 h-20 rounded-full object-cover mr-4"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-1">{member.fullName}</h3>
                      <p className="text-sm text-pink-600 mb-2">{member.specialization}</p>
                      <p className="text-sm text-gray-600 line-clamp-2">{member.bio}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">{t('selectDate')}</h3>
              <Calendar
                value={selectedDate || ''}
                onChange={(date) => selectDateTime(date, selectedTime || '')}
                minDate={new Date().toISOString().split('T')[0]}
              />
            </div>

            {selectedDate && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">{t('availableSlots')}</h3>
                {loading ? (
                  <div className="text-center py-8 text-gray-900 font-semibold">Loading...</div>
                ) : timeSlots.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-96 overflow-y-auto pr-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.time}
                        onClick={() => {
                          if (slot.available) {
                            selectDateTime(selectedDate, slot.time);
                            setStep(3);
                          }
                        }}
                        disabled={!slot.available}
                        className={`py-3 px-4 rounded-lg font-bold transition-all text-base ${
                          selectedTime === slot.time
                            ? 'bg-pink-600 text-white shadow-lg scale-105'
                            : slot.available
                            ? 'bg-white border-2 border-gray-300 text-gray-900 hover:border-pink-600 hover:shadow-md hover:scale-105'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-900 font-semibold">{t('noSlots')}</p>
                )}
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label={t('form.firstName')}
                  value={formData?.firstName || ''}
                  onChange={(e) =>
                    setFormData({ ...formData!, firstName: e.target.value })
                  }
                  error={formErrors.firstName}
                  required
                />
                <Input
                  label={t('form.lastName')}
                  value={formData?.lastName || ''}
                  onChange={(e) =>
                    setFormData({ ...formData!, lastName: e.target.value })
                  }
                  error={formErrors.lastName}
                  required
                />
              </div>
              <Input
                label={t('form.email')}
                type="email"
                value={formData?.email || ''}
                onChange={(e) =>
                  setFormData({ ...formData!, email: e.target.value })
                }
                error={formErrors.email}
                required
              />
              <Input
                label={t('form.phone')}
                type="tel"
                value={formData?.phone || ''}
                onChange={(e) =>
                  setFormData({ ...formData!, phone: e.target.value })
                }
                error={formErrors.phone}
                required
              />
              <Textarea
                label={t('form.notes')}
                value={formData?.notes || ''}
                onChange={(e) =>
                  setFormData({ ...formData!, notes: e.target.value })
                }
              />
            </div>

            <Card className="p-6 h-fit bg-gradient-to-br from-pink-50 to-purple-50 border-2 border-pink-200">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">{t('summary.title')}</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-semibold">{t('summary.service')}:</span>
                  <span className="font-bold text-gray-900 text-lg">{selectedService?.name}</span>
                </div>
                {selectedStaff && (
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-semibold">{t('summary.staff')}:</span>
                    <span className="font-bold text-gray-900 text-lg">{selectedStaff.fullName}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-semibold">{t('summary.date')}:</span>
                  <span className="font-bold text-gray-900 text-lg">{selectedDate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-semibold">{t('summary.time')}:</span>
                  <span className="font-bold text-gray-900 text-lg">{selectedTime}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-semibold">{t('summary.duration')}:</span>
                  <span className="font-bold text-gray-900 text-lg">{selectedService?.duration} min</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t-2 border-pink-300">
                  <span className="font-bold text-gray-900 text-xl">{t('summary.price')}:</span>
                  <span className="font-extrabold text-pink-600 text-2xl">
                    {selectedService?.price} {selectedService?.currency}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  if (bookingStatus === 'success') {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <svg
            className="w-12 h-12 text-green-600"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('success.title')}</h2>
        <p className="text-gray-600 mb-8">{t('success.message')}</p>
        <Button onClick={() => {
          resetBooking();
          setBookingStatus('idle');
          window.location.href = '/';
        }}>
          {t('success.backHome')}
        </Button>
      </div>
    );
  }

  if (bookingStatus === 'error') {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-12 h-12 text-red-600"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('error.title')}</h2>
        <p className="text-gray-600 mb-8">{t('error.message')}</p>
        <Button onClick={() => setBookingStatus('idle')}>{t('error.retry')}</Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-12">{t('title')}</h1>

      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    index <= currentStep
                      ? 'bg-pink-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {index + 1}
                </div>
                <span className="text-sm mt-2 text-center text-gray-900 font-medium">{step}</span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-2 transition-all ${
                    index < currentStep ? 'bg-pink-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {loading && currentStep === 0 ? (
            <div className="text-center py-12">Loading...</div>
          ) : (
            renderStepContent()
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-12">
        <Button
          variant="outline"
          onClick={() => setStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
        >
          {t('back')}
        </Button>

        {currentStep === 3 ? (
          <Button
            onClick={handleSubmit}
            isLoading={bookingStatus === 'submitting'}
            disabled={bookingStatus === 'submitting'}
          >
            {bookingStatus === 'submitting' ? t('form.submitting') : t('form.submit')}
          </Button>
        ) : (
          <Button
            onClick={() => setStep(currentStep + 1)}
            disabled={
              (currentStep === 0 && !selectedService) ||
              (currentStep === 2 && (!selectedDate || !selectedTime))
            }
          >
            {t('next')}
          </Button>
        )}
      </div>
    </div>
  );
}

