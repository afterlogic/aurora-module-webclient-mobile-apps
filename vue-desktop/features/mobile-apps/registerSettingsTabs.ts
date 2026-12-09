import { markRaw } from 'vue'

import { isClientModuleAvailable } from '@/commons/utils/settings'

import { registerSettingsTab } from '@/features/settings/utils/settingsTabsRegistry'

import MobileAppsSettingsPane from './components/MobileAppsSettingsPane.vue'

export function registerMobileAppsSettingsTabs(): void {
  if (!isClientModuleAvailable('MobileAppsWebclient')) {
    return
  }

  registerSettingsTab({
    name: 'mobile-apps',
    titleKey: 'MOBILEAPPSWEBCLIENT/LABEL_SETTINGS_TAB',
    component: markRaw(MobileAppsSettingsPane),
  })
}
