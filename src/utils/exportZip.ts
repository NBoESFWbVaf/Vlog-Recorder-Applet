import JSZip from 'jszip';
import {
  APPLET_UUID,
  APPLET_ZIP_FILENAME,
  OptimizationConfig,
  generateAppletJs,
  generateHudSettingsWidgetPy,
  generateInstallSh,
  generateMetadataJson,
  generateReadmeTxt,
  generateRecordSh,
  generateSettingsSchemaJson,
  generateVlogRecorderPy,
} from './appletGenerator';

function toUnixLf(content: string): string {
  return content.replace(/\r\n/g, '\n');
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadSingleFile(filename: string, content: string): void {
  const blob = new Blob([toUnixLf(content)], { type: 'text/plain;charset=utf-8' });
  triggerBlobDownload(blob, filename);
}

export async function downloadAppletZip(config: OptimizationConfig): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder(APPLET_UUID);

  if (!folder) {
    throw new Error('Archivordner konnte nicht erstellt werden.');
  }

  folder.file('applet.js', toUnixLf(generateAppletJs(config)), {
    unixPermissions: '644',
  });
  folder.file('metadata.json', toUnixLf(generateMetadataJson()), {
    unixPermissions: '644',
  });
  folder.file('settings-schema.json', toUnixLf(generateSettingsSchemaJson(config)), {
    unixPermissions: '644',
  });
  folder.file('hud_settings_widget.py', toUnixLf(generateHudSettingsWidgetPy()), {
    unixPermissions: '755',
  });
  folder.file('vlog_recorder.py', toUnixLf(generateVlogRecorderPy(config)), {
    unixPermissions: '755',
  });
  folder.file('record.sh', toUnixLf(generateRecordSh()), {
    unixPermissions: '755',
  });
  folder.file('install.sh', toUnixLf(generateInstallSh()), {
    unixPermissions: '755',
  });
  folder.file('README.txt', toUnixLf(generateReadmeTxt(config)), {
    unixPermissions: '644',
  });

  const blob = await zip.generateAsync({
    type: 'blob',
    platform: 'UNIX',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  triggerBlobDownload(blob, APPLET_ZIP_FILENAME);
}
