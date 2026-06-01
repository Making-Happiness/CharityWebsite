export function classNames(...values) {
  return values.filter(Boolean).join(" ");
}

export function setDocumentMeta(title, description) {
  document.title = `${title} | Mother Theresa Home`;
  const meta = document.querySelector("meta[name='description']");
  if (meta) {
    meta.setAttribute("content", description);
  }
}
