import Link from "next/link"

import { pillClass } from "./pill"
import { BrandedCta } from "./branded-cta"
import { GithubStarButton } from "./github-star-button"

export function SdkCta() {
  return (
    <BrandedCta
      title="Start shipping."
      description="Seven days free. Five minutes to first odds. Read the docs and start building."
    >
      <Link href="/docs" className={pillClass("dark")}>
        Read the docs
      </Link>
      <GithubStarButton />
    </BrandedCta>
  )
}
