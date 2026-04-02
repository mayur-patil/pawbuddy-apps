// Domain types — mirror backend DTOs exactly.
// Extend here as new backend entities are built out.

export type BookingStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'ACTIVE'
  | 'COMPLETED'
  | 'CANCELLED'

export interface Pet {
  id: string
  name: string
  species: string
  breed?: string
  ownerId: string
  createdAt: string
}

export interface Sitter {
  id: string
  name: string
  phone: string
  bio?: string
}

export interface Booking {
  id: string
  pet: Pet
  sitter: Sitter
  status: BookingStatus
  scheduledStart: string
  scheduledEnd: string
  notes?: string
  createdAt: string
}

export interface Visit {
  id: string
  bookingId: string
  startedAt?: string
  completedAt?: string
  notes?: string
  photoUrls?: string[]
}
