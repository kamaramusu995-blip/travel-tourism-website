import Image from "next/image";
import type { SceneKind } from "@/lib/destinations";
import SceneArt from "./SceneArt";

type Props = {
  /** Photo path in /public, e.g. "/images/tokeh.jpg". If missing, an illustration is drawn. */
  image?: string;
  credit?: string;
  scene: SceneKind;
  variant?: number;
  alt: string;
  /** Tells the browser how wide the picture will be, so it downloads a suitable size. */
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Shows a photo when one is provided, otherwise a matching illustration.
 * The parent element decides the size and shape (see .frame in globals.css).
 */
export default function Picture({ image, credit, scene, variant = 0, alt, sizes = "100vw", priority, className }: Props) {
  return (
    <div className={`frame ${className ?? ""}`}>
      {image ? (
        <Image src={image} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
      ) : (
        <SceneArt kind={scene} variant={variant} label={alt} />
      )}
      {image && credit ? <span className="frame-credit">Photo: {credit}</span> : null}
    </div>
  );
}
