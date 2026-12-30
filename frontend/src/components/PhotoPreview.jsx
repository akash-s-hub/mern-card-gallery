import { useEffect, useRef } from "react"

// shows the newly chosen file, or else the already uploaded photo (when editing)
const PhotoPreview = ({ photo, photoUrl }) => {
  const imgRef = useRef(null)

  useEffect(() => {
    if (!photo) return
    const url = URL.createObjectURL(photo)
    imgRef.current.src = url
    return () => URL.revokeObjectURL(url) // free the memory
  }, [photo])

  if (!photo && !photoUrl) return null

  return (
    <img ref={imgRef} src={photo ? undefined : photoUrl} alt="Selected photo preview"
      className="h-32 w-32 rounded border border-gray-300 object-cover" />
  )
}

export default PhotoPreview