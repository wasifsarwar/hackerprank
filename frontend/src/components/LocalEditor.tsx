/// <reference types="vite/client" />

import { lazy, Suspense } from "react";
import MonacoEditor, { loader, type EditorProps } from "@monaco-editor/react";
import EditorWorker from "monaco-editor/esm/vs/editor/editor.worker.js?worker";

// Load the audited npm build before the React wrapper can start its default CDN loader.
const Editor = lazy(async () => {
  self.MonacoEnvironment = { getWorker: () => new EditorWorker() };
  const monaco = await import("monaco-editor");
  loader.config({ monaco });
  return { default: MonacoEditor };
});

export function LocalEditor(props: EditorProps) {
  return (
    <Suspense fallback={props.loading}>
      <Editor {...props} />
    </Suspense>
  );
}
