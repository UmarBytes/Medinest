import Link from "next/link";
import { Hero } from "@/components/sections";
export default function NotFound() { return <Hero tone="mint" title="We can't find that page" text="The link may be old or mistyped."><Link href="/" className="btn">Back to home</Link></Hero>; }
