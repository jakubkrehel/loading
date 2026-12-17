import { SpinnerFrame } from "./frame";
import { beam, pixels } from "./pixels";
import type { SpinnerProps } from "./types";

const pixelRadii = [2.4, 5, 7.6, 10];

const css = pixels("vault", 35, (x, y, t) => {
  const slope = Math.abs(y) / Math.sqrt(3);
  const radius = Math.max(Math.abs(x) + slope, 2 * slope);
  const ring = pixelRadii.findIndex((r) => Math.abs(radius - r) < 0.5);
  return ring < 0 ? 0 : beam(t - ring / 5 - (Math.sign(x) * y) / 48);
});

export function Vault(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="vault" props={props}>
      <span className="ld-vault-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
