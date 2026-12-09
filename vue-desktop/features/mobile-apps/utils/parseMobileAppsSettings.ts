import { t } from '@/commons/i18n/i18n'
import { getRawSetting } from '@/commons/utils/settings'

import type { MobileAppsModuleSettings } from '../types/mobileAppsSettings'

function readSection(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>
  }

  return {}
}

function readBool(value: unknown, defaultValue: boolean): boolean {
  if (value === true || value === 'true' || value === 'True') {
    return true
  }

  if (value === false || value === 'false' || value === 'False') {
    return false
  }

  return defaultValue
}

function readString(value: unknown, defaultValue = ''): string {
  return typeof value === 'string' ? value : defaultValue
}

export function parseMobileAppsSettingsFromBootstrap(): MobileAppsModuleSettings {
  const section = readSection(getRawSetting('MobileAppsWebclient'))

  const showMailIosApp = readBool(section.ShowMailIosApp, true)
  const mailIosAppLink = readString(section.MailIosAppLink)
  const showMailAndroidApp = readBool(section.ShowMailAndroidApp, true)
  const mailAndroidAppLink = readString(section.MailAndroidAppLink)

  const showFilesAndroidApp = readBool(section.ShowFilesAndroidApp, true)
  const filesAndroidAppLink = readString(section.FilesAndroidAppLink)
  const showFilesIosApp = readBool(section.ShowFilesIosApp, true)
  const filesIosAppLink = readString(section.FilesIosAppLink)
  const showFilesWinApp = readBool(section.ShowFilesWinApp, true)
  const filesWinAppLink = readString(section.FilesWinAppLink)

  return {
    mailSectionName:
      readString(section.MailSectionName) || t('MOBILEAPPSWEBCLIENT/HEADING_MAIL_APP'),
    showMailServerUrlApp: readBool(section.ShowMailServerUrlApp, true),
    showMailIosApp: showMailIosApp && mailIosAppLink !== '',
    mailIosAppLink,
    showMailAndroidApp: showMailAndroidApp && mailAndroidAppLink !== '',
    mailAndroidAppLink,
    showMailSection:
      (showMailIosApp && mailIosAppLink !== '') || (showMailAndroidApp && mailAndroidAppLink !== ''),
    filesSectionName:
      readString(section.FilesSectionName) || t('MOBILEAPPSWEBCLIENT/HEADING_FILES_APP'),
    showFilesServerUrlApp: readBool(section.ShowFilesServerUrlApp, true),
    showFilesAndroidApp: showFilesAndroidApp && filesAndroidAppLink !== '',
    filesAndroidAppLink,
    showFilesIosApp: showFilesIosApp && filesIosAppLink !== '',
    filesIosAppLink,
    showFilesWinApp: showFilesWinApp && filesWinAppLink !== '',
    filesWinAppLink,
    showFilesSection:
      (showFilesAndroidApp && filesAndroidAppLink !== '') ||
      (showFilesIosApp && filesIosAppLink !== '') ||
      (showFilesWinApp && filesWinAppLink !== ''),
  }
}
