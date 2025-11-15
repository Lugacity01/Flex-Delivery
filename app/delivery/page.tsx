import { Sidebar } from '@/components/sidebar'
import { DeliveryDetails } from '@/components/delivery-details'

export default function DeliveryPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 md:ml-0 mt-16 md:mt-0">
        <div className="border-b border-border bg-card sticky top-0 z-10">
          <div className="px-4 md:px-8 py-4">
            <p className="text-sm text-muted-foreground">← Back to Marketplace</p>
          </div>
        </div>
        <DeliveryDetails />
      </main>
    </div>
  )
}
