// Reserves space so the page does not jump. Renders only once an AdSense ID is set.
export default function AdSlot({ label = "Advertisement" }: { label?: string }) {
  if (!process.env.NEXT_PUBLIC_ADSENSE_ID) return null;
  return <aside className="ad" aria-label={label}><ins className="adsbygoogle" style={{ display: "block" }} data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_ID} data-ad-format="auto" data-full-width-responsive="true" /></aside>;
}
