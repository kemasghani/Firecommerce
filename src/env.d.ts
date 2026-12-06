interface ImportMetaEnv {
  /** Optional endpoint that receives Core Web Vitals beacons (JSON POST). */
  readonly PUBLIC_VITALS_ENDPOINT?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
