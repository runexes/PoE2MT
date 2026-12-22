import { obsClient } from "../obs/client.js";

export function publishOverlay({ overlayId, text }) {
  obsClient.setText(overlayId, text);
}
