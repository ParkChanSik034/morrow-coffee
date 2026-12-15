import Image from "next/image";

export function Photo({ photo, sizes, eager = false }: {
  photo: { src: string; alt: string }; sizes: string; eager?: boolean;
}) {
  return (
    <div className="photo">
      {photo.src && <Image src={photo.src} alt={photo.alt} sizes={sizes} fill preload={eager} />}
    </div>
  );
}

