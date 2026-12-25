import { useRouter } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'

export default function ErrorView({ error, reset }: ErrorComponentProps) {
  const router = useRouter()
  const message =
    error instanceof Error ? error.message : 'Ocurrió un error inesperado'

  return (
    <main className="page-wrap p-6">
      <h1 className="mb-2 text-xl font-bold">Algo salió mal</h1>
      <p className="mb-4 opacity-70">{message}</p>
      <button
        type="button"
        onClick={async () => {
          await router.invalidate()
          reset()
        }}
      >
        Reintentar
      </button>
    </main>
  )
}