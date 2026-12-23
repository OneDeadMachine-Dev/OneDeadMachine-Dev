"""Build the fixed geometric phantom and a manifest from the encoded DICOM files."""
from hashlib import sha256
import json
from math import cos, pi, sin
from pathlib import Path
from uuid import NAMESPACE_URL, uuid5

from pydicom import dcmread
from pydicom.dataset import FileDataset, FileMetaDataset
from pydicom.uid import ExplicitVRLittleEndian, SecondaryCaptureImageStorage

ROOT = Path(__file__).parent / "fixtures"
SIDE = 256


def uid(key):
    return "2.25." + str(uuid5(NAMESPACE_URL, "https://onedeadmachine-dev.github.io/lab/" + key).int)


def phantom(index):
    """Rotate a contrast pattern and vary the radius of its central insert."""
    pixels = bytearray(SIDE * SIDE)
    for y in range(SIDE):
        for x in range(SIDE):
            d = (x - 127.5) ** 2 + (y - 127.5) ** 2
            if d < 113**2:
                pixels[y * SIDE + x] = 202 if d >= 110**2 else 90 + (x*13 + y*7 + x*y) % 9

    def disk(cx, cy, radius, level):
        for y in range(cy - radius, cy + radius + 1):
            for x in range(cx - radius, cx + radius + 1):
                if (x - cx)**2 + (y - cy)**2 <= radius**2:
                    pixels[y * SIDE + x] = level

    disk(128, 128, 43, 48)
    disk(128, 128, 41, 118)
    disk(128, 128, 30 - abs(6 - index) * 3, 155)
    for n in range(12):
        a = (n + (index - 1) / 12) * pi / 6
        cx, cy = round(128 + sin(a)*79), round(128 - cos(a)*79)
        disk(cx, cy, 15, 75)
        disk(cx, cy, 14, 16 + n*21)
    for row in range(3):
        for col in range(3):
            disk(118 + col*10, 118 + row*10, 4-row, 32)
    return bytes(pixels)


def encode(number):
    sop = uid(f"instance/{number}")
    path = ROOT / f"frame-{number:02}.dcm"
    meta = FileMetaDataset()
    meta.TransferSyntaxUID = ExplicitVRLittleEndian
    meta.MediaStorageSOPClassUID = SecondaryCaptureImageStorage
    meta.MediaStorageSOPInstanceUID = sop
    ds = FileDataset(str(path), {}, file_meta=meta, preamble=bytes(128))
    ds.SOPClassUID, ds.SOPInstanceUID = SecondaryCaptureImageStorage, sop
    ds.StudyInstanceUID, ds.SeriesInstanceUID = uid("study"), uid("series")
    ds.PatientName, ds.PatientID = "PHANTOM^SYNTHETIC", "LAB-001"
    ds.PatientBirthDate = ds.PatientSex = ds.ReferringPhysicianName = ""
    ds.StudyDate, ds.StudyTime = "20260101", "120000"
    ds.ContentDate, ds.ContentTime = ds.StudyDate, ds.StudyTime
    ds.StudyID, ds.AccessionNumber = "SYNTHETIC", ""
    ds.Modality, ds.ConversionType = "OT", "SYN"
    ds.Manufacturer = "HeliosRad Lab"
    ds.SeriesNumber, ds.InstanceNumber = 1, number
    ds.ImageType = ["DERIVED", "SECONDARY"]
    ds.BurnedInAnnotation = "NO"
    ds.PatientOrientation = ""
    ds.Rows = ds.Columns = SIDE
    ds.SamplesPerPixel, ds.PhotometricInterpretation = 1, "MONOCHROME2"
    ds.BitsAllocated = ds.BitsStored = 8
    ds.HighBit, ds.PixelRepresentation = 7, 0
    ds.PixelData = phantom(number)
    ds.save_as(path, enforce_file_format=True)

    decoded = dcmread(path)
    data = path.read_bytes()
    offset = len(data) - len(decoded.PixelData)
    if decoded.PixelData != ds.PixelData or data[offset:] != decoded.PixelData:
        raise ValueError("Unexpected pixel layout")
    return dict(file=path.name, number=int(decoded.InstanceNumber), uid=decoded.SOPInstanceUID,
                width=decoded.Columns, height=decoded.Rows, offset=offset,
                sha256=sha256(data).hexdigest())


if __name__ == "__main__":
    ROOT.mkdir(exist_ok=True)
    manifest = [encode(n) for n in range(1, 13)]
    (ROOT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
