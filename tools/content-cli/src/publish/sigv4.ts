// SK-123: AWS Signature Version 4 for the S3 API (R2 uses region "auto"). node:crypto only; no SDK.
// Tested against the vector of the AWS S3 documentation (test/publish.test.ts).
import { createHmac, createHash } from "node:crypto";

const hmac = (key: string | Buffer, data: string) => createHmac("sha256", key).update(data).digest();
const hex = (data: string | Buffer) => createHash("sha256").update(data).digest("hex");

/** RFC 3986 encoding of one path segment (S3: encoded once, "/" kept between segments). */
const encodeSegment = (segment: string) => encodeURIComponent(segment).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
export const canonicalPath = (pathname: string) => pathname.split("/").map(encodeSegment).join("/");

export type SignInput = {
  method: string;
  host: string;
  /** Decoded path starting with "/", e.g. "/bucket/assets/abc.webp". */
  pathname: string;
  query?: Record<string, string>;
  /** Extra headers to sign (any case); host, x-amz-date and x-amz-content-sha256 are added here. */
  headers?: Record<string, string>;
  /** sha256 hex of the body ("" body for GET/HEAD). */
  payloadSha256: string;
  accessKeyId: string;
  secretAccessKey: string;
  region: string;
  service?: string;
  /** Basic ISO 8601, e.g. 20130524T000000Z. */
  amzDate: string;
};

/** Headers to send (lowercase names), including Authorization. */
export function signRequest(input: SignInput): Record<string, string> {
  const service = input.service ?? "s3";
  const date = input.amzDate.slice(0, 8);
  const headers: Record<string, string> = {};
  for (const [name, value] of Object.entries(input.headers ?? {})) headers[name.toLowerCase()] = value.trim().replace(/\s+/g, " ");
  headers.host = input.host;
  headers["x-amz-date"] = input.amzDate;
  headers["x-amz-content-sha256"] = input.payloadSha256;
  const names = Object.keys(headers).sort();
  const canonicalHeaders = names.map((name) => `${name}:${headers[name]}\n`).join("");
  const signedHeaders = names.join(";");
  const query = Object.entries(input.query ?? {})
    .map(([k, v]) => [encodeSegment(k), encodeSegment(v)] as const)
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .map(([k, v]) => `${k}=${v}`)
    .join("&");
  const canonicalRequest = [input.method, canonicalPath(input.pathname), query, canonicalHeaders, signedHeaders, input.payloadSha256].join("\n");
  const scope = `${date}/${input.region}/${service}/aws4_request`;
  const stringToSign = ["AWS4-HMAC-SHA256", input.amzDate, scope, hex(canonicalRequest)].join("\n");
  const key = hmac(hmac(hmac(hmac(`AWS4${input.secretAccessKey}`, date), input.region), service), "aws4_request");
  const signature = createHmac("sha256", key).update(stringToSign).digest("hex");
  headers.authorization = `AWS4-HMAC-SHA256 Credential=${input.accessKeyId}/${scope},SignedHeaders=${signedHeaders},Signature=${signature}`;
  return headers;
}
