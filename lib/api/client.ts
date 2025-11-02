import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import {
  Tenant,
  Service,
  StaffMember,
  GalleryImage,
  Testimonial,
  TimeSlot,
  Booking,
  ApiResponse,
} from '../types';
import {
  mockTenant,
  mockServices,
  mockStaff,
  mockGallery,
  mockTestimonials,
  generateTimeSlots,
} from './mock-data';

class ApiClient {
  private client: AxiosInstance;
  private useMockData: boolean = true; // Toggle for mock vs real API

  constructor() {
    this.client = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor for adding tenant ID
    this.client.interceptors.request.use(
      (config) => {
        const tenantId = process.env.NEXT_PUBLIC_DEFAULT_TENANT_ID || 'default-salon';
        config.headers['X-Tenant-ID'] = tenantId;
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Helper method to simulate API delay
  private async mockDelay(ms: number = 500): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Tenant APIs
  async getTenant(tenantId: string): Promise<ApiResponse<Tenant>> {
    if (this.useMockData) {
      await this.mockDelay();
      return {
        success: true,
        data: mockTenant,
      };
    }
    const response = await this.client.get(`/tenants/${tenantId}`);
    return response.data;
  }

  // Service APIs
  async getServices(): Promise<ApiResponse<Service[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      return {
        success: true,
        data: mockServices,
      };
    }
    const response = await this.client.get('/services');
    return response.data;
  }

  async getService(serviceId: string): Promise<ApiResponse<Service>> {
    if (this.useMockData) {
      await this.mockDelay();
      const service = mockServices.find((s) => s.id === serviceId);
      return {
        success: !!service,
        data: service,
        error: service ? undefined : 'Service not found',
      };
    }
    const response = await this.client.get(`/services/${serviceId}`);
    return response.data;
  }

  // Staff APIs
  async getStaff(): Promise<ApiResponse<StaffMember[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      return {
        success: true,
        data: mockStaff,
      };
    }
    const response = await this.client.get('/staff');
    return response.data;
  }

  async getStaffMember(staffId: string): Promise<ApiResponse<StaffMember>> {
    if (this.useMockData) {
      await this.mockDelay();
      const staff = mockStaff.find((s) => s.id === staffId);
      return {
        success: !!staff,
        data: staff,
        error: staff ? undefined : 'Staff member not found',
      };
    }
    const response = await this.client.get(`/staff/${staffId}`);
    return response.data;
  }

  async getStaffByService(serviceId: string): Promise<ApiResponse<StaffMember[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      const staff = mockStaff.filter((s) => s.services.includes(serviceId));
      return {
        success: true,
        data: staff,
      };
    }
    const response = await this.client.get(`/staff/by-service/${serviceId}`);
    return response.data;
  }

  // Availability APIs
  async getAvailability(
    date: string,
    serviceId: string,
    staffId?: string
  ): Promise<ApiResponse<TimeSlot[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      // Get service duration to generate appropriate time slots
      const serviceResponse = await this.getService(serviceId);
      const duration = serviceResponse.data?.duration || 30;
      return {
        success: true,
        data: generateTimeSlots(date, duration),
      };
    }
    const params: any = { date, serviceId };
    if (staffId) params.staffId = staffId;
    const response = await this.client.get('/availability', { params });
    return response.data;
  }

  // Booking APIs
  async createBooking(booking: Booking): Promise<ApiResponse<Booking>> {
    if (this.useMockData) {
      await this.mockDelay(1000);
      const newBooking: Booking = {
        ...booking,
        id: `booking-${Date.now()}`,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };
      return {
        success: true,
        data: newBooking,
        message: 'Booking created successfully',
      };
    }
    const response = await this.client.post('/bookings', booking);
    return response.data;
  }

  async getBooking(bookingId: string): Promise<ApiResponse<Booking>> {
    if (this.useMockData) {
      await this.mockDelay();
      return {
        success: false,
        error: 'Mock data does not support booking retrieval',
      };
    }
    const response = await this.client.get(`/bookings/${bookingId}`);
    return response.data;
  }

  // Gallery APIs
  async getGallery(category?: string): Promise<ApiResponse<GalleryImage[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      let images = mockGallery;
      if (category && category !== 'all') {
        images = mockGallery.filter((img) => img.category === category);
      }
      return {
        success: true,
        data: images,
      };
    }
    const params = category ? { category } : {};
    const response = await this.client.get('/gallery', { params });
    return response.data;
  }

  // Testimonial APIs
  async getTestimonials(): Promise<ApiResponse<Testimonial[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      return {
        success: true,
        data: mockTestimonials,
      };
    }
    const response = await this.client.get('/testimonials');
    return response.data;
  }

  // Contact Form API
  async sendContactMessage(data: {
    name: string;
    email: string;
    phone?: string;
    message: string;
  }): Promise<ApiResponse<void>> {
    if (this.useMockData) {
      await this.mockDelay(1000);
      return {
        success: true,
        message: 'Message sent successfully',
      };
    }
    const response = await this.client.post('/contact', data);
    return response.data;
  }

  // Method to switch between mock and real API
  setUseMockData(useMock: boolean): void {
    this.useMockData = useMock;
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

