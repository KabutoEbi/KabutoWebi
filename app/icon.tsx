import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const image = await readFile(
    path.join(process.cwd(), "public/images/tab_icon.jpg"),
  );

  return new ImageResponse(
    <img
      alt=""
      src={`data:image/jpeg;base64,${image.toString("base64")}`}
      width={size.width}
      height={size.height}
      style={{ borderRadius: "50%" }}
    />,
    size,
  );
}
