import { RentalType } from 'src/libs/common/constants/constants'; 
import { LocationEntity } from '../entity/location.entity';


export interface BookingDetails {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  type: RentalType;
  pickupLocation: LocationEntity;
  dropoffLocation: LocationEntity;
  pickupDate: Date;
  pickupTime: string;
  dropoffDate: Date;
  dropoffTime: string;
  includeDriver: boolean;
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  title: string;
  phoneNumber: string;
  dateOfBirth: Date;
  rideClass: string;
  carName: string;
  totalSeats: number;
  carType: string;
  bagsAccommodation: number;
  hasAirConditioning: boolean;
  price: number;
  status: string;

}