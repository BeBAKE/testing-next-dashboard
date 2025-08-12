export const dynamic = "force-dynamic"

export default async function Customers() {
  const wait = await new Promise( r =>setTimeout(r,2000))
  return <div>Customer</div>;
}

