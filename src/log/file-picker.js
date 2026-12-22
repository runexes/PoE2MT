import { state } from "../core/state.js";
import { els } from "../core/dom.js";
import { t } from "../core/i18n.js";
import { isPickerCancel } from "../core/utils.js";
import { deleteHandle, saveHandle } from "./handle-store.js";
import { loadFile } from "./scanner.js";

const REQUIRED_LOG_FILE = "Client.txt";

export async function chooseNativeFile() {
  if (!window.showOpenFilePicker) {
    openFallbackPicker();
    return;
  }

  try {
    const [handle] = await window.showOpenFilePicker({
      multiple: false,
      types: [{ description: "PoE Client log", accept: { "text/plain": [".txt", ".log"] } }]
    });
    const file = await handle.getFile();
    if (!isClientLog(file)) {
      els.watchStatus.textContent = t("watch.selectLog");
      return;
    }
    await saveHandle(handle);
    await loadFile(file, handle, true);
  } catch (error) {
    if (isPickerCancel(error)) return;
    openFallbackPicker();
  }
}

export async function chooseFallbackFile(event) {
  const [file] = Array.from(event.target.files || []);
  event.target.value = "";
  if (!file) return;
  if (!isClientLog(file)) {
    els.watchStatus.textContent = t("watch.selectLog");
    return;
  }
  await deleteHandle();
  state.filePath = "";
  await loadFile(file, null, true);
  els.watchStatus.textContent = t("watch.fileLoaded");
}

export function openFallbackPicker() {
  els.watchStatus.textContent = t("watch.chooseLog");
  els.fallbackPicker.click();
}

function isClientLog(file) {
  return Boolean(file) && file.name === REQUIRED_LOG_FILE;
}
