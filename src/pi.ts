/** Options accepted by the subset of Pi's command executor used by this package. */
export interface PiExecOptions {
  signal?: AbortSignal;
  timeout?: number;
  cwd?: string;
}

/** Result returned by Pi's command executor. */
export interface PiExecResult {
  stdout: string;
  stderr: string;
  code: number;
  killed: boolean;
}

/**
 * Minimal structural contract required from Pi's extension API.
 *
 * Keeping this local avoids installing the complete Pi agent just to import a
 * type. Pi's ExtensionAPI remains assignable because it implements this exact
 * `exec` method shape.
 */
export interface PiExtensionAPI {
  exec(command: string, args: string[], options?: PiExecOptions): Promise<PiExecResult>;
}
