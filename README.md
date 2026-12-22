# BidFlat Auditor

Check Excel security questionnaires and commercial RFPs before handing them to a reviewer. Find gaps, spot repeated questions across tabs and export a compliance matrix without uploading the workbook.

**Live demo** · [bidflat-auditor.vercel.app](https://bidflat-auditor.vercel.app/) (zero login, zero file upload, includes a 1-click three-tab sample).

## Try it offline

Download the repository, run `npm ci` once to copy `fflate.js` (`0.8.4`, MIT) and build `sample.xlsx` locally, then open `index.html` in Chrome and select **Run a three-tab sample audit** (or choose `sample.xlsx` to exercise the real parser with the same nine questions). No frontend bundler or backend is needed.

1. Choose a trusted, unencrypted `.xlsx` up to 5 MB. BidFlat reads selected workbook XML in memory with bundled [fflate](https://github.com/101arrowz/fflate) and a 12 MB expanded XML limit.
2. Use one header row per sheet. Question, Request, Prompt or Requirement take priority over Description and Item. Include Answer or Response (plural and Vendor variants work). Evidence, Reference or Source is optional. Check the tab count for skipped sheets.
3. Filter by review status or one of six suggested domains. Missing evidence includes sheets without an evidence column. Formulas are never evaluated. Review marked cells manually, including questions excluded from duplicate matching.
4. Export all matching rows, regardless of filters, to a CSV with sheet, row, question, answer, evidence, status, domain and cross-tab duplicate flag. Potential formula prefixes are escaped.

Repeated questions are counted once across distinct tabs after normalizing Unicode, case, punctuation and spacing. Reworded questions may be missed. Keyword suggestions and presence checks cannot establish accuracy or compliance.

## Privacy and optional waitlist

Audits, filters, savings calculations and CSV exports make no network requests. Verify this in the browser Network panel after the page loads. The local file works offline.

On the HTTPS site, **Join waitlist** posts only five answers and an email address as JSON to the same-origin `/api/waitlist`. Keep sensitive information out of the form. Entries are used for product planning and updates and expire after 365 days. Save the private deletion code shown on success. Enter it under **Delete my waitlist entry** to send a deletion request to the same endpoint. Anyone with the code can delete that entry. Never post it in a public issue.

## Development

Run `npm ci` and `npm test` with Node.js 24 and Chrome installed. Set `CHROME` to the browser executable if it differs from `/usr/bin/google-chrome`. Tests use mocked storage and intercepted browser requests.

The optional serverless handler needs server-only `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Never put secrets in browser assets. Each action allows five validated requests per hashed IP per ten minutes. A storage failure returns 503.

## License

[MIT](LICENSE). The bundled fflate library has its own [MIT notice](fflate-LICENSE).
