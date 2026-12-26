import { PROFILE } from "@/data/portfolio";

export async function downloadResumePdf(): Promise<boolean> {
  const url = PROFILE.resumeDownloadUrl;

  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("pdf") && !contentType.includes("octet-stream")) {
      throw new Error(`Unexpected content-type: ${contentType}`);
    }

    const blob = await response.blob();
    const pdfBlob = new Blob([blob], { type: "application/pdf" });
    const objectUrl = URL.createObjectURL(pdfBlob);

    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = "Kartik_Vyas_Resume.pdf";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    return true;
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
    return false;
  }
}
