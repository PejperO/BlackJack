/* Pliki gracza: zapis na dysk i wybranie pliku z dysku. Jedyne miejsce, które w tym celu dotyka strony. */

/** Większy plik to na pewno nie zapis gry. */
const MOST = 2 ** 20;
/** Jedno pole na całą grę, wpięte w stronę: odpięte Safari potrafi sprzątnąć, zanim ktoś wybierze plik. */
let input = null;

export const files = {
  /**
   * iPhone pokazuje arkusz udostępniania, więc plik można od razu wysłać na inne urządzenie albo odłożyć do Plików, a gra dodana
   * do ekranu początkowego nie ma tam jak pokazać pobranego. Każda inna przeglądarka odkłada plik tam, gdzie wszystkie pobrane.
   * Zwraca, jak poszło: 'shared', 'kept' albo '', gdy ktoś się rozmyślił.
   */
  async save(name, bytes) {
    const file = new File([bytes], name, { type: 'application/octet-stream' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return 'shared'; } catch (error) { if (error.name === 'AbortError') return ''; }
    }
    const link = document.createElement('a'), url = URL.createObjectURL(file);
    Object.assign(link, { href: url, download: name });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return 'kept';
  },

  /** Pyta o plik i podaje jego bajty. Kto się rozmyśli, nie dostaje nic. */
  open(done) {
    if (!input) {
      input = Object.assign(document.createElement('input'), { type: 'file', hidden: true }); // bez accept, bo telefony nie znają naszego rozszerzenia i wyszarzyłyby plik
      document.body.append(input);
    }
    input.value = ''; // ten sam plik wybrany drugi raz to też wybór
    input.onchange = async () => { const [file] = input.files; if (file) done(file.size > MOST ? new Uint8Array() : new Uint8Array(await file.arrayBuffer())); };
    input.click();
  },
};
