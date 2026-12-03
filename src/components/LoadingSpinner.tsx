export default function LoadingSpinner() {
  return (
    <div className="animate-spin rounded-full border-4 border-gray-500 border-t-accent"
    style={{width:40, height:40}}
    role="status"
    aria-label="Loading"/>
  )
}