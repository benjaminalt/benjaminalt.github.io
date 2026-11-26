/* @retorquere/bibtex-parser points its `types` at dist/types/index.d.ts, but
   the published package does not contain that directory. Declare the part of
   the API the site uses. */
declare module '@retorquere/bibtex-parser' {
  export interface Entry {
    key: string;
    type: string;
    /** Parsed field values: strings, name lists for author/editor, and so on. */
    fields: Record<string, unknown>;
  }

  export interface Library {
    entries: Entry[];
  }

  export function parse(input: string, options?: Record<string, unknown>): Library;
}
