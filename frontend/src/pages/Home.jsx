import Hero from '../components/Hero'
import Card from '../components/Card'

const placeholder =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='200'><rect width='400' height='200' fill='lightgray'/></svg>"

export default function Home() {
  return (
    <>
      <Hero />
      <div className="grid gap-6 p-6 md:grid-cols-2">
        <Card title="Simple explanations" description="Read notices in easy language." image={placeholder} />
        <Card title="Deadline tracking" description="Keep important dates in one place." image={placeholder} />
      </div>
    </>
  )
}