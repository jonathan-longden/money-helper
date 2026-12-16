import { Capacitor } from "@capacitor/core";
import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

export const isNative = () => Capacitor.isNativePlatform();

// Android's WebView ignores <a download> and has no file sharing of its own,
// so the store app writes the file to its cache and opens the share sheet.
// Resolves false if the user backed out of it.
export async function shareTextFile(name, text, title) {
  const { uri } = await Filesystem.writeFile({
    path: name,
    data: text,
    directory: Directory.Cache,
    encoding: Encoding.UTF8,
  });
  try {
    await Share.share({ title, files: [uri] });
    return true;
  } catch (e) {
    if (/cancel/i.test(e?.message ?? "")) return false;
    throw e;
  }
}
