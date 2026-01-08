/**
 * Downloads a file from the given URL and triggers a download in the browser.
 * @param url
 * @param filename
 */

export const downloadFile = async (url: string, filename: string) => {
  const downloadUrl = `/api/downloadFile?url=${encodeURIComponent(
    url
  )}&name=${encodeURIComponent(filename)}`;

  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
