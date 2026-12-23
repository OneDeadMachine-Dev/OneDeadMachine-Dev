[← Gennady Prigodsky](https://github.com/OneDeadMachine-Dev)

# HeliosRad · Island Clinic

**What happens when a radiologist loses the connection halfway through comparing two CT scans?**

I designed HeliosRad for a scenario I’d like to test with small imaging centres in Greece. A technologist acquires images locally, a radiologist reads them remotely, and the next doctor may take over before the report is finished.

The source is private. This is an engineering prototype tested on synthetic studies. It has not been clinically validated and is not intended for patient care.

**[Try HeliosRad Lab](https://onedeadmachine-dev.github.io/OneDeadMachine-Dev/heliosrad-lab/)** · [Source and tests](https://github.com/OneDeadMachine-Dev/OneDeadMachine-Dev/tree/main/docs/heliosrad-lab)

The lab is a standalone example of transfer recovery using a geometric phantom. It contains no private workstation code.

## Keeping the current scan visible

In an early version, one failed download could clear all the series the viewer had already loaded. A doctor who lost access to a previous scan could also lose sight of the current one.

The viewer now tracks each series separately. It keeps verified images in memory and checks each DICOM instance against the expected identifiers. The workstation flags incomplete series. The doctor can continue drafting while finalisation is blocked. Changing users clears the image cache.

## Testing the handover

I built a local simulator with a browser client, a gateway and a stand-in for a hospital information system. Two radiologists, a technologist, a referring physician and an administrator take part through separate test roles. The exercise combines browser actions with API calls.

| What I interrupted | What I checked |
| --- | --- |
| Retrieval of the previous CT | The current scan stayed visible through a 90-second outage. On retry, all 88 requested objects belonged to the previous study. |
| Acknowledgement of an autosave | The client read the saved copy back. A competing edit was rejected and the second reader’s text stayed available for review. |
| Delivery of a critical finding | A successful HL7 acknowledgement left the clinical contact task open until the radiologist recorded the recipient and read-back. |
| A shift change with a report still open | The incoming doctor received the original preliminary text. The outgoing session lost access after revocation. |

The exercise covered an accelerated eight-hour shift with 14 new two-view X-ray orders. The network outage ran in real time. A continuous eight-hour endurance run and testing with a clinic’s own equipment are still ahead.

## Engineering details

| Area | Technologies |
| --- | --- |
| Viewer and reporting | TypeScript, React, WebAssembly image codecs |
| Gateway and storage | Node.js, Fastify, PostgreSQL, SQLite for local exercises |
| Interoperability | DICOMweb, Orthanc, selected HL7 v2 and FHIR R4 workflows |
| Testing | Vitest, Playwright, synthetic DICOM studies, fault simulation |

## What I want to learn from clinicians

When a study is delayed, how does a technologist find out which image is missing, who has accepted the case and when to call the next doctor? Those are the questions I’d like to test with a small imaging team using fictional cases.
