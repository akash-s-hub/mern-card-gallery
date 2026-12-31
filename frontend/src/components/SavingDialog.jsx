import { useEffect, useRef } from "react"

const SavingDialog = () => {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="saving-title"
      onCancel={(event) => event.preventDefault()} // Esc shouldn't close it
      className="m-auto w-[calc(100%-2rem)] max-w-xs rounded-xl p-5 text-center backdrop:bg-black/50">
      <span aria-hidden="true"
        className="mx-auto mb-3 block h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      <h2 id="saving-title" className="font-semibold">Saving your card…</h2>
      <p className="mt-1 text-sm text-gray-600">This can take up to a minute if the server was asleep.</p>
    </dialog>
  )
}

export default SavingDialog