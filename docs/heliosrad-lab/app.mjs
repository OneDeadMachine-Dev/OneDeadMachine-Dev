import { Series } from './series.mjs'

const languages = ['en', 'el', 'ru']
const requested = new URLSearchParams(location.search).get('lang')
const lang = languages.includes(requested) ? requested : 'en'
const strings = {
  meta: ['Open engineering demo', 'Ανοιχτή τεχνική επίδειξη', 'Открытый инженерный стенд'],
  purpose: ['What stays visible when a DICOM transfer fails?', 'Τι παραμένει ορατό όταν διακόπτεται η μεταφορά DICOM;', 'Что останется на экране, если загрузка DICOM прервётся?'],
  series: ['Contrast phantom', 'Ομοίωμα αντίθεσης', 'Фантом контрастности'],
  select: ['Select a verified frame', 'Επίλεξε επαληθευμένη εικόνα', 'Выбери проверенный кадр'],
  experiment: ['Transfer simulator', 'Προσομοίωση μεταφοράς', 'Симулятор загрузки'],
  explain: ['Start a new transfer with a fault at frame 5. Retry and watch the request counter.', 'Ξεκίνα νέα μεταφορά με σφάλμα στην πέμπτη εικόνα. Δοκίμασε ξανά και δες τον αριθμό αιτημάτων.', 'Запусти новую загрузку со сбоем на пятом кадре. Затем возобнови её и проверь счётчик запросов.'],
  verified: ['Verified', 'Ελεγμένες', 'Проверено'],
  requestsLabel: ['Requests', 'Αιτήματα', 'Запросы'],
  missingLabel: ['Missing', 'Εκκρεμούν', 'Осталось'],
  outage: ['Cut connection', 'Διακοπή σύνδεσης', 'Оборвать связь'],
  corrupt: ['Corrupt frame', 'Αλλοίωση εικόνας', 'Повредить кадр'],
  recover: ['Retry missing frames', 'Λήψη μόνο των εικόνων που λείπουν', 'Догрузить недостающие кадры'],
  loading: ['Verifying SHA-256…', 'Έλεγχος SHA-256…', 'Проверяю SHA-256…'],
  interrupted: ['Transfer interrupted. Verified frames remain available.', 'Η μεταφορά διακόπηκε. Οι ελεγμένες εικόνες παραμένουν διαθέσιμες.', 'Связь прервалась. Проверенные кадры по-прежнему доступны.'],
  rejected: ['Integrity check failed. The invalid frame was excluded.', 'Ο έλεγχος ακεραιότητας απέτυχε. Η εικόνα απορρίφθηκε.', 'Проверка целостности не пройдена. Повреждённый кадр отклонён.'],
  complete: ['All 12 files verified. Select a frame or start a fault simulation.', 'Επαληθεύτηκαν και τα 12 αρχεία. Επίλεξε εικόνα ή ξεκίνα προσομοίωση βλάβης.', 'Все 12 файлов проверены. Выбери кадр или запусти имитацию сбоя.'],
  recovered: ['Series restored. Previously verified frames were reused.', 'Η σειρά αποκαταστάθηκε. Οι ελεγμένες εικόνες διατηρήθηκαν.', 'Серия восстановлена. Проверенные кадры не загружались повторно.'],
  error: ['Could not run the demo. Reload over HTTPS or localhost.', 'Η εκτέλεση απέτυχε. Δοκίμασε ξανά μέσω HTTPS ή localhost.', 'Не удалось запустить демо. Открой страницу по HTTPS или через localhost.'],
  notice: ['Synthetic data only. Not for clinical use.', 'Μόνο συνθετικά δεδομένα. Δεν προορίζεται για κλινική χρήση.', 'Данные синтетические. Для клинического применения стенд не предназначен.'],
  source: ['Source and tests', 'Κώδικας και δοκιμές', 'Код и тесты']
}
const t = key => strings[key][languages.indexOf(lang)]
const byId = id => document.getElementById(id)
document.documentElement.lang = lang
document.querySelectorAll('[data-key]').forEach(el => el.textContent = t(el.dataset.key))
document.querySelector('.lang a[lang="' + lang + '"]').setAttribute('aria-current', 'page')
byId('back').href = lang === 'en' ? '../index.html' : '../index-' + lang + '.html'

const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const buttons = []
let series

function render(n) {
  const pixels = series.pixels(n)
  if (!pixels) return
  const image = ctx.createImageData(256, 256)
  pixels.forEach((grey, i) => {
    const at = i * 4
    image.data[at] = image.data[at + 1] = image.data[at + 2] = grey
    image.data[at + 3] = 255
  })
  ctx.putImageData(image, 0, 0)
  byId('position').textContent = n + ' / 12'
  canvas.setAttribute('aria-label', t('series') + ' · ' + n)
  byId('file').href = 'fixtures/' + series.frames[n - 1].file
  byId('file').hidden = false
  buttons.forEach(b => b.removeAttribute('aria-current'))
  buttons[n - 1].setAttribute('aria-current', 'true')
}

function update(state) {
  byId('status').textContent = t(state)
  byId('status').dataset.state = state === 'recovered' ? 'complete' : state
  byId('requests').textContent = series.requests
  byId('valid').textContent = series.count + ' / 12'
  byId('missing').textContent = 12 - series.count
  byId('outage').disabled = byId('corrupt').disabled = state === 'loading'
  byId('recover').disabled = !['interrupted', 'rejected'].includes(state)
  buttons.forEach((b, i) => {
    b.disabled = !series.pixels(i + 1)
    b.classList.toggle('failed', !byId('recover').disabled && i === series.count)
  })
}

async function read(frame, fault) {
  const response = await fetch('fixtures/' + frame.file, {
    cache: 'no-store', signal: AbortSignal.timeout(15000)
  })
  if (!response.ok) throw new Error('Download failed')
  if (frame.number === 5 && fault === 'outage') {
    await response.body?.cancel()
    throw new Error('Simulated connection loss')
  }
  const bytes = new Uint8Array(await response.arrayBuffer())
  if (frame.number === 5 && fault === 'corrupt') bytes[bytes.length - 1] ^= 1
  return bytes
}

async function run(mode) {
  const retry = mode === 'recover'
  if (!retry) {
    series = new Series(series.frames)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    byId('file').hidden = true
    byId('position').textContent = '— / 12'
    buttons.forEach(b => b.removeAttribute('aria-current'))
  }
  update('loading')
  try {
    const result = await series.transfer(frame => read(frame, mode), n => {
      render(n)
      update('loading')
    })
    update(retry && result === 'complete' ? 'recovered' : result)
  } catch {
    update('error')
  }
}

async function start() {
  const response = await fetch('fixtures/manifest.json', {signal: AbortSignal.timeout(15000)})
  if (!response.ok) throw new Error('Manifest missing')
  series = new Series(await response.json())
  for (const frame of series.frames) {
    const button = document.createElement('button')
    button.textContent = frame.number
    button.addEventListener('click', () => render(frame.number))
    byId('frames').append(button)
    buttons.push(button)
  }
  for (const id of ['outage', 'corrupt', 'recover']) {
    byId(id).addEventListener('click', () => run(id))
  }
  await run('initial')
}

start().catch(() => { byId('status').textContent = t('error') })
