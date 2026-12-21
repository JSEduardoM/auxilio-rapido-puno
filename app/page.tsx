import AuxilioApp from '@/components/auxilio/auxilio-app'
import { ServiceWorkerRegistrar } from '@/components/auxilio/service-worker-registrar'

export default function Page() {
  return (
    <>
      <AuxilioApp />
      <ServiceWorkerRegistrar />
    </>
  )
}
