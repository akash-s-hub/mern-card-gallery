import { useEffect, useRef } from "react"

// uses the built-in <dialog>: focus stays inside it and Esc closes it
const ConfirmDialog = ({ title, message, confirmLabel, busy, onConfirm, onCancel }) => {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-title"
      onCancel={(event) => {
        event.preventDefault() // the parent decides when it closes
        if (!busy) onCancel()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl p-5 backdrop:bg-black/50">
      <h2 id="confirm-title" className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-gray-600 wrap-anywhere">{message}</p>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" onClick={onCancel} disabled={busy} autoFocus
          className="btn btn-secondary">
          Cancel
        </button>
        <button type="button" onClick={onConfirm} disabled={busy}
          className="btn btn-danger">
          {busy ? "Deleting…" : confirmLabel}
        </button>
      </div>
    </dialog>
  )
}

export default ConfirmDialog