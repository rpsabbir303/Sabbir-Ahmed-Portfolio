export const RESUME_PDF_HREF = "/resume/MD_Sabbir_Ahmed_CV.pdf";
export const RESUME_PDF_FILENAME = "MD_Sabbir_Ahmed_CV.pdf";

export async function downloadResumePdf(): Promise<void> {
  const response = await fetch(RESUME_PDF_HREF);

  if (!response.ok) {
    throw new Error("Unable to download your resume PDF. Please try again.");
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = RESUME_PDF_FILENAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export async function previewResumePdf(): Promise<void> {
  const previewWindow = window.open(
    RESUME_PDF_HREF,
    "_blank",
    "noopener,noreferrer"
  );

  if (!previewWindow) {
    throw new Error(
      "Unable to open preview. Please allow popups and try again."
    );
  }
}
