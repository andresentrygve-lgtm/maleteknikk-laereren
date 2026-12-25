// Oppgavebanken. Sluttprøvene ligger i sluttprover.js, som bare finnes i din egen kopi
// (lærerens materiale deles ikke). Uten den fila bruker appen bare genererte oppgaver.
import { BEGREP_FASIT } from "./fasit.js";
export { BEGREP_FASIT };

let exams = [];
try {
  ({ EXAMS: exams } = await import("./sluttprover.js"));
} catch (e) {
  if (e.code !== "ERR_MODULE_NOT_FOUND") throw e;
}
export const EXAMS = exams;

for (const ex of EXAMS) for (const o of ex.oppgaver) { o.examId = ex.id; o.examTittel = ex.tittel; }

export const BANK_TASKS = EXAMS.flatMap((e) => e.oppgaver);
