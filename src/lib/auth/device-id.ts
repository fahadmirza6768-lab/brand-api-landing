import FingerprintJS from "@fingerprintjs/fingerprintjs"

const DEVICE_ID_STORAGE_KEY = "brandapi_device_id"

let fingerprintPromise: Promise<string> | null = null

function createDeviceId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

async function createFingerprintDeviceId() {
  if (typeof window === "undefined") {
    return createDeviceId()
  }

  fingerprintPromise ??= FingerprintJS.load()
    .then((fingerprint) => fingerprint.get())
    .then((result) => result.visitorId)
    .catch(() => createDeviceId())

  return fingerprintPromise
}

export async function getOrCreateDeviceId() {
  if (typeof window === "undefined") {
    return createDeviceId()
  }

  const storedId = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY)
  if (storedId) {
    return storedId
  }

  const deviceId = await createFingerprintDeviceId()
  window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, deviceId)
  return deviceId
}
