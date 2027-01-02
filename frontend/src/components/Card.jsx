export default function Card({ title, description, image, action }) {
  return (
    <div className="rounded-lg border p-4 shadow-sm">
      <img src={image} alt="" className="h-32 w-full rounded object-cover" />
      <h2 className="mt-3 text-lg font-semibold">{title}</h2>
      <p className="text-gray-600">{description}</p>
      {action && <div className="mt-3 text-blue-700">{action}</div>}
    </div>
  )
}