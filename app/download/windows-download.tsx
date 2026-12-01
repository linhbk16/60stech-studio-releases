"use client";

import { useSyncExternalStore } from "react";
import { site } from "../../lib/site";

const subscribe = () => () => {};
const serverSnapshot = () => false;

function isWindowsDesktop() {
  const userAgent = navigator.userAgent;
  return /\bWindows NT\b/i.test(userAgent) && !/\b(Android|iPhone|iPad|iPod|Mobile)\b/i.test(userAgent);
}

export function WindowsDownload() {
  const canDownload = useSyncExternalStore(subscribe, isWindowsDesktop, serverSnapshot);

  if (canDownload) {
    return (
      <>
        <a className="button button-orange button-big" href={site.windowsRelease.installerUrl}>Tải Dayo cho Windows <span aria-hidden="true">↓</span></a>
        <a className="text-link" href={site.windowsRelease.releaseUrl}>Xem bản phát hành <span aria-hidden="true">↗</span></a>
      </>
    );
  }

  return (
    <p className="windows-notice">
      Dayo dành cho máy tính Windows 64-bit. Mở trang này trên máy tính Windows để tải ứng dụng.
    </p>
  );
}
