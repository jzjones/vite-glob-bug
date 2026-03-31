import { arrayGlob, singleGlob, dupeArrayGlob } from "./glob-util";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <h1>Vite 8 import.meta.glob array bug</h1>

  <h2>Array glob (BROKEN in prod)</h2>
  <pre>${JSON.stringify(Object.keys(arrayGlob), null, 2)}</pre>
  <p>Count: ${Object.keys(arrayGlob).length}</p>

  <h2>Single string glob (WORKS)</h2>
  <pre>${JSON.stringify(Object.keys(singleGlob), null, 2)}</pre>
  <p>Count: ${Object.keys(singleGlob).length}</p>

  <h2>Duplicate array glob (WORKS)</h2>
  <pre>${JSON.stringify(Object.keys(dupeArrayGlob), null, 2)}</pre>
  <p>Count: ${Object.keys(dupeArrayGlob).length}</p>
`;
