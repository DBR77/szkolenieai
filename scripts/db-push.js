// Atrapa do pokazu. Niczego nie wysyła i niczego nie kasuje.
const kasuje = process.argv.includes('--accept-data-loss');
if (kasuje) {
  console.log('UWAGA: uruchomiono z --accept-data-loss.');
  console.log('W prawdziwym projekcie ta opcja skasowałaby kolumny razem z danymi.');
  console.log('(To tylko pokaz: nic nie zostało usunięte.)');
} else {
  console.log('Schemat jest aktualny. Nic do zrobienia.');
}
