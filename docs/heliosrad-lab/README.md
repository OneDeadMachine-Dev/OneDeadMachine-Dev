# HeliosRad Lab

[Run the demo](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/heliosrad-lab/) · [Ελληνικά](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/heliosrad-lab/?lang=el) · [Русский](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/heliosrad-lab/?lang=ru)

What should stay on screen when one image in a series fails to arrive?

This standalone engineering example uses 12 generated DICOM Secondary Capture instances. It contains no patient data or private HeliosRad code. **For education only. Do not use for clinical decisions.**

## Reproduce a failure

1. Choose **Cut connection** or **Corrupt frame**. Each starts a fresh transfer. The first option cancels the fifth response before consuming its body. The second flips one bit in a local copy.
2. Inspect frames 1–4. The fifth frame is unavailable. Four images remain readable even though the transfer stopped.
3. Select **Retry missing frames**. The network panel should show requests for frames 5–12 only. The final counter reads 13, including the failed attempt.

## Read the implementation

- [generate.py](generate.py) draws a rotating grayscale phantom, writes DICOM Part 10 files with pydicom and reads them back to record their layout and SHA-256 digests.
- [series.mjs](series.mjs) verifies each entire file against its expected manifest entry before exposing any pixels. Verified frames stay in memory until a new simulation or reload.
- [app.mjs](app.mjs) renders the selected frame with Canvas and simulates the two faults in the browser. It has no upload endpoint, telemetry or external runtime dependencies.
- [series.test.mjs](series.test.mjs) covers recovery, corrupt input, swapped instances, concurrent retries and manifest constraints.

The reader only supports the bundled unsigned 8-bit MONOCHROME2 fixtures in Explicit VR Little Endian. Offsets come from the generator. The manifest is trusted and served alongside the files. Checksums detect accidental corruption and mix-ups. They cannot authenticate a compromised origin. Recovery here operates at the instance level within one browser session.

## Run locally

From this directory, use Node.js 22 or newer for the tests and Python 3 for a local server.

```sh
node --test series.test.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory ..
```

Open [localhost](http://127.0.0.1:8080/heliosrad-lab/). Web Crypto requires localhost or HTTPS.

## Regenerate the fixtures

The checked-in files work without Python packages. To reproduce them in a Python 3.12 virtual environment, run the following from this directory.

```sh
python -m pip install pydicom==3.0.1
python generate.py
node --test series.test.mjs
git diff --exit-code -- fixtures/
```
