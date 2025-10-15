import { AvailabilityCalendar } from '@/components/availability/availability-calendar';

export default function AvailabilityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Availability Management</h1>
        <p className="text-muted-foreground">
          Manage inventory allocations by variant and date
        </p>
      </div>
      
      <AvailabilityCalendar />
    </div>
  );
}
