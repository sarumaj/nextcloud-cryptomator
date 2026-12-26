// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The integration in a real browser against a real Nextcloud with the test vault
// in /Vault (docs/developer.md, "Tests"): the view "Vaults" in Files finds it, refuses a
// wrong password, unlocks, browses in Files' own list, previews and downloads as
// Cryptomator wrote the files, creates a folder and uploads files (one in chunks,
// one replacing another, a folder with a folder in it), previews office documents
// in a sandboxed frame, renames, moves and deletes, copies and moves files of the
// person's into the vault (the moved originals deleted for good) and out of it
// again (a large one in parts), locks from the bar above, offers only its own
// actions on the vault's entries, opens a vault from the person's files (its
// notice, its menu) and with the file picker, and locks. Throughout, no request
// may carry what the server must not learn: the password, a decrypted name, a
// file's type (/core/mimeicon) or an entry's address; but for the exports, which
// put files decrypted into the person's files as asked. It also creates a vault,
// changes its password, shows its recovery key and sets a new password with it
// (the key never sent either), and repairs a damage with the health check. Files
// waiting in two inboxes of the vault are moved into it, by hand and as it is
// unlocked (a taken name kept beside, the plain copies deleted for good, a file
// still being written left), and an inbox is made from the vault's menu.
//
//   NC_URL=http://localhost NC_USER=admin NC_PASSWORD=... [APP_REPO=<this repository>] node tests/e2e/check.mjs

import { chromium } from 'playwright'
import { createHash, randomBytes } from 'node:crypto'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

// Office files for the previews, made with the app's own libraries (its node_modules).
const require = createRequire(join(process.env.APP_REPO || new URL('../..', import.meta.url).pathname, 'package.json'))
const JSZip = require('jszip')
const XLSX = require('xlsx')
import assert from 'node:assert/strict'

const base = process.env.NC_URL
const manifest = JSON.parse(readFileSync(new URL('../fixtures/vault-gcm.json', import.meta.url)))
const PASSWORD = manifest.password
const shots = process.env.SCREENSHOTS || ''
// What is uploaded into the vault: names and contents the server must not see.
const MARKER = 'plaintext-marker-' + randomBytes(8).toString('hex')
const UPLOADS = {
	'Notiz über ✓ Uploads.txt': Buffer.from(MARKER + ' first\n'),
	'big upload.bin': Buffer.concat([Buffer.from(MARKER), randomBytes(25 * 1024 * 1024)]),
}
const REPLACED = Buffer.from(MARKER + ' replaced\n')
const NESTED = Buffer.from(MARKER + ' nested\n')
// Every decrypted name in the vault: none may reach the server.
const RENAMED = 'großer Upload ✓.bin'
const FOLDER = 'Ordner Upload ✓'
const FOLDER_FILES = { 'b.txt': Buffer.from(MARKER + ' b\n'), 'sub/a.txt': Buffer.from(MARKER + ' a\n') }
const DOCX = 'Bericht über Tresore.docx'
const XLSX_NAME = 'Tabelle Tresor.xlsx'
const MORE = { md: 'Notizen ✓.md', zip: 'Archiv.zip', heic: 'Foto.heic', pptx: 'Folien.pptx', odp: 'Folien.odp', odt: 'Brief.odt' }
const LONG_FOLDER = 'a-very-long-name-'.repeat(10) + 'end-folder'
// Audio of two minutes (21 MB), streamed to the player (src/stream.js).
const AUDIO = 'Aufnahme ✓.wav'
const AUDIO_SECONDS = 120
// A "video" no browser plays: it must say so, not show a broken player.
const UNPLAYABLE = 'Kaputt ✓.mkv'
const NAMES = [...new Set([...Object.keys(manifest.entries).flatMap((path) => path.split('/')), ...Object.keys(UPLOADS), 'Neuer Ordner ✓', 'inside new.txt', RENAMED,
	FOLDER, DOCX, XLSX_NAME, AUDIO, UNPLAYABLE, ...Object.values(MORE)])]

const PPTX_PARTS = (text) => ({
	'[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="xml" ContentType="application/xml"/><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/></Types>',
	'ppt/presentation.xml': '<?xml version="1.0" encoding="UTF-8"?><p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><p:sldIdLst><p:sldId id="256" r:id="rId1"/></p:sldIdLst><p:sldSz cx="9144000" cy="5143500"/></p:presentation>',
	'ppt/_rels/presentation.xml.rels': '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide1.xml"/></Relationships>',
	'ppt/slides/slide1.xml': '<?xml version="1.0" encoding="UTF-8"?><p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="FFE4C4"/></a:solidFill></p:bgPr></p:bg><p:spTree>'
		+ '<p:sp><p:spPr><a:xfrm><a:off x="457200" y="457200"/><a:ext cx="8229600" cy="1143000"/></a:xfrm></p:spPr><p:txBody><a:p><a:r><a:rPr sz="3200" b="1"/><a:t>' + text + '</a:t></a:r></a:p></p:txBody></p:sp>'
		+ '</p:spTree></p:cSld></p:sld>',
})
const ODF_NS = 'xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0" xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" xmlns:draw="urn:oasis:names:tc:opendocument:xmlns:drawing:1.0" xmlns:svg="urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0"'
const ODT_PARTS = (text) => ({ mimetype: 'application/vnd.oasis.opendocument.text',
	'content.xml': '<?xml version="1.0" encoding="UTF-8"?><office:document-content ' + ODF_NS + '><office:body><office:text><text:h text:outline-level="1">Brief</text:h><text:p>' + text + '</text:p></office:text></office:body></office:document-content>' })
const ODP_PARTS = (text) => ({ mimetype: 'application/vnd.oasis.opendocument.presentation',
	'content.xml': '<?xml version="1.0" encoding="UTF-8"?><office:document-content ' + ODF_NS + '><office:automatic-styles><style:style style:name="dp1" style:family="drawing-page">'
		+ '<style:drawing-page-properties draw:fill="solid" draw:fill-color="#ffe4c4"/></style:style></office:automatic-styles><office:body><office:presentation><draw:page draw:style-name="dp1">'
		+ '<draw:frame svg:x="2cm" svg:y="2cm" svg:width="20cm" svg:height="3cm"><draw:text-box><text:p>' + text + '</text:p></draw:text-box></draw:frame>'
		+ '</draw:page></office:presentation></office:body></office:document-content>' })

async function zipOf(parts) {
	const zip = new JSZip()
	for (const [name, content] of Object.entries(parts)) {
		zip.file(name, content)
	}
	return zip.generateAsync({ type: 'nodebuffer' })
}

async function makeDocx(text) {
	const zip = new JSZip()
	zip.file('[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
		+ '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
		+ '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
	zip.file('_rels/.rels', '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
		+ '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
	zip.file('word/document.xml', '<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
		+ '<w:body><w:p><w:r><w:t>' + text + '</w:t></w:r></w:p></w:body></w:document>')
	return zip.generateAsync({ type: 'nodebuffer' })
}

function makeXlsx(text) {
	const book = XLSX.utils.book_new()
	XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet([['Spalte', 'Wert'], [text, 42]]), 'Blatt 1')
	return XLSX.write(book, { type: 'buffer', bookType: 'xlsx' })
}
/** A WAV file of a 440 Hz tone: 16-bit stereo PCM, 44.1 kHz, which every browser plays. */
function makeWav(seconds) {
	const rate = 44100
	const frames = rate * seconds
	const data = Buffer.alloc(frames * 4)
	for (let i = 0; i < frames; i++) {
		const value = Math.round(Math.sin(2 * Math.PI * 440 * i / rate) * 8000)
		data.writeInt16LE(value, i * 4)
		data.writeInt16LE(value, i * 4 + 2)
	}
	const header = Buffer.alloc(44)
	header.write('RIFF', 0)
	header.writeUInt32LE(36 + data.length, 4)
	header.write('WAVEfmt ', 8)
	header.writeUInt32LE(16, 16)
	header.writeUInt16LE(1, 20)
	header.writeUInt16LE(2, 22)
	header.writeUInt32LE(rate, 24)
	header.writeUInt32LE(rate * 4, 28)
	header.writeUInt16LE(4, 32)
	header.writeUInt16LE(16, 34)
	header.write('data', 36)
	header.writeUInt32LE(data.length, 40)
	return Buffer.concat([header, data])
}
const sha = (data) => createHash('sha256').update(data).digest('hex')
const OWN_ACTIONS = ['cryptomator-vaults-open', 'cryptomator-vaults-download', 'cryptomator-vaults-lock',
	'cryptomator-vaults-rename', 'cryptomator-vaults-move', 'cryptomator-vaults-export', 'cryptomator-vaults-delete']
// Files of the person's, outside the vault, to be copied and moved into it (their
// names and contents are no secret before), and the folder exports go to.
const IMPORT_FOLDER = 'Einfuhr ✓'
const IMPORT_FILES = { 'x.txt': Buffer.from('imported x\n'), 'tief/y.txt': Buffer.from('imported y\n') }
const COPIED = 'Kopie ✓.txt'
const COPIED_DATA = Buffer.from('copied into the vault\n')
const EXPORTS = 'Ausfuhr'
// Two inboxes of the vault (docs/inbox.md), filled as Harvester fills them: plain
// files, no secret before they are moved; both into the vault's top, so that the
// file of the same name in each is kept twice.
const INBOX_A = 'Eingang A'
const INBOX_B = 'Eingang B'
const INBOX_FILES = { [INBOX_A + '/Heft 1.txt']: Buffer.from('issue 1 from A\n'), [INBOX_A + '/Jahrgang/Heft 2.txt']: Buffer.from('issue 2 from A\n'),
	[INBOX_B + '/Heft 1.txt']: Buffer.from('issue 1 from B\n') }
const INBOX_MARKER = '.cryptomator-inbox.json'
// The name a moved file gets beside one of the same name exists only in the vault.
NAMES.push('Heft 1 (2).txt')
let inboxFilled = 0
// A vault made in the browser; its passwords and recovery key, which the server must not see.
const NEW_VAULT = 'Neuer Tresor ✓'
const NEW_PASSWORDS = ['erstes-' + randomBytes(6).toString('hex'), 'zweites-' + randomBytes(6).toString('hex'), 'drittes-' + randomBytes(6).toString('hex')]
const recoveryKeys = []
// The test vault's root directory (its keys are fixed), for a damage the health check repairs.
const ROOT_DIR = 'Vault/d/GY/RUUGMH75F7XKVA6NBMB5JVN2VZV67Q'
// The person's files over WebDAV, as the test's account.
const auth = 'Basic ' + Buffer.from(process.env.NC_USER + ':' + process.env.NC_PASSWORD).toString('base64')
const dav = (method, path, body, headers = {}) => fetch(base + '/remote.php/dav/files/' + encodeURIComponent(process.env.NC_USER) + '/'
	+ path.split('/').map(encodeURIComponent).join('/'), { method, body, headers: { Authorization: auth, ...headers } })
// Requests made while exporting: they carry decrypted names and contents, as asked.
const exporting = []

// Web Crypto needs a secure origin: HTTPS, or the test Nextcloud at http://localhost.
const browser = await chromium.launch()
const page = await browser.newPage({ acceptDownloads: true, viewport: { width: 1280, height: 800 } })
const problems = []
const sent = []
const consoleLines = []
page.on('pageerror', (error) => problems.push('page error: ' + error.message))
page.on('console', (message) => consoleLines.push(message.type() + ': ' + message.text()))
page.on('request', (request) => sent.push({ url: decodeURIComponent(request.url()), body: request.postDataBuffer() ?? Buffer.alloc(0), exporting: exporting.length > 0 }))

const step = (text) => console.log('·', text)
process.on('uncaughtException', async (error) => {
	const where = (error.stack || '').split('\n').find((line) => line.includes('check.mjs')) || ''
	console.error(error.message.split('\n').slice(0, 6).join('\n'), where.trim(), '\nproblems:', problems, '\nconsole:', consoleLines.filter((line) => /^(error|warning)/.test(line)).slice(-10))
	if (shots) await page.screenshot({ path: shots + '/failure.png', fullPage: true }).catch(() => {})
	process.exit(1)
})
// Files shows a name's extension in an element of its own, whitespace between.
const exact = (name) => {
	const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
	const dot = name.lastIndexOf('.')
	const pattern = dot > 0 ? escape(name.slice(0, dot)) + '\\s*' + escape(name.slice(dot)) : escape(name)
	return new RegExp('^\\s*' + pattern + '\\s*$')
}
const row = (name) => page.locator('tr[data-cy-files-list-row]').filter({
	has: page.locator('.files-list__row-name-text', { hasText: exact(name) }),
})
// Files renders only the rows near the visible ones: back to the top for one not there.
async function reveal(name) {
	if (await row(name).count() === 0) {
		await page.evaluate(() => document.querySelectorAll('.files-list, .app-content').forEach((element) => element.scrollTo(0, 0)))
	}
}
const openName = async (name) => {
	await reveal(name)
	return row(name).locator('[data-cy-files-list-row-name-link]').click()
}
// The actions offered on an entry: those shown in its row and those of its menu.
async function rowActions(name) {
	await reveal(name)
	const inline = await row(name).locator('[data-cy-files-list-row-action]:visible')
		.evaluateAll((items) => items.map((item) => item.getAttribute('data-cy-files-list-row-action')))
	await row(name).locator('[data-cy-files-list-row-actions] button[aria-haspopup]').last().click()
	const menu = page.locator('[role="menu"]:visible [data-cy-files-list-row-action]')
	await menu.first().waitFor()
	return [...inline, ...await menu.evaluateAll((items) => items.map((item) => item.getAttribute('data-cy-files-list-row-action')))]
}

step('sign in')
await page.goto(base + '/login')
await page.fill('#user', process.env.NC_USER)
await page.fill('#password', process.env.NC_PASSWORD)
await page.click('button[type=submit]')
await page.waitForURL(/apps/)
sent.length = 0

step('two inboxes of the vault are filled (their files wait two minutes after their upload)')
for (const folder of [INBOX_A, INBOX_A + '/Jahrgang', INBOX_B]) {
	assert.ok((await dav('MKCOL', folder)).ok, 'MKCOL ' + folder)
}
assert.ok((await dav('PUT', INBOX_A + '/' + INBOX_MARKER, JSON.stringify({ version: 1, vault: '/Vault', target: '/', from: 'Harvester job "Mag"', job: 1 }))).ok)
assert.ok((await dav('PUT', INBOX_B + '/' + INBOX_MARKER, JSON.stringify({ version: 1, vault: '/Vault/' }))).ok)
for (const [name, data] of Object.entries(INBOX_FILES)) {
	assert.ok((await dav('PUT', name, data)).ok, 'PUT ' + name)
}
inboxFilled = Date.now()

step('"Vaults" in the app menu leads to the view in Files, which lists the vault')
await page.goto(base + '/index.php/apps/cryptomator_vaults/')
await page.waitForURL(/apps\/files\/cryptomator-vaults/)
await row('Vault').waitFor()
if (shots) await page.screenshot({ path: shots + '/vaults.png' })

step('opening it asks for the password, in a form password managers know; a wrong one is refused')
await openName('Vault')
const account = page.locator('.cryptomator-dialog input[autocomplete=username]')
assert.equal(await account.inputValue(), '/Vault', 'the vault\'s folder as the user name')
assert.equal(await page.locator('.cryptomator-dialog input[type=password]').getAttribute('autocomplete'), 'current-password')
if (shots) await page.screenshot({ path: shots + '/unlock.png' })
await page.locator('.cryptomator-dialog input[type=password]').fill('not the password')
await page.locator('.cryptomator-dialog button[type=submit]').click()
await page.locator('.cryptomator-dialog .cryptomator-notice--error', { hasText: 'Wrong password.' }).waitFor()

step('the right one shows the vault in Files\' list')
await page.locator('.cryptomator-dialog input[type=password]').fill(PASSWORD)
await page.locator('.cryptomator-dialog button[type=submit]').click()
await row('hello.txt').waitFor()
const names = (await page.locator('.files-list__row-name-text').allTextContents()).map((name) => name.trim().replace(/\s+(\.[^.\s]+)$/, '$1'))
for (const name of Object.keys(manifest.entries).filter((path) => !path.includes('/'))) {
	assert.ok(names.includes(name), `lists ${name}: ${names.join(', ')}`)
}
if (shots) await page.screenshot({ path: shots + '/folder.png' })

step('only the vault\'s own actions are offered on its entries')
const fileActions = await rowActions('hello.txt')
await page.keyboard.press('Escape')
assert.deepEqual(fileActions.filter((id) => !OWN_ACTIONS.includes(id)), [], `actions on a file: ${fileActions}`)
assert.ok(fileActions.includes('cryptomator-vaults-download'), `download offered: ${fileActions}`)

step('a text file is previewed')
await openName('hello.txt')
assert.equal(await page.locator('.cryptomator-preview--text').textContent(), 'Hello, vault!\n')
if (shots) await page.screenshot({ path: shots + '/preview.png' })
await page.locator('.cryptomator-dialog__close').click()

step('folders open in Files, the breadcrumbs show their names, the address none')
await openName('Docs & Stuff')
await openName('inner')
await row('deep.txt').waitFor()
const crumbs = await page.locator('[data-cy-files-content-breadcrumbs]').textContent()
assert.ok(crumbs.includes('Docs & Stuff') && crumbs.includes('inner'), `breadcrumbs: ${crumbs}`)
const address = decodeURIComponent(page.url())
assert.ok(!NAMES.some((name) => address.includes(name)), `the address names nothing: ${address}`)
if (shots) await page.screenshot({ path: shots + '/nested.png' })
await openName('deep.txt')
assert.equal(await page.locator('.cryptomator-preview--text').textContent(), 'nested\n')
await page.locator('.cryptomator-dialog__close').click()

step('a download is the file Cryptomator wrote')
await page.goBack()
await page.goBack()
await row('chunks.bin').waitFor()
await rowActions('chunks.bin')
const [download] = await Promise.all([page.waitForEvent('download'), page.locator('[data-cy-files-list-row-action="cryptomator-vaults-download"]:visible').click()])
const chunks = []
for await (const chunk of await download.createReadStream()) chunks.push(chunk)
assert.equal(createHash('sha256').update(Buffer.concat(chunks)).digest('hex'), manifest.entries['chunks.bin'].sha256)

step('a new folder is created in the vault')
const listAction = async (name) => {
	const inline = page.getByRole('button', { name })
	if (await inline.count()) {
		return inline.first().click()
	}
	await page.locator('.files-list__header-actions button[aria-haspopup]').first().click()
	return page.getByRole('menuitem', { name }).click()
}
await listAction(/New folder/)
await page.locator('.cryptomator-dialog input[type=text]').fill('Neuer Ordner ✓')
await page.locator('.cryptomator-dialog button[type=submit]').click()
await row('Neuer Ordner ✓').waitFor()

// Files handed to the browser from disk: large buffers take long through the protocol.
async function upload(files) {
	const folder = join(tmpdir(), 'upload-' + randomBytes(4).toString('hex'))
	mkdirSync(folder, { recursive: true })
	const paths = Object.entries(files).map(([name, buffer]) => {
		writeFileSync(join(folder, name), buffer)
		return join(folder, name)
	})
	const [chooser] = await Promise.all([page.waitForEvent('filechooser'), listAction(/Upload files/)])
	await chooser.setFiles(paths, { timeout: 120000 })
}
const finished = () => page.locator('.cryptomator-dialog .cryptomator-notice').filter({ hasText: /uploaded/ }).last().waitFor({ timeout: 180000 })

step('files are uploaded, encrypted in the browser and checked (a large one in chunks)')
await upload(UPLOADS)
await finished()
const summary = await page.locator('.cryptomator-dialog .cryptomator-notice').last().textContent()
assert.match(summary, /2 uploaded and checked/, summary)
await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
await row('big upload.bin').waitFor()
await openName('Notiz über ✓ Uploads.txt')
assert.equal(await page.locator('.cryptomator-preview--text').textContent(), MARKER + ' first\n')
await page.locator('.cryptomator-dialog__close').click()

step('audio is streamed: played and sought in ranges, its bytes never leaving the browser')
const wav = makeWav(AUDIO_SECONDS)
await upload({ [AUDIO]: wav })
await finished()
await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
await row(AUDIO).waitFor()
const davReads = []
const streamAnswers = []
const onDavRead = (request) => {
	if (request.method() === 'GET' && request.url().includes('/remote.php/dav/files/')) {
		davReads.push(request.headers().range ?? null)
	}
}
const onStreamAnswer = (response) => {
	if (response.url().includes('/js/stream/')) {
		streamAnswers.push({ url: response.url(), worker: response.fromServiceWorker(), status: response.status() })
	}
}
page.on('request', onDavRead)
page.on('response', onStreamAnswer)
await openName(AUDIO)
await page.locator('iframe.cryptomator-preview--stream').waitFor({ timeout: 30000 })
// The player in the worker's page, which runs no script: driven from the Files page, whose
// policy refuses page.waitForFunction (a string evaluated), so polled.
const duration = await page.evaluate(() => new Promise((resolve, reject) => {
	const started = Date.now()
	const check = () => {
		const element = document.querySelector('iframe.cryptomator-preview--stream')?.contentDocument?.querySelector('audio')
		if (element?.error) {
			reject(new Error('media error ' + element.error.code))
		} else if (element && element.readyState >= 1) {
			resolve(element.duration)
		} else if (Date.now() - started > 60000) {
			reject(new Error('the player did not load the audio within 60 s'))
		} else {
			setTimeout(check, 200)
		}
	}
	check()
}))
assert.ok(Math.abs(duration - AUDIO_SECONDS) < 1, `the player sees the whole length: ${duration}`)
const sought = await page.evaluate((to) => new Promise((resolve, reject) => {
	const element = document.querySelector('iframe.cryptomator-preview--stream').contentDocument.querySelector('audio')
	element.addEventListener('error', () => reject(new Error('media error ' + element.error?.code)), { once: true })
	element.addEventListener('seeked', () => {
		// Sought, and the bytes there decoded.
		const check = () => (element.readyState >= 2 ? resolve(element.currentTime) : setTimeout(check, 100))
		check()
	}, { once: true })
	element.currentTime = to
}), AUDIO_SECONDS - 10)
assert.ok(Math.abs(sought - (AUDIO_SECONDS - 10)) < 1, `sought near the end: ${sought}`)
if (shots) await page.screenshot({ path: shots + '/preview-audio.png' })
step('… and downloaded, streamed as well')
const [audioDownload] = await Promise.all([page.waitForEvent('download'), page.locator('.cryptomator-dialog__head button', { hasText: 'Download' }).click()])
const audioChunks = []
for await (const chunk of await audioDownload.createReadStream()) audioChunks.push(chunk)
assert.equal(sha(Buffer.concat(audioChunks)), sha(wav), 'the download is the file')
assert.equal(audioDownload.suggestedFilename(), AUDIO)
const frameUrl = await page.locator('iframe.cryptomator-preview--stream').getAttribute('src')
await page.locator('.cryptomator-dialog__close').click()
page.off('request', onDavRead)
page.off('response', onStreamAnswer)
assert.ok(davReads.length > 0 && davReads.every((range) => /^bytes=\d+-\d+$/.test(range ?? '')), `only ranges read: ${davReads}`)
assert.ok(streamAnswers.some(({ status }) => status === 206), `the player read in ranges: ${JSON.stringify(streamAnswers)}`)
assert.ok(streamAnswers.every(({ worker }) => worker), `every stream URL answered by the worker: ${JSON.stringify(streamAnswers)}`)
// A closed file's URL answers that it is no longer open.
const closed = await page.evaluate((src) => new Promise((resolve) => {
	const frame = document.createElement('iframe')
	frame.hidden = true
	frame.src = src
	frame.addEventListener('load', () => {
		resolve(frame.contentDocument?.body?.textContent ?? '')
		frame.remove()
	})
	document.body.append(frame)
}), frameUrl)
assert.match(closed, /no longer open/, closed)
step('… and a video the browser cannot play says so')
await upload({ [UNPLAYABLE]: randomBytes(200 * 1024) })
await finished()
await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
await openName(UNPLAYABLE)
await page.locator('.cryptomator-dialog .cryptomator-notice--error', { hasText: 'cannot play this file' }).waitFor({ timeout: 30000 })
await page.locator('.cryptomator-dialog__close').click()

step('a taken name is replaced only when asked')
await upload({ 'Notiz über ✓ Uploads.txt': REPLACED })
await page.locator('.cryptomator-dialog button', { hasText: /^Replace$/ }).click()
await finished()
await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
await openName('Notiz über ✓ Uploads.txt')
assert.equal(await page.locator('.cryptomator-preview--text').textContent(), MARKER + ' replaced\n')
await page.locator('.cryptomator-dialog__close').click()

step('a file is uploaded into the new folder')
await openName('Neuer Ordner ✓')
await upload({ 'inside new.txt': NESTED })
await finished()
await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
await row('inside new.txt').waitFor()
step('an entry is renamed (back in the browser to the vault\'s top, still in Vaults)')
await page.goBack()
await row('big upload.bin').waitFor()
assert.match(page.url(), /\/apps\/files\/cryptomator-vaults(\/\d+)?\?dir=\/v[0-9a-f]+$/, `back stays in Vaults: ${page.url()}`)
await rowActions('big upload.bin')
await page.locator('[data-cy-files-list-row-action="cryptomator-vaults-rename"]:visible').click()
await page.locator('.cryptomator-dialog input[type=text]').fill(RENAMED)
await page.locator('.cryptomator-dialog button[type=submit]').click()
await row(RENAMED).waitFor()
assert.equal(await row('big upload.bin').count(), 0)

step('a folder is moved into another, the chooser offering neither it nor what is in it')
await rowActions('Docs & Stuff')
await page.locator('[data-cy-files-list-row-action="cryptomator-vaults-move"]:visible').click()
const chooser = page.locator('.cryptomator-dialog')
assert.ok(await chooser.locator('button.cryptomator-folders__item', { hasText: 'Docs & Stuff' }).isDisabled(), 'the folder being moved cannot be the target')
await chooser.locator('button.cryptomator-folders__item', { hasText: 'Neuer Ordner ✓' }).click()
await chooser.locator('.cryptomator-crumbs [aria-current]', { hasText: 'Neuer Ordner ✓' }).waitFor()
await chooser.getByRole('button', { name: 'Move here' }).click()
await row('Docs & Stuff').waitFor({ state: 'detached' })
await openName('Neuer Ordner ✓')
await openName('Docs & Stuff')
await openName('inner')
await openName('deep.txt')
assert.equal(await page.locator('.cryptomator-preview--text').textContent(), 'nested\n')
await page.locator('.cryptomator-dialog__close').click()
await page.goBack()
await page.goBack()
await page.goBack()
await row(RENAMED).waitFor()

step('a link and a folder with a file in it are deleted, after asking')
for (const name of ['link-to-hello', LONG_FOLDER]) {
	await rowActions(name)
	await page.locator('[data-cy-files-list-row-action="cryptomator-vaults-delete"]:visible').click()
	await page.locator('.cryptomator-dialog button', { hasText: /^Delete$/ }).click()
	await row(name).waitFor({ state: 'detached' })
}

step('a folder is uploaded with what is in it')
const folderOnDisk = join(tmpdir(), 'folder-upload')
rmSync(folderOnDisk, { recursive: true, force: true })
for (const [name, data] of Object.entries(FOLDER_FILES)) {
	mkdirSync(join(folderOnDisk, FOLDER, name, '..'), { recursive: true })
	writeFileSync(join(folderOnDisk, FOLDER, name), data)
}
{
	const [chooser] = await Promise.all([page.waitForEvent('filechooser'), listAction(/Upload folder/)])
	await chooser.setFiles(join(folderOnDisk, FOLDER))
}
await finished()
await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
await openName(FOLDER)
await row('b.txt').waitFor()
await openName('sub')
await openName('a.txt')
assert.equal(await page.locator('.cryptomator-preview--text').textContent(), MARKER + ' a\n')
await page.locator('.cryptomator-dialog__close').click()
// Back twice, the folder's first request held until the vault's top is shown: Files
// shows the listing that resolves last, so the one it left (and aborted) must not
// replace the vault's top once it gets its answer.
{
	const DAV = '**/remote.php/dav/files/**'
	let release
	const released = new Promise((resolve) => { release = resolve })
	let seen
	const holding = new Promise((resolve) => { seen = resolve })
	let held = false
	const hold = async (route) => {
		if (!held && route.request().method() === 'PROPFIND') {
			held = true
			seen()
			await released
		}
		await route.continue()
	}
	// The vault's requests not yet answered, to know when the folder's listing is done.
	const pending = new Set()
	let last = Date.now()
	const started = (request) => {
		if (request.url().includes('/remote.php/dav/files/')) {
			pending.add(request)
			last = Date.now()
		}
	}
	const ended = (request) => {
		if (pending.delete(request)) {
			last = Date.now()
		}
	}
	page.on('request', started)
	page.on('requestfinished', ended)
	page.on('requestfailed', ended)
	await page.route(DAV, hold)
	await page.goBack()
	let timer
	await Promise.race([holding, new Promise((resolve, reject) => {
		timer = setTimeout(() => reject(new Error('Back to the folder requested no listing')), 30000)
	})])
	clearTimeout(timer)
	await page.goBack()
	await row(RENAMED).waitFor()
	release()
	// Done: no request open for a second (the listing decrypts between its requests).
	const deadline = Date.now() + 30000
	while (pending.size > 0 || Date.now() - last < 1000) {
		assert.ok(Date.now() < deadline, 'the folder\'s listing ends')
		await page.waitForTimeout(100)
	}
	await page.unroute(DAV, hold)
	page.off('request', started)
	page.off('requestfinished', ended)
	page.off('requestfailed', ended)
	assert.ok(await row(RENAMED).isVisible(), 'the vault\'s top is still shown after the folder left was listed')
	assert.equal(await row('b.txt').count(), 0, 'the folder left is not shown in its place')
}

step('office documents are previewed in the browser, in a frame without scripts or network')
const DOCX_DATA = await makeDocx(MARKER + ' im Bericht')
const XLSX_DATA = makeXlsx(MARKER + ' in der Tabelle')
await upload({ [DOCX]: DOCX_DATA, [XLSX_NAME]: XLSX_DATA })
await finished()
await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
for (const [name, text] of [[DOCX, ' im Bericht'], [XLSX_NAME, ' in der Tabelle']]) {
	await openName(name)
	const frame = page.locator('iframe.cryptomator-preview--document')
	await frame.waitFor({ timeout: 60000 })
	assert.equal(await frame.getAttribute('sandbox'), '', 'no scripts, no origin of its own')
	await page.frameLocator('iframe.cryptomator-preview--document').locator('body', { hasText: MARKER + text }).waitFor()
	if (shots) await page.screenshot({ path: shots + '/preview-' + name.split('.').pop() + '.png' })
	await page.locator('.cryptomator-dialog__close').click()
}

step('Markdown, ZIP, HEIC, pptx, odp and odt are previewed in the browser too')
const MORE_DATA = {
	[MORE.md]: Buffer.from('# Notizen\n\n**' + MARKER + ' im Markdown** und [ein Link](https://example.com)\n'),
	[MORE.zip]: await zipOf({ ['innen/' + MARKER + '.txt']: 'x' }),
	[MORE.heic]: readFileSync(new URL('../fixtures/sample.heic', import.meta.url)),
	[MORE.pptx]: await zipOf(PPTX_PARTS(MARKER + ' auf der Folie')),
	[MORE.odp]: await zipOf(ODP_PARTS(MARKER + ' in Impress')),
	[MORE.odt]: await zipOf(ODT_PARTS(MARKER + ' im Brief')),
}
await upload(MORE_DATA)
await finished()
await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
const framed = page.frameLocator('iframe.cryptomator-preview--document')
for (const [name, text] of [[MORE.md, MARKER + ' im Markdown'], [MORE.zip, 'innen/' + MARKER + '.txt'], [MORE.pptx, MARKER + ' auf der Folie'],
	[MORE.odp, MARKER + ' in Impress'], [MORE.odt, MARKER + ' im Brief']]) {
	await openName(name)
	await page.locator('iframe.cryptomator-preview--document').waitFor({ timeout: 60000 })
	assert.equal(await page.locator('iframe.cryptomator-preview--document').getAttribute('sandbox'), '', name + ': sandboxed')
	await framed.locator('body', { hasText: text }).waitFor()
	assert.equal(await framed.locator('[href]').count(), 0, name + ': no links')
	if (name === MORE.pptx || name === MORE.odp) {
		const background = await framed.locator('.slide').first().evaluate((slide) => getComputedStyle(slide).backgroundColor)
		assert.equal(background, 'rgb(255, 228, 196)', name + ': the slide\'s background')
	}
	if (shots) await page.screenshot({ path: shots + '/preview-' + name.split('.').pop() + '.png' })
	await page.locator('.cryptomator-dialog__close').click()
}
await openName(MORE.heic)
const picture = page.locator('.cryptomator-dialog img.cryptomator-preview')
await picture.waitFor({ timeout: 60000 })
assert.ok(await picture.evaluate((image) => image.decode().then(() => image.naturalWidth === 96 && image.naturalHeight === 64)), 'the HEIC picture decoded, 96 by 64')
await page.locator('.cryptomator-dialog__close').click()

step('files of the person\'s are copied and moved into the vault; moved originals are deleted for good')
for (const folder of [IMPORT_FOLDER, IMPORT_FOLDER + '/tief', EXPORTS]) {
	assert.ok((await dav('MKCOL', folder)).ok, 'MKCOL ' + folder)
}
for (const [name, data] of [...Object.entries(IMPORT_FILES).map(([name, data]) => [IMPORT_FOLDER + '/' + name, data]), [COPIED, COPIED_DATA]]) {
	assert.ok((await dav('PUT', name, data)).ok, 'PUT ' + name)
}
// The picker: the entries are chosen by their checkboxes, the button says what happens.
async function pickInto(names, button) {
	await listAction(/Add from your files/)
	const picker = page.getByRole('dialog', { name: /Copy or move into the vault/ })
	for (const name of names) {
		await picker.locator('tr', { hasText: name }).locator('input[type=checkbox]').check({ force: true })
	}
	if (shots) await page.screenshot({ path: shots + '/import-picker.png' })
	await picker.getByRole('button', { name: button }).click()
	await page.locator('.cryptomator-dialog .cryptomator-notice').filter({ hasText: /uploaded/ }).last().waitFor({ timeout: 180000 })
	if (shots) await page.screenshot({ path: shots + '/import-done.png' })
	const text = await page.locator('.cryptomator-dialog').textContent()
	await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
	return text
}
assert.match(await pickInto([COPIED], 'Copy into the vault'), /1 uploaded and checked/)
assert.ok((await dav('PROPFIND', COPIED, undefined, { Depth: '0' })).status === 207, 'a copied original stays')
const moved = await pickInto([IMPORT_FOLDER], 'Move into the vault')
assert.match(moved, /2 uploaded and checked/, moved)
assert.match(moved, /Original deleted for good/, moved)
assert.equal((await dav('PROPFIND', IMPORT_FOLDER, undefined, { Depth: '0' })).status, 404, 'the moved original is gone')
{
	const trash = await fetch(base + '/remote.php/dav/trashbin/' + encodeURIComponent(process.env.NC_USER) + '/trash/', { method: 'PROPFIND', headers: { Authorization: auth, Depth: '1' },
		body: '<?xml version="1.0"?><d:propfind xmlns:d="DAV:" xmlns:nc="http://nextcloud.org/ns"><d:prop><nc:trashbin-original-location/></d:prop></d:propfind>' })
	assert.ok(!(await trash.text()).includes(IMPORT_FOLDER), 'nor among the deleted files')
}
await openName(COPIED)
assert.equal(await page.locator('.cryptomator-preview--text').textContent(), COPIED_DATA.toString())
await page.locator('.cryptomator-dialog__close').click()
await openName(IMPORT_FOLDER)
await openName('tief')
await openName('y.txt')
assert.equal(await page.locator('.cryptomator-preview--text').textContent(), IMPORT_FILES['tief/y.txt'].toString())
await page.locator('.cryptomator-dialog__close').click()
await page.goBack()
await page.goBack()
await row(RENAMED).waitFor()

step('files waiting in an inbox are offered as the vault is unlocked, moved into it, and their plain copies deleted for good')
// What was uploaded just now waits; the inboxes' files have waited long enough.
assert.ok((await dav('PUT', INBOX_A + '/frisch.txt', Buffer.from('still arriving\n'))).ok)
await new Promise((resolve) => setTimeout(resolve, Math.max(0, inboxFilled + 125 * 1000 - Date.now())))
async function relock() {
	await page.locator('.cryptomator-banner--unlocked button', { hasText: 'Lock' }).click()
	await row('Vault').waitFor()
	await openName('Vault')
	await page.locator('.cryptomator-dialog input[type=password]').fill(PASSWORD)
	await page.locator('.cryptomator-dialog button[type=submit]').click()
	await row('hello.txt').waitFor()
}
await relock()
const noticeA = page.locator('.cryptomator-banner--inbox', { hasText: '/' + INBOX_A })
await noticeA.waitFor()
assert.match(await noticeA.textContent(), /2 files from Harvester job "Mag" are waiting in “\/Eingang A”.*1 more is still being written/)
assert.match(await page.locator('.cryptomator-banner--inbox', { hasText: '/' + INBOX_B }).textContent(), /1 file is waiting in “\/Eingang B”/)
if (shots) await page.screenshot({ path: shots + '/inbox.png' })
await noticeA.getByRole('button', { name: 'Move into the vault' }).click()
await page.locator('.cryptomator-dialog .cryptomator-notice').filter({ hasText: /uploaded/ }).last().waitFor({ timeout: 60000 })
{
	const text = await page.locator('.cryptomator-dialog').textContent()
	assert.match(text, /2 uploaded and checked\. Plain copies deleted for good: 2\./, text)
	await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
}
assert.equal((await dav('PROPFIND', INBOX_A + '/Heft 1.txt', undefined, { Depth: '0' })).status, 404, 'the plain copy is gone')
assert.equal((await dav('PROPFIND', INBOX_A + '/Jahrgang', undefined, { Depth: '0' })).status, 404, 'the folder it emptied too')
assert.equal((await dav('PROPFIND', INBOX_A + '/' + INBOX_MARKER, undefined, { Depth: '0' })).status, 207, 'the marker stays')
assert.equal((await dav('PROPFIND', INBOX_A + '/frisch.txt', undefined, { Depth: '0' })).status, 207, 'the file still being written stays')
{
	const trash = await fetch(base + '/remote.php/dav/trashbin/' + encodeURIComponent(process.env.NC_USER) + '/trash/', { method: 'PROPFIND', headers: { Authorization: auth, Depth: '1' },
		body: '<?xml version="1.0"?><d:propfind xmlns:d="DAV:" xmlns:nc="http://nextcloud.org/ns"><d:prop><nc:trashbin-original-location/></d:prop></d:propfind>' })
	assert.ok(!(await trash.text()).includes(INBOX_A), 'nor among the deleted files')
}
await page.locator('.cryptomator-banner--inbox', { hasText: '/' + INBOX_B }).waitFor()
assert.equal(await noticeA.count(), 0, 'nothing ready waits in the first inbox')

step('with the setting on, an inbox is moved as the vault is unlocked; a taken name is kept beside')
await page.locator('.cryptomator-inbox-auto input[type=checkbox]').check()
await relock()
await page.locator('.cryptomator-dialog .cryptomator-notice').filter({ hasText: /uploaded/ }).last().waitFor({ timeout: 60000 })
{
	const text = await page.locator('.cryptomator-dialog').textContent()
	assert.match(text, /Encrypted and checked as “Heft 1 \(2\)\.txt”/, text)
	assert.match(text, /1 uploaded and checked\. Plain copies deleted for good: 1\./, text)
	await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
}
assert.equal((await dav('PROPFIND', INBOX_B + '/Heft 1.txt', undefined, { Depth: '0' })).status, 404)
for (const [name, data] of [['Heft 1.txt', INBOX_FILES[INBOX_A + '/Heft 1.txt']], ['Heft 1 (2).txt', INBOX_FILES[INBOX_B + '/Heft 1.txt']]]) {
	await openName(name)
	assert.equal(await page.locator('.cryptomator-preview--text').textContent(), data.toString())
	await page.locator('.cryptomator-dialog__close').click()
}
await openName('Jahrgang')
await openName('Heft 2.txt')
assert.equal(await page.locator('.cryptomator-preview--text').textContent(), INBOX_FILES[INBOX_A + '/Jahrgang/Heft 2.txt'].toString())
await page.locator('.cryptomator-dialog__close').click()
await page.goBack()
await row(RENAMED).waitFor()
await page.evaluate(() => window.localStorage.clear())

step('an inbox is made from the vault\'s menu: a folder beside it, with the marker')
await page.locator('[data-cy-files-navigation-item="cryptomator-vaults"] a').first().click()
await row('Vault').waitFor()
await rowActions('Vault')
await page.locator('[data-cy-files-list-row-action="cryptomator-vaults-make-inbox"]:visible').click()
assert.equal(await page.locator('.cryptomator-dialog input[name=folder]').inputValue(), '/Vault inbox')
await page.locator('.cryptomator-dialog input[name=from]').fill('Test')
await page.locator('.cryptomator-dialog button[type=submit]').click()
await page.locator('.cryptomator-dialog').waitFor({ state: 'detached' })
{
	const response = await dav('GET', 'Vault inbox/' + INBOX_MARKER)
	assert.equal(response.status, 200)
	assert.deepEqual(await response.json(), { version: 1, vault: '/Vault', target: '/', from: 'Test' })
}
await openName('Vault')
await row(RENAMED).waitFor()

step('entries are exported decrypted into the person\'s files: copied (a large one in parts) and moved')
async function exportTo(name, button) {
	await rowActions(name)
	await page.locator('[data-cy-files-list-row-action="cryptomator-vaults-export"]:visible').click()
	const picker = page.getByRole('dialog', { name: /decrypted to/ })
	await picker.getByRole('button', { name: button }).waitFor()
	// The picker opens where it was last: in the folder, after the first export.
	await picker.getByText('No files in here').or(picker.locator('tr', { hasText: EXPORTS })).first().waitFor()
	if (await picker.locator('tr', { hasText: EXPORTS }).count()) {
		await picker.locator('tr', { hasText: EXPORTS }).locator('td').first().click()
	}
	await picker.locator('nav, .breadcrumb, [class*="breadcrumb"]', { hasText: EXPORTS }).first().waitFor()
	if (shots) await page.screenshot({ path: shots + '/export-picker.png' })
	exporting.push(name)
	await picker.getByRole('button', { name: button }).click()
	await page.locator('.cryptomator-dialog .cryptomator-notice').filter({ hasText: /exported/ }).last().waitFor({ timeout: 180000 })
	exporting.pop()
	const text = await page.locator('.cryptomator-dialog').textContent()
	await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
	return text
}
const copiedOut = await exportTo(RENAMED, 'Copy here')
assert.match(copiedOut, /1 exported and checked/, copiedOut)
{
	const response = await dav('GET', EXPORTS + '/' + RENAMED)
	assert.equal(sha(Buffer.from(await response.arrayBuffer())), sha(UPLOADS['big upload.bin']), 'the large file, decrypted')
}
await row(RENAMED).waitFor()
const movedOut = await exportTo(IMPORT_FOLDER, 'Move here')
assert.match(movedOut, /2 exported and checked/, movedOut)
assert.match(movedOut, /Removed from the vault/, movedOut)
await row(IMPORT_FOLDER).waitFor({ state: 'detached' })
for (const [name, data] of Object.entries(IMPORT_FILES)) {
	const response = await dav('GET', EXPORTS + '/' + IMPORT_FOLDER + '/' + name)
	assert.equal(Buffer.from(await response.arrayBuffer()).toString(), data.toString(), 'exported ' + name)
}

step('a new vault is created in the browser, opened, and its recovery key shown')
await page.locator('[data-cy-files-navigation-item="cryptomator-vaults"] a').first().click()
await row('Vault').waitFor()
await listAction(/New vault/)
{
	const picker = page.getByRole('dialog', { name: /Where should the new vault go/ })
	await picker.getByRole('button', { name: 'Create the vault here' }).click()
}
const form = page.locator('.cryptomator-dialog form')
await form.locator('input[name=name]').fill(NEW_VAULT)
await form.locator('input[name=password]').fill(NEW_PASSWORDS[0])
await form.locator('input[name=repeated]').fill(NEW_PASSWORDS[0] + 'x')
await form.locator('button[type=submit]').click()
await page.locator('.cryptomator-dialog .cryptomator-notice--error', { hasText: 'differ' }).waitFor()
await form.locator('input[name=repeated]').fill(NEW_PASSWORDS[0])
await form.locator('button[type=submit]').click()
await page.locator('.cryptomator-recovery-key').waitFor({ timeout: 60000 })
recoveryKeys.push((await page.locator('.cryptomator-recovery-key').textContent()).trim())
assert.equal(recoveryKeys[0].split(' ').length, 44, 'a recovery key of 44 words')
if (shots) await page.screenshot({ path: shots + '/recovery-key.png' })
await page.locator('.cryptomator-dialog button', { hasText: 'Done' }).click()
await page.locator('.cryptomator-banner--unlocked').waitFor()
for (const name of ['masterkey.cryptomator', 'vault.cryptomator', 'd']) {
	assert.equal((await dav('PROPFIND', NEW_VAULT + '/' + name, undefined, { Depth: '0' })).status, 207, 'the new vault has ' + name)
}

// The vault's menu in Vaults: its maintenance.
async function maintain(action) {
	await page.locator('[data-cy-files-navigation-item="cryptomator-vaults"] a').first().click()
	await row(NEW_VAULT).waitFor()
	await rowActions(NEW_VAULT)
	await page.locator('[data-cy-files-list-row-action="' + action + '"]:visible').click()
	return page.locator('.cryptomator-dialog form')
}

step('its password is changed; the vault opens with the new one only')
{
	const change = await maintain('cryptomator-vaults-change-password')
	await change.locator('input[name=old]').fill(NEW_PASSWORDS[0])
	await change.locator('input[name=password]').fill(NEW_PASSWORDS[1])
	await change.locator('input[name=repeated]').fill(NEW_PASSWORDS[1])
	await change.locator('button[type=submit]').click()
	await page.getByText('is changed', { exact: false }).first().waitFor({ timeout: 60000 })
	assert.equal((await dav('PROPFIND', NEW_VAULT, undefined, { Depth: '1' }).then((response) => response.text())).match(/masterkey\.cryptomator\.[0-9A-F]{8}\.bkup/g)?.length > 0, true, 'the old key file kept as Cryptomator keeps it')
	await rowActions(NEW_VAULT)
	await page.locator('[data-cy-files-list-row-action="cryptomator-vaults-lock"]:visible').click()
	await openName(NEW_VAULT)
	await page.locator('.cryptomator-dialog input[type=password]').fill(NEW_PASSWORDS[0])
	await page.locator('.cryptomator-dialog button[type=submit]').click()
	await page.locator('.cryptomator-dialog .cryptomator-notice--error', { hasText: 'Wrong password.' }).waitFor()
	await page.locator('.cryptomator-dialog input[type=password]').fill(NEW_PASSWORDS[1])
	await page.locator('.cryptomator-dialog button[type=submit]').click()
	await page.locator('.cryptomator-banner--unlocked').waitFor()
}

step('its recovery key is shown again after the password, the same')
{
	const show = await maintain('cryptomator-vaults-recovery-key')
	await show.locator('input[name=password]').fill(NEW_PASSWORDS[1])
	await show.locator('button[type=submit]').click()
	await page.locator('.cryptomator-recovery-key').waitFor({ timeout: 60000 })
	assert.equal((await page.locator('.cryptomator-recovery-key').textContent()).trim(), recoveryKeys[0])
	await page.locator('.cryptomator-dialog button', { hasText: 'Done' }).click()
}

step('the recovery key sets a new password; a wrong one is refused')
{
	const reset = await maintain('cryptomator-vaults-reset-password')
	const words = recoveryKeys[0].split(' ')
	await reset.locator('textarea[name=key]').fill([...words.slice(0, -1), words.at(-1) === 'ad' ? 'ah' : 'ad'].join(' '))
	await reset.locator('input[name=password]').fill(NEW_PASSWORDS[2])
	await reset.locator('input[name=repeated]').fill(NEW_PASSWORDS[2])
	await reset.locator('button[type=submit]').click()
	await page.locator('.cryptomator-dialog .cryptomator-notice--error', { hasText: 'recovery key' }).waitFor()
	await reset.locator('textarea[name=key]').fill(recoveryKeys[0])
	await reset.locator('button[type=submit]').click()
	await page.getByText('has a new password').first().waitFor({ timeout: 60000 })
}

step('the health check finds a damage of the test vault and repairs it as Cryptomator would')
assert.ok((await dav('DELETE', ROOT_DIR + '/dirid.c9r')).ok, 'the root directory\'s ID backup removed')
await page.locator('[data-cy-files-navigation-item="cryptomator-vaults"] a').first().click()
await rowActions('Vault')
await page.locator('[data-cy-files-list-row-action="cryptomator-vaults-health"]:visible').click()
await page.locator('.cryptomator-findings li').first().waitFor({ timeout: 60000 })
assert.equal(await page.locator('.cryptomator-findings li').count(), 1)
assert.match(await page.locator('.cryptomator-findings').textContent(), /spare copy of its ID/)
if (shots) await page.screenshot({ path: shots + '/health.png' })
await page.locator('.cryptomator-dialog button', { hasText: /^Repair 1$/ }).click()
await page.getByText('The vault is healthy').waitFor({ timeout: 60000 })
await page.locator('.cryptomator-dialog button', { hasText: 'Close' }).click()
assert.equal((await dav('PROPFIND', ROOT_DIR + '/dirid.c9r', undefined, { Depth: '0' })).status, 207, 'written again')

// For the check with Cryptomator's own library afterwards (docs/developer.md, "Tests").
if (process.env.EXPECTED_OUT) {
	const expected = {}
	for (const [path, value] of Object.entries(manifest.entries)) {
		if (path === 'link-to-hello' || path.startsWith(LONG_FOLDER)) {
			continue
		}
		expected[path.startsWith('Docs & Stuff') ? 'Neuer Ordner ✓/' + path : path] = value
	}
	writeFileSync(process.env.EXPECTED_OUT, JSON.stringify({
		...expected,
		'Notiz über ✓ Uploads.txt': { sha256: sha(REPLACED), size: REPLACED.length, type: 'file' },
		[RENAMED]: { sha256: sha(UPLOADS['big upload.bin']), size: UPLOADS['big upload.bin'].length, type: 'file' },
		'Neuer Ordner ✓': { type: 'dir' },
		'Neuer Ordner ✓/inside new.txt': { sha256: sha(NESTED), size: NESTED.length, type: 'file' },
		[FOLDER]: { type: 'dir' },
		[FOLDER + '/sub']: { type: 'dir' },
		...Object.fromEntries(Object.entries(FOLDER_FILES).map(([name, data]) => [FOLDER + '/' + name, { sha256: sha(data), size: data.length, type: 'file' }])),
		[DOCX]: { sha256: sha(DOCX_DATA), size: DOCX_DATA.length, type: 'file' },
		[XLSX_NAME]: { sha256: sha(XLSX_DATA), size: XLSX_DATA.length, type: 'file' },
		...Object.fromEntries(Object.entries(MORE_DATA).map(([name, data]) => [name, { sha256: sha(data), size: data.length, type: 'file' }])),
		[COPIED]: { sha256: sha(COPIED_DATA), size: COPIED_DATA.length, type: 'file' },
		'Heft 1.txt': { sha256: sha(INBOX_FILES[INBOX_A + '/Heft 1.txt']), size: INBOX_FILES[INBOX_A + '/Heft 1.txt'].length, type: 'file' },
		'Heft 1 (2).txt': { sha256: sha(INBOX_FILES[INBOX_B + '/Heft 1.txt']), size: INBOX_FILES[INBOX_B + '/Heft 1.txt'].length, type: 'file' },
		Jahrgang: { type: 'dir' },
		'Jahrgang/Heft 2.txt': { sha256: sha(INBOX_FILES[INBOX_A + '/Jahrgang/Heft 2.txt']), size: INBOX_FILES[INBOX_A + '/Jahrgang/Heft 2.txt'].length, type: 'file' },
	}))
}

step('an unlocked vault offers Lock in its menu and in the bar above its list; opening it again asks')
await page.locator('[data-cy-files-navigation-item="cryptomator-vaults"] a').first().click()
await row('Vault').waitFor()
const vaultActions = await rowActions('Vault')
assert.ok(vaultActions.includes('cryptomator-vaults-lock'), `lock offered: ${vaultActions}`)
await page.keyboard.press('Escape')
await openName('Vault')
await page.locator('.cryptomator-banner--unlocked').waitFor()
if (shots) await page.screenshot({ path: shots + '/lockbar.png' })
await page.locator('.cryptomator-banner--unlocked button', { hasText: 'Lock' }).click()
await row('Vault').waitFor()
assert.equal(await page.locator('.cryptomator-banner--unlocked').count(), 0)
await openName('Vault')
await page.locator('.cryptomator-dialog input[type=password]').waitFor()
await page.locator('.cryptomator-dialog button', { hasText: 'Cancel' }).click()
await page.getByText('Vault is locked').waitFor()
assert.equal(await row('hello.txt').count(), 0, 'no decrypted names after the lock')

step('the vault\'s folder in the person\'s files is recognised: a notice offers to open it')
await page.goto(base + '/index.php/apps/files/files?dir=/Vault')
await row('vault.cryptomator').waitFor()
await page.locator('.cryptomator-banner').waitFor()
if (shots) await page.screenshot({ path: shots + '/banner.png' })
await page.goto(base + '/index.php/apps/files/files?dir=/Vault/d')
await page.locator('tr[data-cy-files-list-row]').first().waitFor()
assert.equal(await page.locator('.cryptomator-banner').count(), 0, 'no notice outside a vault\'s folder')
await page.goBack()
await page.locator('.cryptomator-banner button').click()
await page.locator('.cryptomator-dialog input[type=password]').waitFor()
await page.locator('.cryptomator-dialog button', { hasText: 'Cancel' }).click()

step('"Open vault" on its vault.cryptomator in the person\'s files')
await page.goto(base + '/index.php/apps/files/files?dir=/Vault')
await row('vault.cryptomator').waitFor()
const plainActions = await rowActions('vault.cryptomator')
assert.ok(plainActions.includes('cryptomator-vaults-open-vault'), `open vault offered: ${plainActions}`)
await page.locator('[data-cy-files-list-row-action="cryptomator-vaults-open-vault"]:visible').click()
await page.locator('.cryptomator-dialog input[type=password]').fill(PASSWORD)
await page.locator('.cryptomator-dialog button[type=submit]').click()
await row('hello.txt').waitFor()

step('"Open a vault folder …" chooses one with Nextcloud\'s file picker')
await page.locator('[data-cy-files-navigation-item="cryptomator-vaults"] a').first().click()
await listAction(/Open a vault folder/)
const picker = page.getByRole('dialog', { name: /Choose a vault/ })
await picker.getByText('Vault', { exact: true }).first().click()
await picker.getByRole('button', { name: 'Open vault' }).click()
await row('hello.txt').waitFor()

step('nothing the server must not learn left the browser')
await browser.close()
const leaks = sent.filter(({ url, body, exporting: asked }) => {
	if (asked) {
		return false
	}
	const text = url + '\n' + body.toString('utf8')
	return text.includes(PASSWORD) || NEW_PASSWORDS.some((password) => text.includes(password)) || recoveryKeys.some((key) => text.includes(key) || text.includes(key.split(' ').slice(0, 4).join(' ')))
		|| text.includes('/core/mimeicon') || text.includes('/apps/cryptomator_vaults/cryptomator-vaults')
		|| NAMES.some((name) => text.includes(name)) || body.includes(MARKER)
})
assert.deepEqual(leaks.map(({ url }) => url), [], 'requests the server must not see')
assert.ok(sent.some(({ url }) => url.includes('/remote.php/dav/files/')), 'the files came over WebDAV')
assert.deepEqual(problems, [], 'errors in the page')
console.log(`ok: ${sent.length} requests, none with the password, a decrypted name or content, a file type or an entry's address`)
