import { useEffect, useRef } from "react"

// shows the newly chosen file, or else the already uploaded photo (when editing)
const PhotoPreview = ({ photo, photoUrl, onRemove }) => {
  const imgRef = useRef(null)

  useEffect(() => {
    if (!photo) return
    const url = URL.createObjectURL(photo)
    imgRef.current.src = url
    return () => URL.revokeObjectURL(url) // free the memory
  }, [photo])

  if (!photo && !photoUrl) return null

  return (
    <div className="relative w-fit">
      <img ref={imgRef} src={photo ? undefined : photoUrl} alt="Selected photo preview"
        className="h-32 w-32 rounded border border-gray-300 object-cover" />
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label="Remove photo" title="Remove photo"
          className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white">
          ✕
        </button>
      )}
    </div>
  )
}

export default PhotoPreview