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

/**
 * Search of «Ліки Контроль» (likicontrol.com.ua) for one trade name: its price in pharmacies and
 * its analogues. Only a link: the database itself is sold, so nothing of it is copied here. The
 * search takes the query as the bare query string and may miss a name with ® in it.
 */
export function likiControlUrl(trade: string): string {
  const cut = trade.split(/[®™/(<{[]/)[0]!.trim()
  const query = cut.length < 3 ? trade : cut
  return `https://likicontrol.com.ua/${encodeURIComponent('пошук-ліків')}/?${encodeURIComponent(query)}`
}
