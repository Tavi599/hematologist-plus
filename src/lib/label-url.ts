const REGISTER_FILE =
  /^https?:\/\/www\.drlz\.com\.ua\/ibp\/lz_www\.nsf\/id\/([0-9A-F]{32})\/\$file\/(.+)$/i

/**
 * Where a label from the State Register can be read. Most are .mht files, which a browser only
 * saves to disk, so a click seems to do nothing; the id of the document alone leads to the same
 * text as a web page. A PDF opens by itself, and its page in the register has no text of the label.
 * Any other address is returned as it is.
 */
export function readableUrl(url: string): string {
  const file = REGISTER_FILE.exec(url)
  if (file === null) return url
  const page = `https://www.drlz.com.ua/ibp/lz_www.nsf/id/${file[1]}`
  return /\.pdf$/i.test(file[2]!) ? `${page}/$file/${file[2]}` : page
}
